import {
  pickDuetExchange,
  StaticMindAdapter,
  type AsiPose,
  type DuetExchange,
  type RobotBrainAdapter,
  type RobotContextInput,
  type RobotThought,
} from '../data/robot-mind';
import { emitCabinEvent, isReadingMode, onCabinEvent, type CabinSignalDetail } from './cabin-bus';

export type { AsiPose };

const SEEN_STORAGE_KEY = 'plantacerium:robot-seen';
const VISITS_STORAGE_KEY = 'plantacerium:visits';
const COLLAPSE_STORAGE_KEY = 'plantacerium:robot-collapsed';
const SPONTANEOUS_COOLDOWN_MS = 22000;

export interface RobotUIHooks {
  onThought: (thought: RobotThought) => void;
  onPoseChange?: (pose: AsiPose) => void;
  onMoveAnchor?: (anchorSelector: string | null) => void;
  onCollapseChange?: (collapsed: boolean) => void;
}

class CozyRobotEngine {
  private adapter: RobotBrainAdapter = new StaticMindAdapter();
  private seenIds = new Set<string>();
  private hooks: RobotUIHooks | null = null;
  private lastSpontaneousAt = 0;
  private currentThought: RobotThought | null = null;
  private currentPose: AsiPose = 'drink-bits';
  private lastDuetId: string | undefined;
  private seenDuetIds = new Set<string>();
  private idleTimer30: number | null = null;
  private idleTimer60: number | null = null;
  private lastScrollY = 0;
  private lastScrollTime = 0;
  private fastScrollCount = 0;
  private pageAbort: AbortController | null = null;
  private repoObserver: IntersectionObserver | null = null;
  private observedReposDone = new Set<string>();
  private initialized = false;

  init(hooks: RobotUIHooks): void {
    this.hooks = hooks;
    if (this.initialized) {
      if (this.currentThought) this.hooks.onThought(this.currentThought);
      this.hooks.onPoseChange?.(this.currentPose);
      return;
    }

    this.initialized = true;
    this.loadSeen();
    const visits = this.bumpVisits();

    onCabinEvent<{ eco: boolean }>('cabin:eco', ({ eco }) => {
      if (eco) {
        this.setPose('cozy-nap');
        void this.speak({ category: 'telemetry', telemetryEvent: 'eco-mode' }, true);
      } else {
        this.setPose('hover');
      }
    });

    onCabinEvent<CabinSignalDetail>('cabin:signal', (detail) => {
      if (!detail) return;
      if (detail.type === 'panda-ritual') {
        this.setPose('toast-bits');
        void this.triggerDuet(detail.repoKey);
      } else if (detail.type === 'panda-tea-toast' || detail.type === 'tea-bits-duet') {
        void this.triggerDuet(detail.repoKey);
      } else if (detail.type === 'asi-bits') {
        void this.drinkBits();
      } else if (detail.type === 'asi-pour') {
        void this.pourBits();
      } else if (detail.type === 'asi-think') {
        void this.deepThink();
      } else if (detail.type === 'asi-dance') {
        void this.danceBits();
      } else if (detail.type === 'asi-nap') {
        void this.ecoNap();
      } else if (detail.type === 'copied-agent-md') {
        this.setPose('scan');
        void this.speak({ category: 'telemetry', telemetryEvent: 'copied-agent-md' }, true);
      } else if (detail.type === 'nonlinear-signal') {
        void this.speakNonlinear();
      } else if (detail.type === 'cli-typing') {
        this.setPose('scan');
        this.hooks?.onMoveAnchor?.('#cli-command-bar');
      } else if (detail.type === 'cli-repo-deployed') {
        this.setPose('scan');
        this.hooks?.onMoveAnchor?.('#active-card-stage');
        if (detail.repoKey) {
          void this.speak({ category: 'repo', repoKey: detail.repoKey }, true);
        }
      } else if (detail.type === 'asi-talk-repo') {
        this.setPose('deep-think');
        this.hooks?.onMoveAnchor?.('#active-card-stage');
        if (detail.repoKey) {
          void this.speak({ category: 'repo', repoKey: detail.repoKey }, true);
        } else {
          void this.speakNonlinear();
        }
      }
    });

    window.addEventListener('scroll', this.handleScroll, { passive: true });
    document.addEventListener('astro:page-load', () => this.bindPageObservers());
    document.addEventListener('astro:before-swap', () => this.cleanupPageObservers());

    this.bindPageObservers();
    void this.initialGreeting(visits);
  }

  getCurrentThought(): RobotThought | null {
    return this.currentThought;
  }

  setPose(pose: AsiPose): void {
    this.currentPose = pose;
    this.hooks?.onPoseChange?.(pose);
  }

  isCollapsedDefault(): boolean {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem(COLLAPSE_STORAGE_KEY);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
    return window.innerWidth < 768;
  }

  saveCollapsedState(collapsed: boolean): void {
    try {
      window.localStorage.setItem(COLLAPSE_STORAGE_KEY, collapsed ? 'true' : 'false');
    } catch {
      // Ignore storage errors
    }
    this.hooks?.onCollapseChange?.(collapsed);
  }

  async speakNonlinear(): Promise<void> {
    this.setPose('hover');
    await this.speak({ category: 'nonlinear' }, true);
  }

  async drinkBits(): Promise<void> {
    this.setPose('drink-bits');
    await this.speak({ category: 'panda' }, true);
  }

  async pourBits(): Promise<void> {
    this.setPose('pour-bits');
    await this.speak({ category: 'panda' }, true);
  }

  async deepThink(): Promise<void> {
    this.setPose('deep-think');
    await this.speak({ category: 'nonlinear' }, true);
  }

  async danceBits(): Promise<void> {
    this.setPose('zero-g-dance');
    await this.speak({ category: 'panda' }, true);
  }

  async ecoNap(): Promise<void> {
    this.setPose('cozy-nap');
    await this.speak({ category: 'telemetry', telemetryEvent: 'eco-mode' }, true);
  }

  async observePanda(): Promise<void> {
    await this.triggerDuet();
  }

  async triggerDuet(repoKey?: string): Promise<DuetExchange> {
    const duet = pickDuetExchange(repoKey, this.seenDuetIds, this.lastDuetId);
    this.seenDuetIds.add(duet.id);
    this.lastDuetId = duet.id;

    this.hooks?.onMoveAnchor?.('#asi-hero-perch');
    this.setPose(duet.asiAction);

    emitCabinEvent('cabin:panda-speak', {
      text: duet.pandaLine,
      pandaAction: duet.pandaAction,
    });

    const thought: RobotThought = {
      id: duet.id,
      category: 'panda',
      tag: `ASI · ${duet.tag}`,
      text: duet.asiLine,
    };
    this.currentThought = thought;
    this.hooks?.onThought(thought);
    return duet;
  }

  openCardExporter(): void {
    if (!this.currentThought) return;
    emitCabinEvent<CabinSignalDetail>('cabin:signal', {
      type: 'open-card-exporter',
      text: this.currentThought.text,
      source: `Agente ASI · ${this.currentThought.tag}`,
    });
  }

  private async initialGreeting(visits: number): Promise<void> {
    this.setPose('drink-bits');
    this.hooks?.onMoveAnchor?.('#asi-hero-perch');

    const hour = new Date().getHours();
    if (hour >= 0 && hour < 5) {
      await this.speak({ category: 'telemetry', telemetryEvent: 'late-night' }, true);
      return;
    }
    if (visits >= 2) {
      await this.speak({ category: 'telemetry', telemetryEvent: 'returning' }, true);
      return;
    }
    await this.speak({ category: 'arrival' }, true);
  }

  private isBlockedByOverlay(): boolean {
    const palette = document.getElementById('command-bridge-dialog');
    const isPaletteOpen = palette instanceof HTMLDialogElement && palette.open;
    return isPaletteOpen || isReadingMode();
  }

  private async speak(input: Omit<RobotContextInput, 'seenIds'>, force = false): Promise<void> {
    const now = Date.now();
    if (!force) {
      if (this.isBlockedByOverlay()) return;
      if (now - this.lastSpontaneousAt < SPONTANEOUS_COOLDOWN_MS) return;
    }

    const thought = await this.adapter.pickThought({
      ...input,
      seenIds: this.seenIds,
    });

    this.seenIds.add(thought.id);
    if (this.seenIds.size > 110) {
      this.seenIds = new Set(Array.from(this.seenIds).slice(-24));
    }
    this.persistSeen();
    this.currentThought = thought;
    if (!force) {
      this.lastSpontaneousAt = now;
    }
    this.hooks?.onThought(thought);
  }

  private handleScroll = (): void => {
    const now = performance.now();
    const y = window.scrollY;
    const dt = now - this.lastScrollTime;
    const dy = Math.abs(y - this.lastScrollY);

    if (dt > 0 && dt < 220 && dy / dt > 3.2) {
      this.fastScrollCount += 1;
      if (this.fastScrollCount >= 4) {
        this.fastScrollCount = 0;
        void this.speak({ category: 'telemetry', telemetryEvent: 'scroll-fast' }, false);
      }
    } else if (dt > 600) {
      this.fastScrollCount = 0;
    }

    this.lastScrollY = y;
    this.lastScrollTime = now;
    this.resetIdleTimers();
  };

  private resetIdleTimers(): void {
    if (this.idleTimer30) window.clearTimeout(this.idleTimer30);
    if (this.idleTimer60) window.clearTimeout(this.idleTimer60);

    this.idleTimer30 = window.setTimeout(() => {
      this.setPose('pour-bits');
      void this.speak({ category: 'telemetry', telemetryEvent: 'idle-30' }, false);
    }, 30000);

    this.idleTimer60 = window.setTimeout(() => {
      this.setPose('cozy-nap');
      void this.speak({ category: 'telemetry', telemetryEvent: 'idle-60' }, false);
    }, 60000);
  }

  private bindPageObservers(): void {
    this.cleanupPageObservers();
    this.pageAbort = new AbortController();
    this.resetIdleTimers();

    if (document.getElementById('asi-hero-perch')) {
      this.hooks?.onMoveAnchor?.('#asi-hero-perch');
    } else {
      this.hooks?.onMoveAnchor?.(null);
    }

    const targets = document.querySelectorAll<HTMLElement>('[data-robot-repo]');
    if (targets.length > 0 && 'IntersectionObserver' in window) {
      this.repoObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting || entry.intersectionRatio < 0.55) continue;
            const key = (entry.target as HTMLElement).dataset.robotRepo;
            if (!key || this.observedReposDone.has(key)) continue;
            this.observedReposDone.add(key);
            void this.speak({ category: 'repo', repoKey: key }, false);
            break;
          }
        },
        { threshold: [0.55] }
      );
      targets.forEach((el) => this.repoObserver?.observe(el));
    }
  }

  private cleanupPageObservers(): void {
    this.pageAbort?.abort();
    this.pageAbort = null;
    this.repoObserver?.disconnect();
    this.repoObserver = null;
  }

  private loadSeen(): void {
    try {
      const raw = window.sessionStorage.getItem(SEEN_STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          this.seenIds = new Set(arr.filter((v): v is string => typeof v === 'string'));
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  private persistSeen(): void {
    try {
      window.sessionStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(Array.from(this.seenIds)));
    } catch {
      // Ignore storage errors
    }
  }

  private bumpVisits(): number {
    try {
      const prev = Number(window.localStorage.getItem(VISITS_STORAGE_KEY) || '0');
      const next = Number.isFinite(prev) ? prev + 1 : 1;
      window.localStorage.setItem(VISITS_STORAGE_KEY, String(next));
      return next;
    } catch {
      return 1;
    }
  }
}

declare global {
  interface Window {
    __cozyRobotEngine?: CozyRobotEngine;
  }
}

export function getCozyRobotEngine(): CozyRobotEngine {
  if (!window.__cozyRobotEngine) {
    window.__cozyRobotEngine = new CozyRobotEngine();
  }
  return window.__cozyRobotEngine;
}
