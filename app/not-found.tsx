import Link from "next/link";

export default function NotFound() {
  return (
    <section data-chapter="lost" className="chapter lost">
      <span className="mono">ERROR 404</span>
      <h1 className="display h-xxl">Frame not found.</h1>
      <p className="lead">We tried to interpolate this page from its neighbours. It didn’t work.</p>
      <Link href="/" className="btn btn--acid">Back to a real frame →</Link>
    </section>
  );
}
