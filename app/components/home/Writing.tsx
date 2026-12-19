import Link from "next/link";
import { FadeUp, Lines } from "../ui/Reveal";

export type PoemCard = { slug: string; title: string; first: string; year: string; placeholder: boolean };

export default function Writing({ poems }: { poems: PoemCard[] }) {
  return (
    <section id="writing" data-chapter="writing" className="chapter writing" aria-labelledby="writing-title">
      <header className="chapter__head">
        <span className="mono">10 · SOMETIMES, WORDS</span>
        <Lines as="h2" id="writing-title" lines={["Sometimes,", "words."]} className="display h-xl" />
        <p className="lead">Not everything I make compiles. A few poems.</p>
      </header>
      <ul className="poems">
        {poems.map((p, i) => (
          <FadeUp key={p.slug} delay={i * 0.06}>
            <li>
              <Link href={`/poems/${p.slug}`} className="poem-card" data-cursor="READ">
                <span className="mono poem-card__n">{String(i + 1).padStart(2, "0")}</span>
                <span className="poem-card__t display">{p.title}</span>
                <span className="poem-card__first" style={{ ["--len" as string]: p.first.length }}>
                  {p.first}
                </span>
                <span className="mono poem-card__y">{p.placeholder ? "coming soon" : p.year}</span>
              </Link>
            </li>
          </FadeUp>
        ))}
      </ul>
      <p className="mono small">
        <Link href="/poems">All poems →</Link> · <a href="https://satvikvirmani.medium.com/" target="_blank" rel="noopener noreferrer">More on Medium ↗</a>
      </p>
    </section>
  );
}
