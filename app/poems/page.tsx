import Link from "next/link";
import { POEM_THEMES, cardStyle } from "@/app/poems/themes";
import { getPoems } from "./utils";

export const metadata = { title: "Poems | Satvik Virmani", description: "A few poems by Satvik Virmani." };

export default function Poems() {
  const poems = getPoems();
  return (
    <section data-chapter="writing" className="chapter page">
      <header className="chapter__head">
        <span className="mono">SOMETIMES, WORDS</span>
        <h1 className="display h-xl">Poems.</h1>
        <p className="lead">Not everything I make compiles. Each poem lives in its own world.</p>
      </header>
      <ul className="poems">
        {poems.map((p, i) => (
          <li key={p.slug}>
            <Link href={`/poems/${p.slug}`} className="poem-card" data-cursor="READ" style={cardStyle(p.slug)}>
              <span className="mono poem-card__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="poem-card__t display">{p.title}</span>
              <span className="poem-card__first" style={{ ["--len" as string]: p.first.length }}>{p.first}</span>
              <span className="mono poem-card__y">{POEM_THEMES[p.slug]?.theme ?? p.year}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mono small">
        <a href="https://satvikvirmani.medium.com/" target="_blank" rel="noopener noreferrer">More writing on Medium ↗</a>
      </p>
    </section>
  );
}
