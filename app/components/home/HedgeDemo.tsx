"use client";

import { useEffect, useRef, useState } from "react";
import { HEDGE_EPISODE as EP, HEDGE_SCENARIOS } from "@/app/data/hedge";

const DAYS = EP.spot.length - 1;
const W = 600;

/** Polyline points for a series, scaled into a band of the chart. */
function line(values: number[], upto: number, top: number, height: number, min: number, max: number) {
  return values
    .slice(0, upto + 1)
    .map((v, i) => `${((i / DAYS) * W).toFixed(1)},${(top + height - ((v - min) / (max - min)) * height).toFixed(1)}`)
    .join(" ");
}

/**
 * Two views of the same result. Switch the trading costs and watch the agent overtake the
 * textbook hedge; then replay one real test episode and watch it trade less.
 */
export default function HedgeDemo() {
  const [sc, setSc] = useState(2);
  const [day, setDay] = useState(DAYS);
  const [playing, setPlaying] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const played = useRef(false);

  const s = HEDGE_SCENARIOS[sc];
  const agentWins = s.ppo.objective > s.dv.objective;
  const worst = 1.25;

  // Replay the episode the first time it scrolls into view.
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !played.current) {
          played.current = true;
          setDay(0);
          setPlaying(true);
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    let d = day;
    const tick = (t: number) => {
      // A frame's timestamp can be older than `last`, so never step backwards.
      d = Math.min(DAYS, d + (Math.max(0, t - last) / 1000) * 12);
      last = Math.max(last, t);
      setDay(Math.max(0, Math.floor(d)));
      if (d >= DAYS) return setPlaying(false);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const sMin = Math.min(...EP.spot) - 0.5;
  const sMax = Math.max(...EP.spot) + 0.5;
  const costMax = Math.max(EP.dv_cost[DAYS], EP.rl_cost[DAYS]);
  const x = (day / DAYS) * W;
  const saved = Math.round((1 - EP.rl_cost[DAYS] / EP.dv_cost[DAYS]) * 100);

  return (
    <div className="demo hedge-demo">
      <div className="panel">
        <div className="panel__head mono">
          <span>RAISE THE TRADING COSTS</span>
          <span>stock / option</span>
        </div>
        <div className="hedge-demo__switch" role="group" aria-label="Trading cost scenario">
          {HEDGE_SCENARIOS.map((x, i) => (
            <button key={x.id} className={`pill pill--btn mono ${i === sc ? "is-on" : ""}`} aria-pressed={i === sc} onClick={() => setSc(i)}>
              {x.label}
            </button>
          ))}
        </div>
        <div className="hedge-bars" aria-live="polite">
          {[
            { k: "Textbook Delta-Vega", v: s.dv, cls: "is-dv" },
            { k: "RL agent (PPO)", v: s.ppo, cls: "is-rl" },
          ].map((b) => (
            <div key={b.k} className={`hedge-bar ${b.cls}`}>
              <span className="hedge-bar__k mono">{b.k}</span>
              <span className="hedge-bar__track">
                <i style={{ width: `${Math.max(2, (Math.abs(b.v.objective) / worst) * 100)}%` }} />
              </span>
              <span className="hedge-bar__v mono">{b.v.objective.toFixed(3)}</span>
            </div>
          ))}
        </div>
        <p className={`hedge-verdict mono ${agentWins ? "is-win" : ""}`}>
          {agentWins
            ? `Agent wins. It spends ${s.ppo.cost.toFixed(2)} on trading where the textbook spends ${s.dv.cost.toFixed(2)}.`
            : "Textbook wins. When trading is cheap, trading a lot is the right call."}
        </p>
        <p className="mono small dim">
          Mean minus variance of the final P&amp;L, in % of the stock price, over 10,000 test episodes. Closer to zero is better.
          Hedging with stock alone scores about {s.delta.objective.toFixed(1)}: off this chart.
        </p>
      </div>

      <div className="panel" ref={box}>
        <div className="panel__head mono">
          <span>ONE TEST EPISODE · 1BP / 5%</span>
          <span>
            day {String(day).padStart(2, "0")} / {DAYS}
          </span>
        </div>
        <svg className="hedge-chart" viewBox={`0 0 ${W} 250`} role="img" aria-label="Stock price, option held by each hedge, and trading costs over 60 days">
          <text x="0" y="10" className="hedge-chart__label">STOCK PRICE</text>
          <polyline points={line(EP.spot, day, 16, 64, sMin, sMax)} className="hedge-chart__spot" />
          <text x="0" y="104" className="hedge-chart__label">HEDGING OPTION HELD</text>
          <polyline points={line(EP.dv_h, day, 110, 56, 0, 1)} className="hedge-chart__dv" />
          <polyline points={line(EP.rl_h, day, 110, 56, 0, 1)} className="hedge-chart__rl" />
          <text x="0" y="190" className="hedge-chart__label">TRADING COST PAID</text>
          <polyline points={line(EP.dv_cost, day, 196, 50, 0, costMax)} className="hedge-chart__dv" />
          <polyline points={line(EP.rl_cost, day, 196, 50, 0, costMax)} className="hedge-chart__rl" />
          <line x1={x} x2={x} y1="14" y2="248" className="hedge-chart__now" />
        </svg>
        <div className="hedge-legend mono small">
          <span className="is-rl">— agent</span>
          <span className="is-dv">- - textbook</span>
          <span>
            cost so far: {EP.rl_cost[day].toFixed(2)} vs {EP.dv_cost[day].toFixed(2)}
          </span>
        </div>
        <label className="range mono">
          <span className="sr-only">Scrub through the episode</span>
          <input
            type="range"
            min={0}
            max={DAYS}
            value={day}
            onChange={(e) => {
              setPlaying(false);
              setDay(Number(e.target.value));
            }}
          />
        </label>
        <div className="row-btns">
          <button
            className="btn btn--sm"
            onClick={() => {
              if (day >= DAYS) setDay(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? "Pause" : day >= DAYS ? "Replay" : "Play"}
          </button>
        </div>
        <p className="mono small dim">
          The textbook hedge re-trades its option every step. The agent holds still and trades in bursts, paying {saved}% less. On
          this path it still finished behind; across 10,000 paths it comes out ahead.
        </p>
      </div>
    </div>
  );
}
