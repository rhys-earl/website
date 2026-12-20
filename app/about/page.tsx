import type { Metadata } from "next";
import Link from "next/link";
import { experiences, isPlaceholder, links, profile, researchAreas } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "About Rhys Earl, infectious disease modeller at the National University of Singapore.",
};

export default function AboutPage() {
  const shown = experiences.filter((e) => !isPlaceholder(e.title) && !isPlaceholder(e.org));

  return (
    <div className="col page">
      <h1 className="page-title">About</h1>
      <p className="page-sub">Infectious disease modelling, {profile.location}.</p>

      <div className="prose">
        <p>
          I build mathematical models of infectious disease: how antibody levels wane after infection or vaccination,
          when dengue will surge, and how influenza moves through a population.
        </p>
        <p>
          I&apos;m a {profile.role} at the {profile.institution}. Before that I was at {profile.previously}.
        </p>
        <p>
          My papers are on{" "}
          <a className="tlink" href={links.scholar} target="_blank" rel="noopener noreferrer">
            Google Scholar
          </a>{" "}
          and{" "}
          <a className="tlink" href={links.orcid} target="_blank" rel="noopener noreferrer">
            ORCID
          </a>
          , and my code is on{" "}
          <a className="tlink" href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          . For anything else,{" "}
          <Link className="tlink" href="/contact">
            get in touch
          </Link>
          .
        </p>
      </div>

      <h2 className="section-title" id="experience">
        Experience
      </h2>
      {shown.map((e) => (
        <div key={e.title + e.org} className="exp">
          <span className="badge" aria-hidden="true">
            {e.short}
          </span>
          <div>
            <h3>{e.org}</h3>
            {!isPlaceholder(e.description) && <p>{e.description}</p>}
            <p className="mono">
              {e.title} · {e.dateRange}
            </p>
          </div>
        </div>
      ))}

      <h2 className="section-title">Research interests</h2>
      <div className="tags">
        {researchAreas.map((a) => (
          <span key={a.title} className="tag">
            {a.title}
          </span>
        ))}
        <span className="tag">Mathematical modelling</span>
        <span className="tag">Forecasting</span>
        <span className="tag">Serology</span>
      </div>
    </div>
  );
}
