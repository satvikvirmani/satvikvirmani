"use client";

import { useEffect, useState } from "react";
import { setState } from "@/app/lib/store";

const VERBS = ["Selecting keyframes", "Measuring SSIM", "Interpolating frames", "Waking Wingy", "Compiling poems", "Almost smooth"];

export default function Preloader() {
  const [n, setN] = useState(0);
  const [phase, setPhase] = useState<"run" | "exit" | "gone">("run");

  useEffect(() => {
    if (sessionStorage.getItem("seen") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("gone");
      setState({ loaded: true });
      return;
    }
    let v = 0;
    let raf = 0;
    let stall = 0;
    const finish = () => {
      sessionStorage.setItem("seen", "1");
      setN(100);
      setPhase("exit");
      setState({ loaded: true });
      setTimeout(() => setPhase("gone"), 1000);
    };
    const step = () => {
      // Fast, then a stall at 87 (every loader has one), then done.
      if (v < 87) v += (87 - v) * 0.045 + 0.35;
      else if (stall < 28) stall++;
      else v += 1.6;
      setN(Math.min(100, Math.floor(v)));
      if (v >= 100) return finish();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const skip = () => {
      cancelAnimationFrame(raf);
      finish();
    };
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, { once: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  if (phase === "gone") return null;
  const frames = 12;
  return (
    <div className={`loader ${phase === "exit" ? "is-exit" : ""}`} role="status" aria-label={`Loading ${n} percent`}>
      <div className="loader__half loader__half--top" />
      <div className="loader__half loader__half--bottom" />
      <div className="loader__inner">
        <p className="loader__verb mono">{VERBS[Math.min(VERBS.length - 1, Math.floor((n / 100) * VERBS.length))]}…</p>
        <div className="loader__count display">
          {String(n).padStart(3, "0")}
          <span>%</span>
        </div>
        <div className="loader__strip" aria-hidden="true">
          {Array.from({ length: frames }, (_, i) => (
            <span key={i} className={i < Math.round((n / 100) * frames) ? (i % 2 ? "half" : "on") : ""} />
          ))}
        </div>
        <p className="loader__hint mono">click or press any key to skip</p>
      </div>
    </div>
  );
}
