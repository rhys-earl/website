import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap">
        <p className="eyebrow" style={{ marginBottom: "1.25rem" }}>
          404
        </p>
        <h1 className="h1" style={{ maxWidth: "14ch", marginBottom: "1.5rem" }}>
          This page is outside the model&apos;s range
        </h1>
        <p className="lede" style={{ marginBottom: "2rem" }}>
          The page you were looking for doesn&apos;t exist or has moved.
        </p>
        <Link href="/" className="btn btn-primary">
          Back to the home page
        </Link>
      </div>
    </section>
  );
}
