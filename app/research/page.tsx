import type { Metadata } from "next";
import PublicationCard from "@/components/PublicationCard";
import { AreaFigure } from "@/components/Figures";
import { links, publications, researchAreas } from "@/lib/content";

export const metadata: Metadata = {
  title: "Research",
  description: "Research areas and publications by Rhys Earl: antibody decay, dengue forecasting and influenza.",
};

export default function ResearchPage() {
  const sorted = [...publications].sort((a, b) => b.year - a.year);

  return (
    <>
      <header className="wrap page-head">
        <p className="eyebrow" style={{ marginBottom: "1.25rem" }}>
          Research
        </p>
        <h1 className="h1" style={{ maxWidth: "16ch", marginBottom: "1.5rem" }}>
          Models for when, where and how infections spread
        </h1>
        <div className="actions">
          <a href={links.scholar} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Google Scholar ↗
          </a>
          <a href={links.orcid} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            ORCID ↗
          </a>
        </div>
      </header>

      <section className="section" aria-labelledby="areas">
        <div className="wrap">
          <h2 id="areas" className="h2" style={{ marginBottom: "2.5rem" }}>
            Areas
          </h2>
          <div className="area-grid">
            {researchAreas.map((area) => (
              <article key={area.id} id={area.id} className="card area" style={{ scrollMarginTop: "6rem" }}>
                <div className="area-figure">
                  <AreaFigure id={area.id} />
                </div>
                <h3 className="h3">{area.title}</h3>
                <p>{area.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-body" aria-labelledby="pubs">
        <div className="wrap">
          <h2 id="pubs" className="h2" style={{ marginBottom: "2.5rem" }}>
            Publications
          </h2>
          <div className="rows">
            {sorted.map((pub) => (
              <PublicationCard key={pub.title} {...pub} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
