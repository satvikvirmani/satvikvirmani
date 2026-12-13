"use client";

import { useEffect, useRef, useState } from "react";
import { sfx } from "@/app/lib/sound";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [mode, setMode] = useState<"" | "link" | "text" | "hidden" | "native">("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");
    let x = innerWidth / 2;
    let y = innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;
    let lastEl: Element | null = null;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const el = e.target as HTMLElement;
      if (el === lastEl) return;
      lastEl = el;
      const labelled = el.closest<HTMLElement>("[data-cursor]");
      if (el.closest("input, textarea, select")) {
        setMode("native");
        setLabel("");
      } else if (labelled) {
        setMode("link");
        setLabel(labelled.dataset.cursor ?? "");
      } else if (el.closest("a, button, [role=button], summary, label")) {
        setMode("link");
        setLabel("");
        sfx.tick();
      } else if (el.closest("p, li, blockquote, h1, h2, h3")) {
        setMode("text");
        setLabel("");
      } else {
        setMode("");
        setLabel("");
      }
    };
    const leave = () => setMode("hidden");
    const enter = () => setMode("");
    const down = () => ring.current?.classList.add("is-down");
    const up = () => ring.current?.classList.remove("is-down");

    const loop = () => {
      const dx = x - rx;
      const dy = y - ry;
      rx += dx * 0.18;
      ry += dy * 0.18;
      const speed = Math.min(Math.hypot(dx, dy) / 60, 0.6);
      const angle = Math.atan2(dy, dx);
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`;
      if (ring.current)
        ring.current.style.transform = `translate(${rx}px, ${ry}px) rotate(${angle}rad) scale(${1 + speed}, ${1 - speed * 0.5})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  if (!enabled) return null;
  return (
    <div className={`cursor cursor--${mode || "idle"} ${label ? "cursor--label" : ""}`} aria-hidden="true">
      <div ref={dot} className="cursor__dot" />
      <div ref={ring} className="cursor__ring">
        <span className="cursor__label">{label}</span>
      </div>
    </div>
  );
}
