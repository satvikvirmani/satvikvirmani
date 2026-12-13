import { NUMBERS } from "@/app/data/site";
import Odometer from "../ui/Odometer";
import { Lines } from "../ui/Reveal";

export default function Numbers() {
  return (
    <section id="numbers" data-chapter="numbers" className="chapter numbers" aria-labelledby="numbers-title">
      <header className="chapter__head">
        <span className="mono">08 · BY THE NUMBERS</span>
        <Lines as="h2" id="numbers-title" lines={["Receipts."]} className="display h-xl" />
      </header>
      <ul className="bento">
        {NUMBERS.map((n, i) => (
          <li key={n.label + i} className={`bento__tile bento__tile--${i}`} tabIndex={0}>
            <div className="bento__inner">
              <div className="bento__front">
                <span className="bento__v display">
                  <Odometer value={n.value} />
                </span>
                <span className="mono">{n.label}</span>
              </div>
              <div className="bento__back">
                <p>{n.back}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mono small center">Hover or focus a tile for the story behind the number.</p>
    </section>
  );
}
