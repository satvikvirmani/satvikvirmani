import Link from "next/link";
import { EXPERIENCE } from "@/app/data/site";
import { Lines } from "../ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" data-chapter="experience" className="chapter experience" aria-labelledby="exp-title">
      <header className="chapter__head">
        <span className="mono">10 · THE PATH SO FAR</span>
        <Lines as="h2" id="exp-title" lines={["Path."]} className="display h-xl" />
      </header>
      <ol className="timeline">
        {EXPERIENCE.map((e) => (
          <li key={e.org} className="timeline__node" tabIndex={0}>
            <span className="mono timeline__when">{e.when}</span>
            <b className="timeline__org">{e.org}</b>
            <span className="timeline__role">{e.role}</span>
            <p className="timeline__impact">{e.impact}</p>
          </li>
        ))}
      </ol>
      <div className="ctas">
        <Link href="/resume" className="btn">Full resume →</Link>
        <a href="/assets/resume/resumev1.docx" download className="btn btn--ghost">Download ↓</a>
      </div>
    </section>
  );
}
