"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const BAD = "fixed stuff lol";
const GOOD = "fix(auth): refresh token before expiry";

/** Left: a terminal typing a bad commit, then the Commit Contract one. Right: Infinity theme swatches + code. */
export default function DevxDemo() {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"bad" | "good">("bad");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;
    let started = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const type = async (s: string) => {
      for (let i = 0; i <= s.length && !cancelled; i++) {
        setText(s.slice(0, i));
        await sleep(45);
      }
    };
    const run = async () => {
      while (!cancelled) {
        setPhase("bad");
        await type(BAD);
        await sleep(1200);
        setPhase("good");
        await type(GOOD);
        await sleep(2600);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) {
        started = true;
        run();
      }
    });
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  const swatches = ["#171c28", "#8695b7", "#5ccfe6", "#bae67e", "#ffd580", "#ffae57", "#c3a6ff", "#ef6b73"];
  return (
    <div className="demo devx-demo" ref={ref}>
      <div className="term">
        <div className="term__bar mono">
          <i /><i /><i /> <span>commit-contract</span>
        </div>
        <pre className="term__body mono">
          <span className="dim">$ git commit -m &quot;</span>
          <span className={phase === "bad" ? "bad" : "good"}>{text}</span>
          <span className="caret">▌</span>
          <span className="dim">&quot;</span>
          {"\n"}
          <span className={phase === "bad" ? "bad" : "good"}>
            {phase === "bad" ? "✗ not a conventional commit" : "✓ type(scope): subject"}
          </span>
        </pre>
      </div>
      <div className="theme">
        <div className="theme__sw" aria-label="Infinity theme palette">
          {swatches.map((c) => (
            <span key={c} style={{ background: c }} title={c} />
          ))}
        </div>
        <pre className="theme__code mono" aria-label="Code sample in the Infinity theme">
          <span className="c-k">const</span> <span className="c-v">focus</span> <span className="c-o">=</span> <span className="c-f">theme</span>(<span className="c-s">&quot;infinity&quot;</span>);{"\n"}
          <span className="c-c">{"// easy on the eyes at 2 a.m."}</span>{"\n"}
          <span className="c-k">if</span> (<span className="c-v">focus</span>.<span className="c-p">hours</span> <span className="c-o">&gt;</span> <span className="c-n">8</span>) <span className="c-f">stretch</span>();
        </pre>
        <p className="mono small">
          Infinity theme · 2★ ·{" "}
          <a href="https://github.com/satvikvirmani/infinity-theme" target="_blank" rel="noopener noreferrer">GitHub ↗</a>{" "}
          · <Link href="/projects/infinity-theme">story →</Link>
        </p>
      </div>
    </div>
  );
}
