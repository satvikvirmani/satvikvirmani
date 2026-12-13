"use client";

import { useEffect, useState } from "react";
import WingyBuddy from "../ui/WingyBuddy";

export default function WingyFlyby() {
  const [run, setRun] = useState(0);
  useEffect(() => {
    const go = () => setRun(Date.now());
    window.addEventListener("wingy", go);
    return () => window.removeEventListener("wingy", go);
  }, []);
  if (!run) return null;
  return (
    <div key={run} className="flyby" aria-hidden="true" onAnimationEnd={() => setRun(0)}>
      <WingyBuddy size={110} />
      <span className="flyby__bubble mono">hi!</span>
    </div>
  );
}
