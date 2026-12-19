import type { ShapeName } from "./shapes";

export type Chapter = {
  id: string;
  label: string;
  num: string;
  bg: string;
  fg: string;
  shape: ShapeName;
  /** Where the particle object sits on desktop, so it does not sit under the text. */
  side: number;
  /** 0..1 opacity of the particle field. */
  dim?: number;
  rail?: boolean;
};

export const PAPER = "#F2EDE4";
export const INK = "#0A0A0A";

export const CHAPTERS: Record<string, Chapter> = {
  hero: { id: "hero", label: "Hello", num: "00", bg: PAPER, fg: INK, shape: "bolt", side: 3.3, rail: true },
  about: { id: "about", label: "Now", num: "01", bg: PAPER, fg: INK, shape: "sphere", side: 2.6, dim: 0.55, rail: true },
  sched: { id: "sched", label: "myScheduler", num: "02", bg: "#2B4BFF", fg: PAPER, shape: "calendar", side: 2.5, rail: true },
  hedge: { id: "hedge", label: "RL hedging", num: "03", bg: "#1FD18E", fg: INK, shape: "paths", side: 2.4, rail: true },
  s2s: { id: "s2s", label: "Skip2Smooth", num: "04", bg: "#FF5B1F", fg: INK, shape: "film", side: 2.4, rail: true },
  wingy: { id: "wingy", label: "Wingy", num: "05", bg: "#FF4FB8", fg: INK, shape: "wings", side: 2.4, rail: true },
  devx: { id: "devx", label: "Dev Experience", num: "06", bg: "#7B5CFF", fg: INK, shape: "infinity", side: 2.3, rail: true },
  shelf: { id: "shelf", label: "myShelf", num: "07", bg: "#E8332A", fg: INK, shape: "masonry", side: 2.5, rail: true },
  hand: { id: "hand", label: "Hand-coded", num: "08", bg: INK, fg: "#D4FF3A", shape: "lattice", side: 2.6, rail: true },
  numbers: { id: "numbers", label: "Numbers", num: "09", bg: PAPER, fg: INK, shape: "knot", side: 0, dim: 0.35, rail: true },
  writing: { id: "writing", label: "Words", num: "10", bg: PAPER, fg: INK, shape: "paper", side: 2.6, dim: 0.6, rail: true },
  experience: { id: "experience", label: "Path", num: "11", bg: PAPER, fg: INK, shape: "helix", side: 0, dim: 0.3, rail: true },
  contact: { id: "contact", label: "Say hi", num: "12", bg: "#D4FF3A", fg: INK, shape: "torus", side: 2.6, rail: true },
  page: { id: "page", label: "", num: "", bg: PAPER, fg: INK, shape: "sphere", side: 3.2, dim: 0.25 },
  poem: { id: "poem", label: "", num: "", bg: PAPER, fg: INK, shape: "paper", side: 0, dim: 0.12 },
  // Poems: each section of a poem is its own chapter.
  "poem-trip": { id: "poem-trip", label: "", num: "", bg: "#13091F", fg: "#E9FF6B", shape: "smiley", side: 3, dim: 0.7 },
  "poem-reaper": { id: "poem-reaper", label: "", num: "", bg: "#050505", fg: "#9E978C", shape: "scatter", side: 0, dim: 0.5 },
  "chains-dog": { id: "chains-dog", label: "", num: "", bg: "#EFE6D2", fg: "#1A1712", shape: "lattice", side: 3, dim: 0.45 },
  "chains-ship": { id: "chains-ship", label: "", num: "", bg: "#0F2B3C", fg: "#EDE6D3", shape: "waves", side: 0, dim: 0.5 },
  "chains-man": { id: "chains-man", label: "", num: "", bg: "#241E1A", fg: "#EADFC8", shape: "knot", side: 3, dim: 0.45 },
  "office-desk": { id: "office-desk", label: "", num: "", bg: "#D6DADD", fg: "#15191E", shape: "calendar", side: 3.1, dim: 0.4 },
  "office-escape": { id: "office-escape", label: "", num: "", bg: "#CFE8F3", fg: "#0E2233", shape: "peaks", side: 0, dim: 0.35 },
  lost: { id: "lost", label: "", num: "", bg: INK, fg: PAPER, shape: "scatter", side: 0, dim: 0.8 },
};

export const RAIL = Object.values(CHAPTERS).filter((c) => c.rail);
