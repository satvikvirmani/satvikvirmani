import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { FadeUp } from "@/app/components/ui/Reveal";
import ReadingBar from "@/app/components/ui/ReadingBar";
import { POEM_THEMES, type PoemTheme } from "../themes";
import { getPoems } from "../utils";

export function generateStaticParams() {
  return getPoems().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPoems().find((x) => x.slug === slug);
  return p ? { title: `${p.title} | Poems | Satvik Virmani`, description: p.first } : {};
}

/** A row of interlocking links, between the movements of Liberty’s Lament. */
function Chain() {
  return (
    <svg className="chain" viewBox="0 0 320 24" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={6 + i * 34} y={i % 2 ? 7 : 3} width={40} height={i % 2 ? 10 : 18} rx={i % 2 ? 5 : 9} />
      ))}
    </svg>
  );
}

/** The access badge and the week strip that open Three days to Nowhere. */
function Badge() {
  return (
    <div className="badge-wrap" aria-hidden="true">
      <div className="badge mono">
        <span className="badge__clip" />
        <span className="badge__photo display">SV</span>
        <span className="badge__name">S. VIRMANI</span>
        <span>HYBRID · 3 DAYS / WEEK</span>
        <span>08 HRS · TAP IN, TAP OUT</span>
        <span className="badge__bars" />
      </div>
      <ol className="week mono">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <li key={i} className={i >= 1 && i <= 3 ? "is-office" : ""}>
            {d}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Header({ title, theme }: { title: string; theme: PoemTheme }) {
  return (
    <header className="poem__head">
      <Link href="/poems" className="mono back">
        ← All poems
      </Link>
      {theme.style === "office" ? <Badge /> : null}
      <span className="mono poem__theme">{theme.theme}</span>
      <h1 className="display poem__title" data-text={title}>
        {title}
      </h1>
      <p className="poem__note">{theme.note}</p>
    </header>
  );
}

export default async function PoemPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const poems = getPoems();
  const i = poems.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = poems[i];
  const theme: PoemTheme = POEM_THEMES[slug] ?? {
    style: "chains",
    theme: "A poem",
    note: "",
    color: "#0A0A0A",
    fg: "#F2EDE4",
    sections: [{ from: 0, chapter: "poem" }],
  };
  const stanzas = p.content
    .split("\n")
    .filter((l) => !l.trim().startsWith("{/*"))
    .join("\n")
    .trim()
    .split(/\n\s*\n/);
  const prev = poems[i - 1];
  const next = poems[i + 1];

  const sections = theme.sections.map((s, k) => ({ ...s, stanzas: stanzas.slice(s.from, theme.sections[k + 1]?.from ?? stanzas.length) }));

  return (
    <article className={`poem poem--${theme.style}`}>
      <ReadingBar />
      {sections.map((s, k) => {
        const extra: ReactNode =
          s.chapter === "chains-man" ? (
            <aside className="poem__aside mono">
              “To be too conscious is an illness, a real thorough-going illness.” Dostoevsky, <i>Notes from Underground</i>
            </aside>
          ) : null;
        return (
          <section key={s.chapter} data-chapter={s.chapter} className={`poem__section poem__section--${s.chapter}`}>
            {k === 0 ? <Header title={p.title} theme={theme} /> : null}
            {theme.style === "chains" && k > 0 ? <Chain /> : null}
            {s.label ? <h2 className="poem__label mono">{s.label}</h2> : null}
            <div className="poem__body">
              {s.stanzas.map((st, j) => (
                <FadeUp key={j}>
                  <div className={`stanza-row ${s.marks ? "has-mark" : ""}`}>
                    {s.marks ? <span className="stanza__mark mono">{s.marks[j]}</span> : null}
                    <p className="stanza">
                      {st.split("\n").map((l, n) => (
                        <span key={n} className="stanza__line">
                          {l}
                          <br />
                        </span>
                      ))}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </div>
            {extra}
            {k === sections.length - 1 ? (
              <nav className="poem__nav mono" aria-label="More poems">
                {prev ? <Link href={`/poems/${prev.slug}`}>← {prev.title}</Link> : <span />}
                {next ? <Link href={`/poems/${next.slug}`}>{next.title} →</Link> : <span />}
              </nav>
            ) : null}
          </section>
        );
      })}
    </article>
  );
}
