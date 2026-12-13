import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Featured } from "@/app/data/site";
import { CHAPTERS } from "@/app/lib/chapters";
import CountUp from "../ui/CountUp";
import Magnetic from "../ui/Magnetic";
import Marquee from "../ui/Marquee";
import { FadeUp, Lines } from "../ui/Reveal";

export default function ProjectChapter({ p, demo, next, extraLinks }: { p: Featured; demo?: ReactNode; next?: string; extraLinks?: ReactNode }) {
  const ch = CHAPTERS[p.chapter];
  const id = `${p.chapter}-title`;
  return (
    <section id={p.chapter} data-chapter={p.chapter} className="chapter project" aria-labelledby={id}>
      <div className="chapter__num display" aria-hidden="true">
        {ch.num}
      </div>
      <div className="project__intro">
        <div className="project__meta mono">
          <span className="pill">{p.tag}</span>
          <span>{p.year}</span>
        </div>
        <Lines as="h2" id={id} lines={[p.title]} className="project__title display" />
        <FadeUp>
          <blockquote className="project__quote">“{p.quote}”</blockquote>
        </FadeUp>
      </div>
      <div className="project__grid">
        <div className="project__story">
          <ol className="beats">
            {[
              ["Problem", p.problem],
              ["Build", p.build],
              ["Outcome", p.outcome],
            ].map(([k, v], i) => (
              <FadeUp key={k} delay={i * 0.06}>
                <li className="beat">
                  <span className="beat__k mono">
                    0{i + 1} · {k}
                  </span>
                  <p>{v}</p>
                </li>
              </FadeUp>
            ))}
          </ol>
          <dl className="stats">
            {p.stats.map((s) => (
              <div key={s.caption} className="stat" title={s.caption}>
                <dt className="stat__v display">
                  {s.prefix}
                  <CountUp to={s.value} decimals={s.decimals} />
                  <small>{s.suffix}</small>
                </dt>
                <dd className="stat__c mono">{s.caption}</dd>
              </div>
            ))}
          </dl>
          <ul className="chips" aria-label="Built with">
            {p.stack.map((s) => (
              <li key={s} className="chip mono">
                {s}
              </li>
            ))}
          </ul>
          <div className="ctas">
            <Magnetic>
              <Link href={`/projects/${p.slug}`} className="btn" data-cursor={p.cta}>
                Read the story →
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost" data-cursor="CODE">
                GitHub ↗
              </a>
            </Magnetic>
            {extraLinks}
          </div>
        </div>
        <div className="project__media">
          <div className="project__sticky">
            {demo}
            {p.image && !demo ? (
              <figure className="frame frame--rgb">
                <Image src={p.image} alt={`${p.title} screenshot`} width={1200} height={800} />
              </figure>
            ) : null}
          </div>
        </div>
      </div>
      {next ? <Marquee items={[`Next: ${next}`, `Next: ${next}`, `Next: ${next}`]} className="marquee--next display" speed={80} /> : null}
    </section>
  );
}
