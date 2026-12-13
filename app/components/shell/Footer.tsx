"use client";

import Link from "next/link";
import { scroller } from "@/app/lib/store";
import Clock from "../ui/Clock";
import Magnetic from "../ui/Magnetic";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top mono">
        <nav aria-label="Footer" className="footer__links">
          <Link href="/projects">Projects</Link>
          <Link href="/poems">Poems</Link>
          <Link href="/resume">Resume</Link>
        </nav>
        <Magnetic>
          <button className="btn btn--sm" onClick={() => scroller.to(0)}>
            BACK TO TOP ↑
          </button>
        </Magnetic>
      </div>
      <p className="footer__word display" aria-label="Satvik">
        {"SATVIK".split("").map((c, i) => (
          <span key={i} aria-hidden="true">
            {c}
          </span>
        ))}
      </p>
      <div className="footer__bottom mono">
        <span>© {new Date().getFullYear()} Satvik Virmani</span>
        <span>Built with Next.js, three.js and too much coffee</span>
        <span>
          <Clock />
        </span>
        <span className="footer__egg">psst: ↑↑↓↓←→←→BA</span>
      </div>
    </footer>
  );
}
