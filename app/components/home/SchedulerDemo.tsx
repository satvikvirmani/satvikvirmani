"use client";

import Image from "next/image";
import { useState } from "react";

/** Attendance ring + "how many can I skip" maths, inside a phone frame. */
export default function SchedulerDemo() {
  const [attended, setAttended] = useState(31);
  const total = 40;
  const pct = Math.round((attended / total) * 100);
  // Classes you can still miss and stay at or above 75%: (attended) / (total + x) >= 0.75
  const canSkip = Math.max(0, Math.floor(attended / 0.75 - total));
  const C = 2 * Math.PI * 52;
  return (
    <div className="demo sched-demo">
      <div className="phone">
        <div className="phone__notch" />
        <Image src="/assets/projects/myScheduler/secondary.png" alt="myScheduler screens" width={1920} height={1440} className="phone__img" />
      </div>
      <div className="panel">
        <div className="panel__head mono">
          <span>ATTENDANCE · DSA</span>
          <span>{attended}/{total}</span>
        </div>
        <div className="ring-row">
          <svg viewBox="0 0 120 120" className="ring" role="img" aria-label={`${pct}% attendance`}>
            <circle cx="60" cy="60" r="52" className="ring__bg" />
            <circle cx="60" cy="60" r="52" className="ring__fg" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} />
            <text x="60" y="66" textAnchor="middle" className="ring__t">{pct}%</text>
          </svg>
          <p className="ring__msg">
            {canSkip > 0 ? (
              <>You can skip <b>{canSkip}</b> more {canSkip === 1 ? "class" : "classes"}.</>
            ) : (
              <>Go to class. Seriously.</>
            )}
          </p>
        </div>
        <div className="row-btns">
          <button className="btn btn--sm" onClick={() => setAttended((a) => Math.max(0, a - 1))}>Skip one</button>
          <button className="btn btn--sm" onClick={() => setAttended((a) => Math.min(total, a + 1))}>Attend one</button>
        </div>
        <p className="mono small">Example maths at a 75% rule. Try it.</p>
      </div>
    </div>
  );
}
