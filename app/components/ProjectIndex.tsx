"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type Row = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  image: string;
  color: string;
  fg: string;
  tag: string;
  group: "featured" | "hand" | "archive";
  order: number;
  date: string;
};

const FILTERS = [
  { k: "all", label: "All" },
  { k: "featured", label: "Featured" },
  { k: "hand", label: "Hand-coded" },
  { k: "archive", label: "Archive" },
] as const;

export default function ProjectIndex({ rows }: { rows: Row[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["k"]>("all");
  const [hover, setHover] = useState<Row | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const shown = rows.filter((r) => filter === "all" || r.group === filter);

  useEffect(() => {
    let x = 0;
    let y = 0;
    let px = 0;
    let py = 0;
    let raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const loop = () => {
      px += (x - px) * 0.15;
      py += (y - py) * 0.15;
      if (preview.current) preview.current.style.transform = `translate(${px + 24}px, ${py - 100}px) rotate(${(x - px) * 0.05}deg)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <button
            key={f.k}
            role="tab"
            aria-selected={filter === f.k}
            className={`pill pill--btn ${filter === f.k ? "is-on" : ""}`}
            onClick={() => setFilter(f.k)}
          >
            {f.label} <sup>{f.k === "all" ? rows.length : rows.filter((r) => r.group === f.k).length}</sup>
          </button>
        ))}
      </div>
      <ol className="index">
        {shown.map((r, i) => (
          <li key={r.slug}>
            <Link
              href={`/projects/${r.slug}`}
              className="index__row"
              style={{ ["--c" as string]: r.color, ["--cf" as string]: r.fg }}
              onPointerEnter={() => setHover(r)}
              onPointerLeave={() => setHover(null)}
              onFocus={() => setHover(null)}
              data-cursor="OPEN"
            >
              <span className="mono index__n">{String(i + 1).padStart(2, "0")}</span>
              <Image src={r.image} alt="" width={96} height={64} className="index__thumb" />
              <span className="index__t display">{r.title}</span>
              <span className="index__s">{r.subtitle}</span>
              <span className="mono index__tag">{r.tag}</span>
              <span className="mono index__y">{r.year}</span>
            </Link>
          </li>
        ))}
      </ol>
      <div ref={preview} className={`preview ${hover ? "is-on" : ""}`} aria-hidden="true">
        {hover ? <Image src={hover.image} alt="" width={360} height={240} /> : null}
      </div>
    </>
  );
}
