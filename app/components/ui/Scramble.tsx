"use client";

import { useRef, useState } from "react";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";

/** Text that scrambles then resolves on hover. */
export default function Scramble({ text }: { text: string }) {
  const [out, setOut] = useState(text);
  const raf = useRef(0);
  const run = () => {
    cancelAnimationFrame(raf.current);
    let f = 0;
    const tick = () => {
      f++;
      setOut(
        text
          .split("")
          .map((c, i) => (c === " " || i < f / 2 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(""),
      );
      if (f / 2 < text.length) raf.current = requestAnimationFrame(tick);
      else setOut(text);
    };
    raf.current = requestAnimationFrame(tick);
  };
  return (
    <span onPointerEnter={run} onFocus={run} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  );
}
