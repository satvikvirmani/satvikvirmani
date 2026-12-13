"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CHAPTERS } from "@/app/lib/chapters";
import { sfx } from "@/app/lib/sound";
import { setState, toast, useStore } from "@/app/lib/store";
import Clock from "../ui/Clock";
import Logo from "../ui/Logo";
import Magnetic from "../ui/Magnetic";
import Scramble from "../ui/Scramble";
import Menu from "./Menu";

export default function Nav() {
  const pathname = usePathname();
  const chapter = useStore((s) => s.chapter);
  const sound = useStore((s) => s.sound);
  const open = useStore((s) => s.menuOpen);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const clicks = useRef<number[]>([]);
  const ch = CHAPTERS[chapter];

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      setHidden(y > 160 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onLogo = () => {
    const now = Date.now();
    clicks.current = [...clicks.current.filter((t) => now - t < 1500), now];
    if (clicks.current.length >= 5) {
      clicks.current = [];
      toast("Works on my machine. ✓");
    }
  };

  const toggleSound = () => {
    const next = !sound;
    setState({ sound: next });
    localStorage.setItem("sound", next ? "1" : "0");
    if (next) sfx.on();
  };

  return (
    <>
      <header className={`nav ${hidden && !open ? "is-hidden" : ""} ${solid && !open ? "is-solid" : ""}`}>
        <Link href="/" className="nav__brand" onClick={onLogo} aria-label="Satvik Virmani, home">
          <Logo size={28} className="nav__logo" />
          <span className="mono nav__name">
            <Scramble text="SATVIK VIRMANI" />
          </span>
        </Link>
        <div className="nav__meta mono">
          {pathname === "/" && ch?.num ? (
            <span className="nav__chapter" key={ch.id}>
              {ch.num} / {ch.label.toUpperCase()}
            </span>
          ) : null}
          <span className="nav__clock">
            <Clock />
          </span>
        </div>
        <div className="nav__actions">
          <button className={`sound ${sound ? "is-on" : ""}`} onClick={toggleSound} aria-pressed={sound} aria-label={sound ? "Turn sound off" : "Turn sound on"}>
            <span />
            <span />
            <span />
            <span />
          </button>
          <Magnetic>
            <button className="btn btn--sm" onClick={() => setState({ menuOpen: !open })} aria-expanded={open} aria-controls="menu">
              {open ? "CLOSE" : "MENU"}
            </button>
          </Magnetic>
        </div>
      </header>
      <Menu />
    </>
  );
}
