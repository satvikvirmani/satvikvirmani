import Link from "next/link";

export const metadata = { title: "Frame 0000", robots: { index: false } };

export default function FrameZero() {
  return (
    <section data-chapter="lost" className="chapter lost">
      <span className="mono">FRAME 0000 / 1200</span>
      <h1 className="display h-xxl">You found the first frame.</h1>
      <p className="lead">
        Every video starts here. So did this site: a blank page, a bad idea, and one keyframe. Thanks for poking around.
        Tell me how you got here and I owe you a coffee.
      </p>
      <Link href="/#contact" className="btn btn--acid">Claim the coffee →</Link>
    </section>
  );
}
