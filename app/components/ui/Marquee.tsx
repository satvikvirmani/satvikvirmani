"use client";

import { useEffect, useRef } from "react";
import { live } from "@/app/lib/store";

/** Infinite ticker. Speeds up with scroll velocity, pauses on hover. */
export default function Marquee({ items, className = "", speed = 60, reverse = false }: { items: string[]; className?: string; speed?: number; reverse?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0;
    let last = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      const boost = 1 + Math.min(Math.abs(live.velocity) * 0.08, 6);
      if (!paused.current) x -= speed * boost * dt * (reverse ? -1 : 1);
      const w = el.scrollWidth / 2;
      if (x <= -w) x += w;
      if (x > 0) x -= w;
      el.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [speed, reverse]);
  const row = items.map((t, i) => (
    <span key={i} className="marquee__item">
      {t}
      <span className="marquee__sep" aria-hidden="true">✦</span>
    </span>
  ));
  return (
    <div
      className={`marquee ${className}`}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      aria-label={items.join(", ")}
    >
      <div ref={track} className="marquee__track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  );
}
