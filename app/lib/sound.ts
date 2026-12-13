"use client";

import { getState } from "./store";

let ctx: AudioContext | null = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType = "square", gain = 0.04, slide = 0) {
  if (!getState().sound || typeof window === "undefined") return;
  const a = audio();
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, a.currentTime);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), a.currentTime + dur);
  g.gain.setValueAtTime(gain, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
  o.connect(g).connect(a.destination);
  o.start();
  o.stop(a.currentTime + dur);
}

export const sfx = {
  tick: () => tone(1800, 0.03, "square", 0.015),
  thock: () => tone(180, 0.09, "sine", 0.12, -80),
  blip: () => {
    tone(660, 0.07, "triangle", 0.05);
    setTimeout(() => tone(990, 0.09, "triangle", 0.05), 60);
  },
  shuffle: () => {
    for (let i = 0; i < 4; i++) setTimeout(() => tone(300 + Math.random() * 400, 0.04, "sawtooth", 0.02), i * 35);
  },
  on: () => tone(520, 0.12, "triangle", 0.06, 400),
};
