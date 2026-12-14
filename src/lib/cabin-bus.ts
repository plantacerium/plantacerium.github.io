export type ScaleMode = 'micro' | 'meso' | 'macro';

export interface CabinSignalDetail {
  type:
    | 'panda-ritual'
    | 'panda-tea-toast'
    | 'panda-tea'
    | 'panda-scroll'
    | 'panda-spores'
    | 'panda-zen'
    | 'panda-stargaze'
    | 'tea-bits-duet'
    | 'asi-bits'
    | 'asi-pour'
    | 'asi-think'
    | 'asi-dance'
    | 'asi-nap'
    | 'robot-look-panda'
    | 'copied-agent-md'
    | 'nonlinear-signal'
    | 'open-card-exporter'
    | 'toggle-mandala'
    | 'toggle-flora'
    | 'open-command-bridge'
    | 'cli-typing'
    | 'cli-repo-deployed'
    | 'asi-talk-repo'
    | 'theme-sync';
  text?: string;
  source?: string;
  epistemicMode?: string;
  repoKey?: string;
  accentPrimary?: string;
  accentSecondary?: string;
  anchorSelector?: string;
}

const SCALE_STORAGE_KEY = 'plantacerium:scale';
const ECO_STORAGE_KEY = 'plantacerium:eco';
const FLORA_STORAGE_KEY = 'plantacerium:flora';

export function emitCabinEvent<T = unknown>(name: string, detail?: T): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export function onCabinEvent<T = unknown>(
  name: string,
  handler: (detail: T, event: CustomEvent<T>) => void,
  signal?: AbortSignal
): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (ev: Event) => {
    const ce = ev as CustomEvent<T>;
    handler(ce.detail, ce);
  };
  window.addEventListener(name, listener, signal ? { signal } : undefined);
  return () => window.removeEventListener(name, listener);
}

export function getInitialScale(): ScaleMode {
  if (typeof window === 'undefined') return 'meso';
  const stored = window.localStorage.getItem(SCALE_STORAGE_KEY);
  if (stored === 'micro' || stored === 'meso' || stored === 'macro') {
    return stored;
  }
  return 'meso';
}

export function setCabinScale(scale: ScaleMode): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.scale = scale;
  try {
    window.localStorage.setItem(SCALE_STORAGE_KEY, scale);
  } catch {
    // Ignore storage errors
  }
  emitCabinEvent<{ scale: ScaleMode }>('cabin:scale', { scale });
}

export function getInitialEco(): boolean {
  if (typeof window === 'undefined') return false;
  const stored = window.localStorage.getItem(ECO_STORAGE_KEY);
  if (stored === 'true') return true;
  if (stored === 'false') return false;
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export function setCabinEco(enabled: boolean): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.eco = enabled ? 'true' : 'false';
  try {
    window.localStorage.setItem(ECO_STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
  emitCabinEvent<{ eco: boolean }>('cabin:eco', { eco: enabled });
}

export function isReadingMode(): boolean {
  if (typeof document === 'undefined') return false;
  return document.documentElement.dataset.reading === 'true';
}

export function setReadingMode(enabled: boolean): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.reading = enabled ? 'true' : 'false';
  emitCabinEvent<{ reading: boolean }>('cabin:reading', { reading: enabled });
}

export function getInitialFlora(): boolean {
  if (typeof window === 'undefined') return true;
  const stored = window.localStorage.getItem(FLORA_STORAGE_KEY);
  return stored !== 'false';
}

export function setCabinFlora(enabled: boolean): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.flora = enabled ? 'true' : 'false';
  try {
    window.localStorage.setItem(FLORA_STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
  emitCabinEvent<{ flora: boolean }>('cabin:flora', { flora: enabled });
}
