"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { FUN_FACTS, NOW } from "@/app/data/site";
import { sfx } from "@/app/lib/sound";
import { FadeUp, Lines } from "../ui/Reveal";

const INTRO =
  "I study Computer Engineering at NIT Kurukshetra. I build things when something annoys me enough: a video codec that skips frames, a scheduler for my college, a tiny friend for my Mac. In between, I write the odd poem.";
const MARK = new Set(["annoys", "frames,", "college,", "Mac.", "poem."]);

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.15, 1]);
  return (
    <motion.span style={{ opacity: o }} className={MARK.has(w) ? "mark" : ""}>
      {w}{" "}
    </motion.span>
  );
}

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = INTRO.split(" ");
  const [deck, setDeck] = useState(FUN_FACTS.map((_, i) => i));
  const cycle = () => {
    sfx.shuffle();
    setDeck((d) => [...d.slice(1), d[0]]);
  };

  return (
    <section id="about" data-chapter="about" className="chapter about" aria-labelledby="about-title">
      <header className="chapter__head">
        <span className="mono">01 · NOW</span>
        <Lines as="h2" id="about-title" lines={["Hi, I’m Satvik."]} className="display h-xl" />
      </header>
      <p ref={ref} className="about__intro">
        {words.map((w, i) => (
          <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />
        ))}
      </p>

      <div className="now">
        {NOW.map((t, i) => (
          <FadeUp key={t.k} delay={i * 0.08}>
            <article className="tile tilt">
              <span className="mono tile__k">{t.k}</span>
              <p>{t.v}</p>
            </article>
          </FadeUp>
        ))}
      </div>

      <div className="facts">
        <div className="facts__head">
          <span className="mono">Fun facts</span>
          <button className="btn btn--sm" onClick={cycle} data-cursor="NEXT">
            Shuffle ↻
          </button>
        </div>
        <div className="deck" onClick={cycle} role="button" tabIndex={0} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), cycle())} aria-label="Next fun fact">
          {deck.slice(0, 3).map((idx, pos) => (
            <div key={idx} className="deck__card" style={{ ["--pos" as string]: pos }} aria-hidden={pos !== 0}>
              <span className="mono">#{idx + 1}</span>
              <p>{FUN_FACTS[idx]}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="career mono">
        <span>9.08 CGPA</span>
        <span>Wells Fargo</span>
        <span>MeitY research fellow</span>
        <span>Birlasoft</span>
      </p>
    </section>
  );
}
