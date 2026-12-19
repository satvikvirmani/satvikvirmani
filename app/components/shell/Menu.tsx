"use client";

import Link from "next/link";
import { useEffect } from "react";
import { scroller, setState, useStore } from "@/app/lib/store";
import { SOCIALS, EMAIL } from "@/app/data/site";

const LINKS = [
  { href: "/", label: "Home", color: "#D4FF3A" },
  { href: "/#sched", label: "Work", color: "#2B4BFF" },
  { href: "/projects", label: "All projects", color: "#2B4BFF" },
  { href: "/poems", label: "Poems", color: "#FF4FB8" },
  { href: "/resume", label: "Resume", color: "#7B5CFF" },
  { href: "/#contact", label: "Contact", color: "#E8332A" },
];

export default function Menu() {
  const open = useStore((s) => s.menuOpen);

  useEffect(() => {
    document.documentElement.classList.toggle("lock", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setState({ menuOpen: false });
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (href: string) => (e: React.MouseEvent) => {
    setState({ menuOpen: false });
    if (href.startsWith("/#") && window.location.pathname === "/") {
      e.preventDefault();
      scroller.to(href.slice(1));
    }
  };

  return (
    <div id="menu" className={`menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open}>
      <ul className="menu__list">
        {LINKS.map((l, i) => (
          <li key={l.href} style={{ ["--i" as string]: i, ["--c" as string]: l.color }}>
            <Link href={l.href} onClick={go(l.href)} className="menu__link display">
              <span className="mono menu__num">0{i + 1}</span>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="menu__foot mono">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className="menu__socials">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.label} ↗
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
