"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { HAND_CODED } from "@/app/data/site";
import { FadeUp, Lines } from "../ui/Reveal";

const TRACKS = ["lofi_beats_to_debug_to.mp3", "segfault_symphony.flac", "works_on_my_machine.wav"];

function MusicTUI() {
  const [playing, setPlaying] = useState(true);
  const [pos, setPos] = useState(12);
  const [track, setTrack] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setPos((p) => (p >= 100 ? (setTrack((t) => (t + 1) % TRACKS.length), 0) : p + 1)), 250);
    return () => clearInterval(id);
  }, [playing]);
  const bar = "█".repeat(Math.round(pos / 4)).padEnd(25, "░");
  return (
    <div className="crt">
      <div className="term__bar mono"><i /><i /><i /> <span>musicfp</span></div>
      <pre className="mono crt__body">
        {[
          "┌─ now playing ─────────────────────┐",
          `│ ${((playing ? "▶ " : "❚❚ ") + TRACKS[track]).slice(0, 33).padEnd(33)} │`,
          `│ ${bar} ${String(pos).padStart(3)}%    │`,
          "└───────────────────────────────────┘",
        ].join("\n")}
        {"\n"}
        <span className="dim">controls below ↓</span>
        {"\n"}$ <span className="blink">█</span>
      </pre>
      <div className="row-btns">
        <button className="btn btn--sm btn--acid" onClick={() => setPlaying((p) => !p)} aria-pressed={playing}>
          {playing ? "Pause" : "Play"}
        </button>
        <button className="btn btn--sm btn--acid" onClick={() => { setTrack((t) => (t + 1) % TRACKS.length); setPos(0); }}>
          Next
        </button>
      </div>
    </div>
  );
}

export default function HandCoded() {
  return (
    <section id="hand" data-chapter="hand" className="chapter hand" aria-labelledby="hand-title">
      <header className="chapter__head">
        <span className="mono">07 · BEFORE AUTOCOMPLETE</span>
        <Lines as="h2" id="hand-title" lines={["Hand-coded", "era."]} className="display h-xl" />
        <p className="lead">Built back when I wrote every single line by hand. No Copilot, lots of Stack Overflow.</p>
      </header>
      <div className="hand__grid">
        <FadeUp>
          <MusicTUI />
          <p className="hand__line">{HAND_CODED[0].line}</p>
          <p className="mono small">
            ★ {HAND_CODED[0].stars} · <a href={HAND_CODED[0].github} target="_blank" rel="noopener noreferrer">GitHub ↗</a> · <Link href="/projects/musicfp">story →</Link>
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <div className="crt">
            <div className="term__bar mono"><i /><i /><i /> <span>playmedia.py</span></div>
            <pre className="mono crt__body">
              <span className="c-k">from</span> playmedia <span className="c-k">import</span> *{"\n\n"}
              <span className="c-v">player</span> = <span className="c-f">Player</span>(<span className="c-s">&quot;song.mp3&quot;</span>){"\n"}
              <span className="c-v">player</span>.<span className="c-f">play</span>(){"\n"}
              <span className="c-v">player</span>.<span className="c-f">seek</span>(<span className="c-n">42</span>)  <span className="c-c"># the good part</span>{"\n"}
              <span className="c-v">player</span>.<span className="c-f">pause</span>(){"\n"}
              <span className="blink">█</span>
            </pre>
          </div>
          <p className="hand__line">{HAND_CODED[1].line}</p>
          <p className="mono small">
            ★ {HAND_CODED[1].stars} · {HAND_CODED[1].forks} fork · <a href={HAND_CODED[1].github} target="_blank" rel="noopener noreferrer">GitHub ↗</a> · <Link href="/projects/playmedia">story →</Link>
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
