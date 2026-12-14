import { emitCabinEvent, onCabinEvent, type CabinSignalDetail, type ScaleMode } from './cabin-bus';

export type AudioTexture = 'canopy' | 'quantum' | 'deep-space';

interface TextureProfile {
  label: string;
  rootHz: number;
  fifthRatio: number;
  ninthRatio: number;
  filterCutoff: number;
  breezeGain: number;
  breezeHz: number;
  chimeMs: number;
  pentatonicSemitones: number[];
}

const PROFILES: Record<AudioTexture, TextureProfile> = {
  canopy: {
    label: 'Canopy',
    rootHz: 108,
    fifthRatio: 1.5,
    ninthRatio: 2.25,
    filterCutoff: 440,
    breezeGain: 0.024,
    breezeHz: 520,
    chimeMs: 3600,
    pentatonicSemitones: [0, 2, 4, 7, 9, 12, 14, 16, 19],
  },
  quantum: {
    label: 'Quantum',
    rootHz: 144,
    fifthRatio: 1.498,
    ninthRatio: 2.52,
    filterCutoff: 680,
    breezeGain: 0.011,
    breezeHz: 940,
    chimeMs: 2800,
    pentatonicSemitones: [0, 2, 4, 6, 7, 11, 14, 18, 21],
  },
  'deep-space': {
    label: 'Deep Space',
    rootHz: 64,
    fifthRatio: 1.5,
    ninthRatio: 2.0,
    filterCutoff: 270,
    breezeGain: 0.016,
    breezeHz: 310,
    chimeMs: 4900,
    pentatonicSemitones: [0, 7, 12, 14, 19, 24, 26],
  },
};

function scaleToTexture(scale: ScaleMode): AudioTexture {
  if (scale === 'micro') return 'quantum';
  if (scale === 'macro') return 'deep-space';
  return 'canopy';
}

function createPinkNoiseBuffer(ctx: AudioContext, seconds = 3): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const out = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    const sample = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
    b6 = white * 0.115926;
    // Smooth loop boundary fade at edges
    const edge = Math.min(1, i / 400, (length - i) / 400);
    out[i] = sample * edge;
  }
  return buffer;
}

class NeuroAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padFilter: BiquadFilterNode | null = null;
  private breezeFilter: BiquadFilterNode | null = null;
  private breezeGainNode: GainNode | null = null;
  private echoInput: GainNode | null = null;

  private oscRoot: OscillatorNode | null = null;
  private oscSub: OscillatorNode | null = null;
  private oscFifth: OscillatorNode | null = null;
  private oscNinth: OscillatorNode | null = null;

  private active = false;
  private listenersBound = false;
  private texture: AudioTexture = 'canopy';
  private volumeLevel = 0.085;
  private chimeTimer: number | null = null;

  isActive(): boolean {
    return this.active;
  }

  getTexture(): AudioTexture {
    return this.texture;
  }

  getTextureLabel(): string {
    return PROFILES[this.texture].label;
  }

  getVolumeNorm(): number {
    return Math.round(((this.volumeLevel - 0.008) / (0.18 - 0.008)) * 100);
  }

  setVolume(norm01: number): void {
    const clamped = Math.max(0, Math.min(1, norm01));
    this.volumeLevel = 0.008 + clamped * (0.18 - 0.008);
    if (this.ctx && this.masterGain && this.active) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.volumeLevel, now, 0.12);
    }
    emitCabinEvent('cabin:audio', { active: this.active, texture: this.getTextureLabel() });
  }

  setTexture(texture: AudioTexture): string {
    this.texture = texture;
    if (!this.active) {
      this.start();
    } else {
      this.applyTextureProfile(this.texture);
      this.restartChimeLoop();
      this.triggerChime(1.0);
      emitCabinEvent('cabin:audio', { active: this.active, texture: this.getTextureLabel() });
    }
    return PROFILES[this.texture].label;
  }

  toggle(): boolean {
    if (this.active) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  cycleTexture(): string {
    const order: AudioTexture[] = ['canopy', 'quantum', 'deep-space'];
    const idx = order.indexOf(this.texture);
    return this.setTexture(order[(idx + 1) % order.length]);
  }

  start(): void {
    if (typeof window === 'undefined') return;

    if (!this.ctx) {
      this.buildGraph();
    }
    if (!this.ctx || !this.masterGain) return;

    if (!this.listenersBound) {
      this.listenersBound = true;
      onCabinEvent<{ scale: ScaleMode }>('cabin:scale', ({ scale }) => {
        this.texture = scaleToTexture(scale);
        if (this.active) {
          this.applyTextureProfile(this.texture);
          this.restartChimeLoop();
        }
        emitCabinEvent('cabin:audio', { active: this.active, texture: this.getTextureLabel() });
      });

      onCabinEvent<CabinSignalDetail>('cabin:signal', (detail) => {
        if (!this.active || !detail) return;
        if (detail.type === 'panda-ritual' || detail.type === 'tea-bits-duet') {
          this.playInteractionChord('harmonic');
        } else if (detail.type === 'cli-repo-deployed') {
          this.playInteractionChord('ping');
        }
      });
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.applyTextureProfile(this.texture);

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.volumeLevel, now, 0.7);
    this.active = true;
    this.restartChimeLoop();
    emitCabinEvent('cabin:audio', { active: true, texture: this.getTextureLabel() });
  }

  stop(): void {
    if (this.chimeTimer !== null) {
      window.clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }
    if (!this.ctx || !this.masterGain) {
      this.active = false;
      emitCabinEvent('cabin:audio', { active: false, texture: this.getTextureLabel() });
      return;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.35);
    this.active = false;
    emitCabinEvent('cabin:audio', { active: false, texture: this.getTextureLabel() });
  }

  private buildGraph(): void {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    // Master Safety Bus
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value = 12;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.02;
    compressor.release.value = 0.25;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    this.masterGain = masterGain;

    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Stereo Ping-Pong Delay Echo Bus
    const echoInput = ctx.createGain();
    echoInput.gain.value = 0.42;
    this.echoInput = echoInput;

    const delayL = ctx.createDelay(1.5);
    delayL.delayTime.value = 0.37;
    const delayR = ctx.createDelay(1.5);
    delayR.delayTime.value = 0.53;

    const dampL = ctx.createBiquadFilter();
    dampL.type = 'lowpass';
    dampL.frequency.value = 1650;
    const dampR = ctx.createBiquadFilter();
    dampR.type = 'lowpass';
    dampR.frequency.value = 1480;

    const fbL = ctx.createGain();
    fbL.gain.value = 0.34;
    const fbR = ctx.createGain();
    fbR.gain.value = 0.34;

    const panL = this.safePanner(ctx, -0.55);
    const panR = this.safePanner(ctx, 0.55);

    echoInput.connect(delayL);
    delayL.connect(dampL);
    dampL.connect(panL);
    panL.connect(compressor);
    dampL.connect(fbL);
    fbL.connect(delayR);

    delayR.connect(dampR);
    dampR.connect(panR);
    panR.connect(compressor);
    dampR.connect(fbR);
    fbR.connect(delayL);

    // Layer 1: Polyphonic Detuned Harmonic Pad
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 440;
    padFilter.Q.value = 1.5;
    this.padFilter = padFilter;

    padFilter.connect(compressor);
    padFilter.connect(echoInput);

    const padLfo = ctx.createOscillator();
    padLfo.type = 'sine';
    padLfo.frequency.value = 0.068;
    const padLfoGain = ctx.createGain();
    padLfoGain.gain.value = 150;
    padLfo.connect(padLfoGain);
    padLfoGain.connect(padFilter.frequency);
    padLfo.start();

    this.oscRoot = this.makePadVoice(ctx, 'sine', 108, 0.38, 0, padFilter);
    this.oscSub = this.makePadVoice(ctx, 'sine', 54, 0.24, 0, padFilter);
    this.oscFifth = this.makePadVoice(ctx, 'triangle', 162, 0.16, -0.35, padFilter, -4);
    this.oscNinth = this.makePadVoice(ctx, 'triangle', 243, 0.11, 0.35, padFilter, 5);

    // Layer 2: Procedural Pink Noise XenoJungle Foliage Breeze
    const breezeSrc = ctx.createBufferSource();
    breezeSrc.buffer = createPinkNoiseBuffer(ctx, 3);
    breezeSrc.loop = true;

    const breezeFilter = ctx.createBiquadFilter();
    breezeFilter.type = 'bandpass';
    breezeFilter.frequency.value = 520;
    breezeFilter.Q.value = 2.0;
    this.breezeFilter = breezeFilter;

    const breezeGain = ctx.createGain();
    breezeGain.gain.value = 0.024;
    this.breezeGainNode = breezeGain;

    const breezeLfo = ctx.createOscillator();
    breezeLfo.type = 'sine';
    breezeLfo.frequency.value = 0.045;
    const breezeLfoGain = ctx.createGain();
    breezeLfoGain.gain.value = 220;
    breezeLfo.connect(breezeLfoGain);
    breezeLfoGain.connect(breezeFilter.frequency);
    breezeLfo.start();

    breezeSrc.connect(breezeFilter);
    breezeFilter.connect(breezeGain);
    breezeGain.connect(compressor);
    breezeSrc.start();
  }

  private safePanner(ctx: AudioContext, pan: number): AudioNode {
    if (typeof ctx.createStereoPanner === 'function') {
      const node = ctx.createStereoPanner();
      node.pan.value = pan;
      return node;
    }
    return ctx.createGain();
  }

  private makePadVoice(
    ctx: AudioContext,
    type: OscillatorType,
    freq: number,
    gainVal: number,
    pan: number,
    dest: AudioNode,
    detuneCents = 0
  ): OscillatorNode {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = detuneCents;

    const g = ctx.createGain();
    g.gain.value = gainVal;

    const p = this.safePanner(ctx, pan);
    osc.connect(g);
    g.connect(p);
    p.connect(dest);
    osc.start();
    return osc;
  }

  private applyTextureProfile(texture: AudioTexture): void {
    if (!this.ctx || !this.oscRoot || !this.oscSub || !this.oscFifth || !this.oscNinth || !this.padFilter) {
      return;
    }
    const p = PROFILES[texture];
    const now = this.ctx.currentTime;

    this.oscRoot.frequency.setTargetAtTime(p.rootHz, now, 0.7);
    this.oscSub.frequency.setTargetAtTime(p.rootHz * 0.5, now, 0.7);
    this.oscFifth.frequency.setTargetAtTime(p.rootHz * p.fifthRatio, now, 0.7);
    this.oscNinth.frequency.setTargetAtTime(p.rootHz * p.ninthRatio, now, 0.7);
    this.padFilter.frequency.setTargetAtTime(p.filterCutoff, now, 0.7);

    if (this.breezeFilter && this.breezeGainNode) {
      this.breezeFilter.frequency.setTargetAtTime(p.breezeHz, now, 0.8);
      this.breezeGainNode.gain.setTargetAtTime(p.breezeGain, now, 0.8);
    }
  }

  private restartChimeLoop(): void {
    if (this.chimeTimer !== null) {
      window.clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }
    if (!this.active) return;
    const ms = PROFILES[this.texture].chimeMs;
    this.chimeTimer = window.setInterval(() => {
      if (!this.active) return;
      this.triggerChime(0.85);
    }, ms);
  }

  private triggerChime(velocity = 0.8, semitoneOverride?: number): void {
    if (!this.ctx || !this.echoInput || !this.masterGain) return;
    const p = PROFILES[this.texture];
    const semitones =
      semitoneOverride ?? p.pentatonicSemitones[Math.floor(Math.random() * p.pentatonicSemitones.length)];
    const freq = p.rootHz * 2 * Math.pow(2, semitones / 12);

    const now = this.ctx.currentTime;
    const carrier = this.ctx.createOscillator();
    carrier.type = 'sine';
    carrier.frequency.setValueAtTime(freq, now);

    // Subtle FM harmonic shimmer
    const modulator = this.ctx.createOscillator();
    modulator.type = 'sine';
    modulator.frequency.setValueAtTime(freq * 2.0, now);
    const modGain = this.ctx.createGain();
    modGain.gain.setValueAtTime(freq * 0.14, now);
    modGain.gain.exponentialRampToValueAtTime(0.01, now + 0.9);
    modulator.connect(modGain);
    modGain.connect(carrier.frequency);

    const env = this.ctx.createGain();
    const peak = Math.max(0.01, 0.085 * velocity);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.85);

    const pan = this.safePanner(this.ctx, (Math.random() - 0.5) * 1.2);
    carrier.connect(env);
    env.connect(pan);
    pan.connect(this.echoInput);

    carrier.start(now);
    modulator.start(now);
    carrier.stop(now + 2.95);
    modulator.stop(now + 2.95);
  }

  private playInteractionChord(kind: 'harmonic' | 'ping'): void {
    if (!this.active) return;
    if (kind === 'harmonic') {
      this.triggerChime(0.75, 4);
      window.setTimeout(() => this.active && this.triggerChime(0.65, 11), 160);
      window.setTimeout(() => this.active && this.triggerChime(0.58, 16), 340);
    } else {
      this.triggerChime(0.62, 7);
    }
  }
}

declare global {
  interface Window {
    __neuroAudio?: NeuroAudioEngine;
  }
}

export function getNeuroAudio(): NeuroAudioEngine {
  if (!window.__neuroAudio) {
    window.__neuroAudio = new NeuroAudioEngine();
  }
  return window.__neuroAudio;
}
