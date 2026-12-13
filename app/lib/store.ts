"use client";

import { useSyncExternalStore } from "react";
import type { ShapeName } from "./shapes";

export type State = {
  chapter: string;
  shape: ShapeName;
  sound: boolean;
  loaded: boolean;
  menuOpen: boolean;
  /** Overrides the chapter shape for a moment (easter eggs). */
  override: ShapeName | null;
};

let state: State = {
  chapter: "hero",
  shape: "scatter",
  sound: false,
  loaded: false,
  menuOpen: false,
  override: null,
};

const listeners = new Set<() => void>();

export function getState() {
  return state;
}

export function setState(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useStore<T>(selector: (s: State) => T): T {
  return useSyncExternalStore(
    subscribe,
    () => selector(state),
    () => selector(state),
  );
}

/** Mutable, non-reactive values read every frame by the canvas and the cursor. */
export const live = {
  scroll: 0,
  progress: 0,
  velocity: 0,
  pointerX: 0,
  pointerY: 0,
};

let overrideTimer: ReturnType<typeof setTimeout> | undefined;
export function flashShape(shape: ShapeName, ms = 2800) {
  clearTimeout(overrideTimer);
  setState({ override: shape });
  overrideTimer = setTimeout(() => setState({ override: null }), ms);
}

type Toast = { id: number; text: string };
let toasts: Toast[] = [];
const toastListeners = new Set<() => void>();
export function toast(text: string) {
  const id = Date.now() + Math.random();
  toasts = [...toasts, { id, text }];
  toastListeners.forEach((l) => l());
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    toastListeners.forEach((l) => l());
  }, 2600);
}
export function useToasts() {
  return useSyncExternalStore(
    (l) => {
      toastListeners.add(l);
      return () => toastListeners.delete(l);
    },
    () => toasts,
    () => toasts,
  );
}

/** Lenis instance, set by the smooth-scroll provider. */
export const scroller: { to: (target: string | number) => void } = {
  to: (target) => {
    if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
    else document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  },
};
