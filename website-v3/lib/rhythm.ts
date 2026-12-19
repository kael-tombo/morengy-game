import { STEPS, TURNS, type Layer, type Sketch } from "@/content/music";

/** Everything here only schedules sound, so it runs in a live or an offline audio context. */
export type Kit = { context: BaseAudioContext; out: AudioNode; noise: AudioBuffer };

export function createKit(context: BaseAudioContext, destination: AudioNode): Kit {
  const noise = context.createBuffer(1, context.sampleRate, context.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

  const out = context.createGain();
  const limiter = context.createDynamicsCompressor();
  limiter.threshold.value = -14;
  limiter.ratio.value = 6;
  limiter.attack.value = 0.004;
  limiter.release.value = 0.16;
  // A short open-air echo, so the band sounds as if it stands around the ring.
  const air = context.createConvolver();
  const length = Math.round(context.sampleRate * 0.7);
  const impulse = context.createBuffer(2, length, context.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const tail = impulse.getChannelData(channel);
    for (let i = 0; i < length; i++) tail[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 4;
  }
  air.buffer = impulse;
  const wet = context.createGain();
  wet.gain.value = 0.1;
  out.connect(limiter);
  out.connect(air).connect(wet).connect(limiter);
  // The compressor adds its own gain, so trim what leaves it.
  const trim = context.createGain();
  trim.gain.value = 0.58;
  limiter.connect(trim).connect(destination);
  return { context, out, noise };
}

export const stepSeconds = (sketch: Sketch) => 60 / sketch.tempo / 3;
const hertz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

function envelope({ context, out }: Kit, at: number, peak: number, decay: number, attack = 0.002) {
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(peak, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  gain.connect(out);
  return gain;
}

function hit(kit: Kit, at: number, type: BiquadFilterType, frequency: number, q: number, peak: number, decay: number) {
  const source = kit.context.createBufferSource();
  source.buffer = kit.noise;
  const filter = kit.context.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = frequency;
  filter.Q.value = q;
  source.connect(filter).connect(envelope(kit, at, peak, decay));
  source.start(at, Math.random() * 0.5, decay + 0.05);
}

function tone(
  kit: Kit, at: number, type: OscillatorType, from: number, to: number, peak: number, decay: number,
) {
  const osc = kit.context.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(from, at);
  if (to !== from) osc.frequency.exponentialRampToValueAtTime(to, at + 0.09);
  osc.connect(envelope(kit, at, peak, decay));
  osc.start(at);
  osc.stop(at + decay + 0.05);
}

const major = [0, 2, 4, 5, 7, 9, 11];
/** The second accordion voice, two steps of the major scale lower. */
export function thirdBelow(semitones: number): number {
  const octave = Math.floor(semitones / 12);
  const index = major.indexOf(semitones - octave * 12) + octave * 7 - 2;
  return major[((index % 7) + 7) % 7]! + Math.floor(index / 7) * 12;
}

/** The notes of a tune with how many quick beats each one lasts. */
export function readTune(reed: string): { step: number; pitch: number; length: number }[] {
  const tune: { step: number; pitch: number; length: number }[] = [];
  reed.split(" ").forEach((token, step) => {
    if (token === "-") tune.at(-1)!.length++;
    else if (token !== ".") tune.push({ step, pitch: Number(token), length: 1 });
  });
  return tune;
}

/** Which quick beats of one turn each layer plays. Used by the drawing and by the sound. */
export function beatsOf(sketch: Sketch, turn: number): Record<Layer, boolean[]> {
  const on = (pattern: string) => Array.from(pattern, (mark) => mark !== ".");
  const { drum, slap, hands, shaker } = sketch.patterns;
  const slaps = on(slap);
  const tune = new Set(readTune(sketch.reed).map((note) => note.step - turn * STEPS));
  return {
    drum: on(drum).map((beat, i) => beat || slaps[i]!),
    hands: on(hands),
    shaker: on(shaker),
    strings: on(sketch.strings),
    reed: Array.from({ length: STEPS }, (_, i) => tune.has(i)),
  };
}

export function playStep(kit: Kit, sketch: Sketch, tick: number, at: number, active: Record<Layer, boolean>) {
  const step = tick % STEPS;
  const chord = sketch.chords[Math.floor(tick / STEPS) % TURNS]!;
  const seconds = stepSeconds(sketch);
  const force = (pattern: string) => ({ x: 1, o: 0.45 })[pattern[step]!] ?? 0;

  if (active.drum) {
    const low = force(sketch.patterns.drum);
    if (low) tone(kit, at, "sine", 165, 58, 0.6 * low, 0.3);
    const slap = force(sketch.patterns.slap);
    if (slap) {
      hit(kit, at, "bandpass", 900, 1.2, 0.5 * slap, 0.07);
      tone(kit, at, "triangle", 310, 210, 0.22 * slap, 0.1);
    }
  }
  if (active.hands) {
    const clap = force(sketch.patterns.hands);
    // Several people never clap at exactly the same moment.
    if (clap) [0, 0.012, 0.021].forEach((late, i) => hit(kit, at + late, "bandpass", 1250 + i * 260, 1.4, 1.5 * clap, 0.06 + i * 0.03));
  }
  if (active.shaker) {
    const shake = force(sketch.patterns.shaker);
    if (shake) hit(kit, at, "highpass", 6200, 0.7, 0.42 * shake, 0.05);
  }
  if (active.strings) {
    const mark = sketch.strings[step]!;
    if (mark !== ".") {
      const note = hertz(sketch.root + chord + [0, 4, 7, 12][Number(mark)]!);
      tone(kit, at, "triangle", note, note, 0.2, 0.42);
      tone(kit, at, "sine", note * 2, note * 2, 0.07, 0.2);
    }
    if (step % 6 === 0) {
      const bass = hertz(sketch.root - 24 + chord);
      tone(kit, at, "triangle", bass, bass, 0.4, 0.5);
    }
  }
  if (active.reed) {
    const note = readTune(sketch.reed).find((item) => item.step === tick);
    if (note) {
      [note.pitch, thirdBelow(note.pitch)].forEach((pitch, voice) => reed(kit, at, sketch.root + pitch, note.length * seconds, voice ? 0.055 : 0.085));
    }
  }
}

/** Two slightly mistuned reeds through a soft filter. */
function reed(kit: Kit, at: number, midi: number, length: number, peak: number) {
  const { context, out } = kit;
  const end = at + length * 0.92;
  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 2600;
  const gain = context.createGain();
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(peak, at + 0.018);
  gain.gain.linearRampToValueAtTime(peak * 0.7, end - 0.02);
  gain.gain.linearRampToValueAtTime(0, end);
  filter.connect(gain).connect(out);
  for (const detune of [-7, 7]) {
    const osc = context.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.value = hertz(midi);
    osc.detune.value = detune;
    osc.connect(filter);
    osc.start(at);
    osc.stop(end + 0.02);
  }
}
