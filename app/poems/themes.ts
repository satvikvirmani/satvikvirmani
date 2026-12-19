import type { CSSProperties } from "react";

/**
 * How each poem is staged. A poem is split into sections by stanza index; each section is its own
 * chapter, so the page colours and the particle shape change as you read.
 */

export type PoemSection = {
  /** First stanza (0-based) of this section. */
  from: number;
  /** Chapter id from app/lib/chapters.ts: sets the colours and the particle shape. */
  chapter: string;
  label?: string;
  /** Optional small text beside each stanza in this section, one per stanza. */
  marks?: string[];
};

export type PoemTheme = {
  /** CSS modifier: .poem--{style} */
  style: "trip" | "chains" | "office";
  /** One-line theme, shown on cards and under the title. */
  theme: string;
  note: string;
  /** Card colours. */
  color: string;
  fg: string;
  sections: PoemSection[];
};

export const POEM_THEMES: Record<string, PoemTheme> = {
  "bang-bosta": {
    style: "trip",
    theme: "A bad trip",
    note: "A high told in pop culture, Rick and Morty to GTA to Kendrick, until the reaper shows up with a boat.",
    color: "#13091F",
    fg: "#E9FF6B",
    sections: [
      { from: 0, chapter: "poem-trip", label: "the high" },
      { from: 8, chapter: "poem-reaper", label: "the comedown" },
    ],
  },
  "libertys-lament": {
    style: "chains",
    theme: "Freedom’s cages",
    note: "Three things that look free and are not: a fed dog, a drifting ship, and a man with every choice in front of him.",
    color: "#0F2B3C",
    fg: "#EDE6D3",
    sections: [
      { from: 0, chapter: "chains-dog", label: "I · The dog: fed, and still leashed" },
      { from: 1, chapter: "chains-ship", label: "II · The ship: free of land, bound to the sea" },
      { from: 2, chapter: "chains-man", label: "III · The man: free to choose, chained by choosing" },
    ],
  },
  "three-days-to-nowhere": {
    style: "office",
    theme: "Hybrid work",
    note: "Three office days a week, eight hours each, of being paid to be present.",
    color: "#D6DADD",
    fg: "#15191E",
    sections: [
      {
        from: 0,
        chapter: "office-desk",
        marks: ["08:59 · TAP IN", "10:14", "12:31 · PANTRY", "14:02", "15:30", "16:59 · TAP OUT"],
      },
      { from: 6, chapter: "office-escape", label: "out of office" },
    ],
  },
};

/** Card colours for lists of poems: each card fills with its poem’s colours on hover. */
export function cardStyle(slug: string) {
  const t = POEM_THEMES[slug];
  return t ? ({ ["--card-bg" as string]: t.color, ["--card-fg" as string]: t.fg } as CSSProperties) : undefined;
}
