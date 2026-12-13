"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { SKILLS } from "@/app/data/site";
import { flashShape, live, scroller } from "@/app/lib/store";
import Marquee from "../ui/Marquee";

const ease = [0.16, 1, 0.3, 1] as const;
const LINES = ["Mostly engineer.", "Sometimes writer.", "Always curious."];

export default function Hero() {
  const reduce = useReducedMotion();
  const frame = useRef<HTMLSpanElement>(null);
  const text = useRef<HTMLDivElement>(null);

  // Frame counter + parallax, tied to scroll.
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      if (frame.current) frame.current.textContent = String(Math.round(live.progress * 1200)).padStart(4, "0");
      if (text.current && !reduce) text.current.style.transform = `translate3d(0, ${live.scroll * 0.25}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  return (
    <section
      id="hero"
      data-chapter="hero"
      className="chapter hero"
      aria-labelledby="hero-title"
      onClick={(e) => e.detail === 3 && flashShape("smiley")}
    >
      <div ref={text} className="hero__text">
        <p className="mono hero__kicker">
          <span className="dot" /> Satvik Virmani · ML + software engineer · NIT Kurukshetra, India
        </p>
        <h1 id="hero-title" className="hero__title display">
          {LINES.map((l, i) => (
            <span key={l} className="line-mask">
              <motion.span
                className={`line-inner ${i === 2 ? "hero__curious" : ""}`}
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, ease, delay: 0.25 + i * 0.12 }}
              >
                {i === 2 ? (
                  <>
                    Always <span className="underline-wrap">curious.<svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true"><path d="M3 15 C60 3, 120 22, 180 10 S 270 6, 297 14" /></svg></span>
                  </>
                ) : (
                  l
                )}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="sticker mono"
          initial={reduce ? false : { scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: -4 }}
          transition={{ type: "spring", stiffness: 260, damping: 14, delay: 1 }}
        >
          Currently: teaching videos to travel lighter
        </motion.div>
      </div>
      <div className="hero__corner mono" aria-hidden="true">
        FRAME <span ref={frame}>0000</span> / 1200
      </div>
      <button className="hero__cue mono" onClick={() => scroller.to("#about")}>
        SCROLL ↓
      </button>
      <Marquee items={SKILLS} className="hero__marquee mono" speed={45} />
    </section>
  );
}
