"use client";

import { useState } from "react";

type Card = { url: string; name: string; cat: string; tags: string[]; conf: number };

const SEED: Card[] = [
  { url: "threejs.org", name: "three.js", cat: "Dev / Graphics", tags: ["webgl", "3d"], conf: 97 },
  { url: "fonts.google.com", name: "Google Fonts", cat: "Design / Type", tags: ["fonts"], conf: 94 },
  { url: "paperswithcode.com", name: "Papers with Code", cat: "Research / ML", tags: ["papers", "sota"], conf: 91 },
  { url: "lrclib.net", name: "LRCLIB", cat: "Music / Lyrics", tags: ["api", "lyrics"], conf: 88 },
  { url: "coolors.co", name: "Coolors", cat: "Design / Colour", tags: ["palette"], conf: 92 },
];

// A pretend classifier for the demo. The real one asks Gemini to read the page.
function classify(raw: string): Card {
  const url = raw.replace(/^https?:\/\//, "").replace(/\/.*$/, "") || "example.com";
  const host = url.split(".").slice(-2, -1)[0] ?? url;
  const rules: [RegExp, string, string[]][] = [
    [/git|code|dev|stack|npm/, "Dev / Tools", ["code"]],
    [/design|dribbble|figma|font|color|colour/, "Design / Inspiration", ["design"]],
    [/arxiv|paper|ml|ai|kaggle/, "Research / ML", ["ml"]],
    [/music|spotify|lyrics|sound/, "Music", ["audio"]],
    [/news|blog|medium|substack/, "Reading / Articles", ["read"]],
  ];
  const hit = rules.find(([re]) => re.test(url));
  return {
    url,
    name: host.charAt(0).toUpperCase() + host.slice(1),
    cat: hit?.[1] ?? "Misc / Interesting",
    tags: hit?.[2] ?? ["saved"],
    conf: hit ? 80 + ((url.length * 7) % 18) : 55 + (url.length % 20),
  };
}

export default function ShelfDemo() {
  const [cards, setCards] = useState<Card[]>(SEED);
  const [val, setVal] = useState("");
  const [busy, setBusy] = useState(false);
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!val.trim()) return;
    setBusy(true);
    setTimeout(() => {
      setCards((c) => [{ ...classify(val.trim()) }, ...c].slice(0, 8));
      setVal("");
      setBusy(false);
    }, 700);
  };
  return (
    <div className="demo shelf-demo">
      <form className="shelf-form" onSubmit={add}>
        <label htmlFor="shelf-url" className="mono small">Paste a link (demo, nothing is sent)</label>
        <div className="shelf-form__row">
          <input id="shelf-url" value={val} onChange={(e) => setVal(e.target.value)} placeholder="https://github.com" className="input" />
          <button className="btn btn--sm" disabled={busy}>{busy ? "Reading…" : "File it"}</button>
        </div>
      </form>
      <ul className="board">
        {cards.map((c, i) => (
          <li key={c.url + i} className="pin" style={{ ["--h" as string]: `${90 + ((c.url.length * 13) % 70)}px` }}>
            <span className="pin__cat mono">{c.cat}</span>
            <b className="pin__name">{c.name}</b>
            <span className="pin__url mono">{c.url}</span>
            <span className="pin__tags mono">{c.tags.map((t) => `#${t}`).join(" ")}</span>
            <span className="pin__conf mono" title="confidence">{c.conf}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
