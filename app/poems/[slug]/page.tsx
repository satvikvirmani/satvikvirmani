import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeUp } from "@/app/components/ui/Reveal";
import ReadingBar from "@/app/components/ui/ReadingBar";
import { getPoems } from "../utils";

export function generateStaticParams() {
  return getPoems().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPoems().find((x) => x.slug === slug);
  return p ? { title: `${p.title} | Poems | Satvik Virmani`, description: p.first } : {};
}

export default async function PoemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const poems = getPoems();
  const i = poems.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = poems[i];
  const stanzas = p.content
    .split("\n")
    .filter((l) => !l.trim().startsWith("{/*"))
    .join("\n")
    .trim()
    .split(/\n\s*\n/);
  const prev = poems[i - 1];
  const next = poems[i + 1];
  return (
    <article data-chapter="poem" className="poem">
      <ReadingBar />
      <Link href="/poems" className="mono back">← All poems</Link>
      <header>
        <span className="mono">{p.placeholder ? "Placeholder" : p.year}</span>
        <h1 className="display poem__title">{p.title}</h1>
      </header>
      <div className="poem__body">
        {stanzas.map((s, k) => (
          <FadeUp key={k}>
            <p className="stanza">
              {s.split("\n").map((l, j) => (
                <span key={j}>
                  {l}
                  <br />
                </span>
              ))}
            </p>
          </FadeUp>
        ))}
      </div>
      <nav className="poem__nav mono" aria-label="More poems">
        {prev ? <Link href={`/poems/${prev.slug}`}>← {prev.title}</Link> : <span />}
        {next ? <Link href={`/poems/${next.slug}`}>{next.title} →</Link> : <span />}
      </nav>
    </article>
  );
}
