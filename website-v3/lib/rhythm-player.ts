"use client";

import { useSyncExternalStore } from "react";
import { layers, sketches, STEPS, TURNS, type Layer, type Sketch } from "@/content/music";
import { createKit, playStep, stepSeconds, type Kit } from "./rhythm";

export type PlayerState = {
  playing: boolean;
  failed: boolean;
  sketch: number;
  /** A visitor's own rhythm. It takes the place of the sketch until another one is chosen. */
  own: Sketch | null;
  active: Record<Layer, boolean>;
  volume: number;
  /** The quick beat being heard, or -1. */
  tick: number;
};

const everything = Object.fromEntries(layers.map((layer) => [layer, true])) as Record<Layer, boolean>;
const LENGTH = STEPS * TURNS;
const initial: PlayerState = {
  playing: false,
  failed: false,
  sketch: 0,
  own: null,
  active: everything,
  volume: 70,
  tick: -1,
};

/** One player for the whole site, so the rhythm carries on from page to page. */
let state = initial;
const listeners = new Set<() => void>();
const set = (change: Partial<PlayerState>) => {
  state = { ...state, ...change };
  listeners.forEach((listener) => listener());
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

let live: { context: AudioContext; master: GainNode; kit: Kit } | undefined;
let timer = 0;
let frame = 0;
let next = { tick: 0, at: 0 };
let queue: { tick: number; at: number }[] = [];

/** Schedules a little ahead of the clock, so a busy page never makes the beat stumble. */
function schedule() {
  if (!live) return;
  while (next.at < live.context.currentTime + 0.15) {
    const sketch = state.own ?? sketches[state.sketch]!;
    // Instruments silenced on the music page stay out of it: that choice is not shown where a rhythm is made.
    playStep(live.kit, sketch, next.tick, next.at, state.own ? everything : state.active);
    queue.push({ ...next });
    next = { tick: (next.tick + 1) % LENGTH, at: next.at + stepSeconds(sketch) };
  }
}

function draw() {
  const now = live?.context.currentTime ?? 0;
  let heard: number | undefined;
  while (queue[0] && queue[0].at <= now) heard = queue.shift()!.tick;
  if (heard !== undefined) set({ tick: heard });
  frame = requestAnimationFrame(draw);
}

/** Silence in a hidden tab; the clock stands still until the visitor comes back. */
function onVisibility() {
  if (document.hidden) void live?.context.suspend();
  else if (state.playing) void live?.context.resume();
}

const level = (volume: number) => (volume / 100) ** 2;

export const player = {
  async play() {
    if (state.playing) return;
    try {
      if (!live) {
        const context = new AudioContext();
        const master = context.createGain();
        master.connect(context.destination);
        live = { context, master, kit: createKit(context, master) };
      }
      set({ playing: true, failed: false });
      await live.context.resume();
      if (!state.playing) return;
      const { context, master } = live;
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setValueAtTime(level(state.volume), context.currentTime);
      next = { tick: 0, at: context.currentTime + 0.06 };
      queue = [];
      clearInterval(timer);
      cancelAnimationFrame(frame);
      schedule();
      timer = window.setInterval(schedule, 30);
      frame = requestAnimationFrame(draw);
      document.addEventListener("visibilitychange", onVisibility);
    } catch {
      set({ playing: false, failed: true });
    }
  },
  stop() {
    clearInterval(timer);
    cancelAnimationFrame(frame);
    document.removeEventListener("visibilitychange", onVisibility);
    live?.master.gain.setTargetAtTime(0, live.context.currentTime, 0.03);
    set({ playing: false, tick: -1 });
  },
  choose(sketch: number) {
    set({ sketch, own: null });
  },
  own(own: Sketch) {
    set({ own });
  },
  toggle(layer: Layer) {
    set({ active: { ...state.active, [layer]: !state.active[layer] } });
  },
  setVolume(volume: number) {
    set({ volume });
    if (state.playing) live?.master.gain.setTargetAtTime(level(volume), live.context.currentTime, 0.02);
  },
};

export const usePlayer = () => useSyncExternalStore(subscribe, () => state, () => initial);
/** For parts of the page that should not redraw on every beat. */
export const usePlaying = () => useSyncExternalStore(subscribe, () => state.playing, () => false);
export const useFailed = () => useSyncExternalStore(subscribe, () => state.failed, () => false);
const ownPlaying = () => state.playing && state.own !== null;
export const useOwnPlaying = () => useSyncExternalStore(subscribe, ownPlaying, () => false);
/** The beat of the visitor's own rhythm being heard, 0 to 11, or -1. */
export const useOwnStep = () =>
  useSyncExternalStore(subscribe, () => (ownPlaying() && state.tick >= 0 ? state.tick % STEPS : -1), () => -1);
