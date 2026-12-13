"use client";

import { usePathname } from "next/navigation";
import { RAIL } from "@/app/lib/chapters";
import { scroller, useStore } from "@/app/lib/store";

export default function Rail() {
  const pathname = usePathname();
  const chapter = useStore((s) => s.chapter);
  if (pathname !== "/") return null;
  return (
    <nav className="rail" aria-label="Chapters">
      {RAIL.map((c) => (
        <button
          key={c.id}
          className={`rail__dot ${chapter === c.id ? "is-on" : ""}`}
          onClick={() => scroller.to(`#${c.id}`)}
          aria-label={`Go to ${c.label}`}
          aria-current={chapter === c.id ? "true" : undefined}
        >
          <span className="rail__label mono">
            {c.num} {c.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
