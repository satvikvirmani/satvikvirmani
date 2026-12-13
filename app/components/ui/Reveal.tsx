"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Mask slide-up for display lines. The heading is observed, not the clipped lines inside it. */
export function Lines({ lines, className = "", as = "h2", delay = 0, id }: { lines: ReactNode[]; className?: string; as?: "h1" | "h2" | "h3" | "p"; delay?: number; id?: string }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      id={id}
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: 0.08, delayChildren: delay }}
    >
      {lines.map((l, i) => (
        <span key={i} className="line-mask">
          <motion.span
            className="line-inner"
            variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 1, ease } } }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function FadeUp({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Splits a word into letters that bounce on hover. */
export function Bouncy({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`bouncy ${className}`} aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} aria-hidden="true" style={{ ["--i" as string]: i }}>
          {c === " " ? " " : c}
        </span>
      ))}
    </span>
  );
}
