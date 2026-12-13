// Gentle background music, played by the browser itself (Web Audio), so there are
// no audio files to download and nothing to license. Four little tunes, one per tone:
// a music-box lullaby, a bouncy tune with a doum-tak drum, a mysterious melody on the
// Arabic Hijaz scale, and a slow spooky drone. Changing tone fades one into the next.

import type { Tone } from "./tone";

type Hit = "d" | "t" | null;
interface Tune {
  bpm: number;
  /** Lowest note, as a MIDI number */
  root: number;
  /** The scale, in semitones above the root */
  scale: number[];
  wave: OscillatorType;
  /** Two 16-step phrases that take turns: scale steps, or null for a rest */
  melody: (number | null)[][];
  /** Bass under the melody, one octave below the root */
  bass: (number | null)[];
  drum?: Hit[];
  /** How long each melody note rings, in steps */
  ring: number;
  /** Ring a soft octave above each note, like a music box */
  sparkle?: boolean;
  /** A held low note under everything */
  drone?: number[];
  loud: number;
}

const _ = null;
const TUNES: Record<Tone, Tune> = {
  lullaby: {
    bpm: 62, root: 60, scale: [0, 2, 4, 7, 9, 12, 14, 16], wave: "sine", ring: 3, sparkle: true, loud: 0.9,
    melody: [
      [4, _, 2, _, 1, _, 2, _, 4, _, 5, _, 4, _, _, _],
      [2, _, 1, _, 0, _, 1, _, 2, _, 3, _, 2, _, _, _],
    ],
    bass: [0, _, _, _, _, _, _, _, 3, _, _, _, _, _, _, _],
  },
  bouncy: {
    bpm: 112, root: 62, scale: [0, 2, 4, 5, 7, 9, 11, 12, 14], wave: "triangle", ring: 0.8, loud: 0.8,
    melody: [
      [0, 2, 4, _, 4, 5, 4, 2, 1, 3, 5, _, 5, 4, 2, _],
      [4, _, 4, 5, 7, _, 5, 4, 2, _, 1, 2, 0, _, _, _],
    ],
    bass: [0, _, 4, _, 0, _, 4, _, 3, _, 4, _, 0, _, 4, _],
    drum: ["d", _, "t", _, "d", "d", "t", _, "d", _, "t", _, "d", _, "t", "t"],
  },
  mystery: {
    bpm: 84, root: 57, scale: [0, 1, 4, 5, 7, 8, 10, 12, 13], wave: "triangle", ring: 1.6, loud: 0.75,
    melody: [
      [4, _, 5, 4, 3, _, 2, _, 1, _, 2, 3, 2, 1, 0, _],
      [0, _, 1, 2, 3, _, 4, _, 5, 4, 3, _, 2, 1, 2, _],
    ],
    bass: [0, _, _, _, 0, _, _, _, 0, _, _, _, 0, _, _, _],
    drum: ["d", _, _, "t", _, "t", "d", _, "d", _, _, "t", _, "t", _, _],
  },
  spooky: {
    bpm: 58, root: 45, scale: [0, 2, 3, 5, 7, 8, 11, 12, 14, 15], wave: "sine", ring: 5, loud: 0.85,
    melody: [
      [7, _, _, _, _, _, 6, _, _, _, _, _, 4, _, _, _],
      [8, _, _, _, 7, _, _, _, _, _, 5, _, _, _, _, _],
    ].map((m) => m.map((n) => (n == null ? n : n + 7))),
    bass: [],
    drone: [33, 40],
  },
};

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

export class Music {
  private ctx: AudioContext | null = null;
  private out: GainNode | null = null;
  private tune: Tune | null = null;
  private tone: Tone | null = null;
  private step = 0;
  private next = 0;
  private timer: ReturnType<typeof setInterval> | undefined;
  private drones: OscillatorNode[] = [];
  private noise: AudioBuffer | null = null;
  private ducked = false;

  /** Must be called from a tap or click: browsers only allow sound after one. */
  start() {
    if (this.ctx) { void this.ctx.resume(); return; }
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const soft = ctx.createBiquadFilter();
    soft.type = "lowpass";
    soft.frequency.value = 2600;
    const out = ctx.createGain();
    out.gain.value = 0;
    out.connect(soft).connect(ctx.destination);
    const noise = ctx.createBuffer(1, ctx.sampleRate * 0.2, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    Object.assign(this, { ctx, out, noise });
    this.timer = setInterval(() => this.schedule(), 50);
  }

  /** Plays the tune for this tone, fading over from the last one. */
  play(tone: Tone) {
    const { ctx, out } = this;
    if (!ctx || !out || tone === this.tone) return;
    const now = ctx.currentTime;
    const fade = this.tone ? 0.7 : 0;
    out.gain.cancelScheduledValues(now);
    out.gain.setValueAtTime(out.gain.value, now);
    out.gain.linearRampToValueAtTime(0, now + fade);
    this.tone = tone;
    setTimeout(() => {
      if (this.tone !== tone || !this.ctx) return;
      this.stopDrones();
      this.tune = TUNES[tone];
      this.step = 0;
      this.next = this.ctx.currentTime + 0.05;
      this.startDrones();
      this.level(1.2);
    }, fade * 1000);
  }

  /** Quieter while the story is being read aloud. */
  duck(on: boolean) {
    this.ducked = on;
    this.level(0.4);
  }

  stop() {
    clearInterval(this.timer);
    this.stopDrones();
    void this.ctx?.close();
    Object.assign(this, { ctx: null, out: null, tune: null, tone: null });
  }

  private level(seconds: number) {
    const { ctx, out, tune } = this;
    if (!ctx || !out || !tune) return;
    const now = ctx.currentTime;
    out.gain.cancelScheduledValues(now);
    out.gain.setValueAtTime(out.gain.value, now);
    out.gain.linearRampToValueAtTime(0.13 * tune.loud * (this.ducked ? 0.3 : 1), now + seconds);
  }

  private schedule() {
    const { ctx, tune } = this;
    if (!ctx || !tune || ctx.state !== "running") return;
    const len = 60 / tune.bpm / 2; // eighth notes
    while (this.next < ctx.currentTime + 0.25) {
      const s = this.step % 16;
      const phrase = tune.melody[Math.floor(this.step / 16) % tune.melody.length];
      const m = phrase[s];
      if (m != null) {
        const note = tune.root + tune.scale[m % tune.scale.length] + 12 * Math.floor(m / tune.scale.length);
        this.note(note, this.next, len * tune.ring, tune.wave, 0.5);
        if (tune.sparkle) this.note(note + 12, this.next, len * tune.ring, "sine", 0.12);
      }
      const b = tune.bass[s];
      if (b != null) this.note(tune.root - 12 + tune.scale[b], this.next, len * 1.8, "sine", 0.45);
      const d = tune.drum?.[s];
      if (d) this.hit(d, this.next);
      this.next += len;
      this.step++;
    }
  }

  private note(midi: number, at: number, length: number, wave: OscillatorType, volume: number) {
    const { ctx, out } = this;
    if (!ctx || !out) return;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = wave;
    osc.frequency.value = hz(midi);
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(volume, at + 0.02);
    env.gain.exponentialRampToValueAtTime(0.001, at + Math.max(0.15, length));
    osc.connect(env).connect(out);
    osc.start(at);
    osc.stop(at + length + 0.05);
  }

  /** A doum (deep thump) or a tak (light tap), like a hand drum. */
  private hit(kind: "d" | "t", at: number) {
    const { ctx, out, noise } = this;
    if (!ctx || !out) return;
    const env = ctx.createGain();
    env.connect(out);
    if (kind === "d") {
      const osc = ctx.createOscillator();
      osc.frequency.setValueAtTime(110, at);
      osc.frequency.exponentialRampToValueAtTime(55, at + 0.18);
      env.gain.setValueAtTime(0.7, at);
      env.gain.exponentialRampToValueAtTime(0.001, at + 0.25);
      osc.connect(env);
      osc.start(at);
      osc.stop(at + 0.3);
    } else if (noise) {
      const src = ctx.createBufferSource();
      const tap = ctx.createBiquadFilter();
      src.buffer = noise;
      tap.type = "highpass";
      tap.frequency.value = 2500;
      env.gain.setValueAtTime(0.35, at);
      env.gain.exponentialRampToValueAtTime(0.001, at + 0.07);
      src.connect(tap).connect(env);
      src.start(at);
      src.stop(at + 0.1);
    }
  }

  private startDrones() {
    const { ctx, out, tune } = this;
    if (!ctx || !out || !tune?.drone) return;
    for (const [i, midi] of tune.drone.entries()) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const wobble = ctx.createOscillator();
      const depth = ctx.createGain();
      osc.frequency.value = hz(midi);
      gain.gain.value = 0.22;
      wobble.frequency.value = 0.18 + i * 0.07; // a slow, eerie swell
      depth.gain.value = 0.12;
      wobble.connect(depth).connect(gain.gain);
      osc.connect(gain).connect(out);
      osc.start();
      wobble.start();
      this.drones.push(osc, wobble);
    }
  }

  private stopDrones() {
    for (const o of this.drones) try { o.stop(); } catch { /* already stopped */ }
    this.drones = [];
  }
}
