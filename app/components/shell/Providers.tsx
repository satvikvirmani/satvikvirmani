"use client";

import Lenis from "lenis";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { CHAPTERS } from "@/app/lib/chapters";
import { sfx } from "@/app/lib/sound";
import { flashShape, getState, live, scroller, setState, toast } from "@/app/lib/store";
import Cursor from "./Cursor";
import Preloader from "./Preloader";
import Toaster from "./Toaster";
import Rail from "./Rail";
import WingyFlyby from "./WingyFlyby";

const Scene = dynamic(() => import("../three/Scene"), { ssr: false });

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

function applyChapter(id: string) {
  const ch = CHAPTERS[id] ?? CHAPTERS.page;
  const root = document.documentElement;
  root.style.setProperty("--bg", ch.bg);
  root.style.setProperty("--fg", ch.fg);
  root.dataset.chapter = ch.id;
  if (getState().chapter !== ch.id) {
    setState({ chapter: ch.id });
    sfx.blip();
  }
}

export default function Providers() {
  const pathname = usePathname();

  // Smooth scroll. Off for reduced motion.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sound = localStorage.getItem("sound") === "1";
    setState({ sound });
    let lenis: Lenis | null = null;
    let raf = 0;
    let last = window.scrollY;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
      scroller.to = (target) => lenis!.scrollTo(target as string | number, { offset: 0, duration: 1.4 });
    }
    const loop = (time: number) => {
      lenis?.raf(time);
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      live.velocity = live.velocity * 0.85 + (y - last) * 0.15;
      last = y;
      live.scroll = y;
      live.progress = max > 0 ? y / max : 0;
      document.documentElement.style.setProperty("--progress", String(live.progress));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onMove = (e: PointerEvent) => {
      live.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      live.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  // Chapters: whichever [data-chapter] crosses the middle of the screen owns the colours and the shape.
  useEffect(() => {
    setState({ menuOpen: false });
    let io: IntersectionObserver | null = null;
    const t = setTimeout(() => {
      const els = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
      if (!els.length) return applyChapter("page");
      applyChapter(els[0].dataset.chapter!);
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) applyChapter((e.target as HTMLElement).dataset.chapter!);
        },
        { rootMargin: "-50% 0px -50% 0px" },
      );
      els.forEach((el) => io!.observe(el));
    }, 50);
    return () => {
      clearTimeout(t);
      io?.disconnect();
    };
  }, [pathname]);

  // Shortcuts and easter eggs.
  useEffect(() => {
    let seq: string[] = [];
    let typed = "";
    let idle: ReturnType<typeof setTimeout>;
    const resetIdle = () => {
      clearTimeout(idle);
      document.documentElement.classList.remove("asleep");
      idle = setTimeout(() => document.documentElement.classList.add("asleep"), 60000);
    };
    const onKey = (e: KeyboardEvent) => {
      resetIdle();
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, [contenteditable]")) return;
      seq = [...seq, e.key].slice(-KONAMI.length);
      if (seq.join() === KONAMI.join()) {
        flashShape("scatter", 1400);
        setTimeout(() => flashShape("smiley", 2600), 1400);
        window.dispatchEvent(new CustomEvent("wingy"));
        toast("Cheat code accepted. +30 lives.");
      }
      typed = (typed + e.key.toLowerCase()).slice(-5);
      if (typed === "wingy") window.dispatchEvent(new CustomEvent("wingy"));
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "g" || e.key === "G") document.documentElement.classList.toggle("show-grid");
      if (e.key === "j" || e.key === "k") {
        const els = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
        const mid = window.innerHeight / 2;
        const idx = els.findIndex((el) => {
          const r = el.getBoundingClientRect();
          return r.top <= mid && r.bottom > mid;
        });
        const next = els[Math.min(els.length - 1, Math.max(0, idx + (e.key === "j" ? 1 : -1)))];
        if (next) scroller.to(next.offsetTop);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointermove", resetIdle, { passive: true });
    resetIdle();

    console.log(
      "%c\n   ⚡  satvik virmani\n\n   You opened the console. We should probably work together.\n   virmanisatvik01@gmail.com  ·  try the Konami code\n",
      "font-family: monospace; font-size: 13px; color: #0A0A0A; background: #D4FF3A; padding: 8px 4px;",
    );
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointermove", resetIdle);
      clearTimeout(idle);
    };
  }, []);

  return (
    <>
      <Scene />
      <Preloader />
      <Cursor />
      <Rail />
      <Toaster />
      <WingyFlyby />
      <div className="grain" aria-hidden="true" />
      <div className="layout-grid" aria-hidden="true" />
      <div className="zzz" aria-hidden="true">Zzz</div>
    </>
  );
}
