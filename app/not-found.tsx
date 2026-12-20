import Link from "next/link";

export default function NotFound() {
  return (
    <div className="col page">
      <p className="mono" style={{ marginBottom: "0.75rem" }}>
        404
      </p>
      <h1 className="page-title">Page not found</h1>
      <p className="page-sub">
        This page doesn&apos;t exist or has moved.{" "}
        <Link href="/" className="tlink">
          Go to the home page
        </Link>
        .
      </p>
    </div>
  );
}
