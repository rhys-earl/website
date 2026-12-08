import type { Metadata } from "next";
import { existsSync } from "node:fs";
import path from "node:path";
import ExperienceItem from "@/components/ExperienceItem";
import { experiences } from "@/lib/content";

export const metadata: Metadata = {
  title: "Experience",
  description: "Academic and professional experience of Rhys Earl.",
};

export default function ExperiencePage() {
  // The download button only appears once public/cv.pdf exists.
  const hasCv = existsSync(path.join(process.cwd(), "public", "cv.pdf"));

  return (
    <>
      <header className="wrap page-head">
        <p className="eyebrow" style={{ marginBottom: "1.25rem" }}>
          Experience
        </p>
        <div className="section-head" style={{ marginBottom: 0, alignItems: "flex-end" }}>
          <h1 className="h1" style={{ maxWidth: "14ch" }}>
            From Imperial to Singapore
          </h1>
          {hasCv && (
            <a href="/cv.pdf" download className="btn btn-primary">
              Download CV (PDF)
            </a>
          )}
        </div>
      </header>

      <div className="wrap page-body">
        <div className="rows">
          {experiences.map((exp) => (
            <ExperienceItem key={exp.title + exp.org} {...exp} />
          ))}
        </div>
      </div>
    </>
  );
}
