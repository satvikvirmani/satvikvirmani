"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import WingyBuddy from "../ui/WingyBuddy";

const REACTIONS = [
  { k: "YouTube", v: "🍿 popcorn" },
  { k: "Music", v: "🎧 sings along" },
  { k: "Coding", v: "💻 types too" },
  { k: "Idle 75s", v: "💤 naps" },
];

/** A mini Wingy follows the cursor inside the box and naps if you stop for five seconds. */
export default function WingyDemo() {
  const box = useRef<HTMLDivElement>(null);
  const buddy = useRef<HTMLDivElement>(null);
  const [asleep, setAsleep] = useState(false);
  const target = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    let raf = 0;
    let x = 0.5;
    let y = 0.5;
    let timer = setTimeout(() => setAsleep(true), 5000);
    const el = box.current;
    const onMove = (e: PointerEvent) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      target.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };
      setAsleep(false);
      clearTimeout(timer);
      timer = setTimeout(() => setAsleep(true), 5000);
    };
    const loop = () => {
      x += (Math.min(0.85, Math.max(0.15, target.current.x)) - x) * 0.06;
      y += (Math.min(0.8, Math.max(0.2, target.current.y)) - y) * 0.06;
      if (buddy.current) buddy.current.style.transform = `translate(calc(${x * 100}cqw - 50%), calc(${y * 100}cqh - 50%))`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    el?.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      el?.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="demo wingy-demo">
      <div ref={box} className="wingy-box" data-cursor="PET">
        <Image src="/assets/projects/wingy/wingy.jpg" alt="Wingy flying over a Mac desktop" fill sizes="(max-width: 900px) 100vw, 45vw" className="wingy-box__bg" />
        <div ref={buddy} className="wingy-box__buddy">
          <WingyBuddy asleep={asleep} size={84} />
          {asleep ? <span className="zz mono">z z z</span> : null}
        </div>
        <span className="wingy-box__hint mono">{asleep ? "move to wake it" : "it follows you"}</span>
      </div>
      <ul className="reactions">
        {REACTIONS.map((r) => (
          <li key={r.k} className="reaction">
            <span className="mono">{r.k}</span>
            <b>{r.v}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
