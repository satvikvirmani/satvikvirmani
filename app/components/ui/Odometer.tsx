"use client";

import { useEffect, useRef, useState } from "react";

/** Each digit is a column of 0–9 that rolls into place. */
export default function Odometer({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={ref} className={`odo ${on ? "is-on" : ""}`} aria-label={value}>
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="odo__col" aria-hidden="true" style={{ ["--d" as string]: Number(ch), ["--i" as string]: i }}>
            {"0123456789".split("").map((d) => (
              <span key={d}>{d}</span>
            ))}
          </span>
        ) : (
          <span key={i} className="odo__sym" aria-hidden="true">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
