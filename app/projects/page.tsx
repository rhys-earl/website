import type { Metadata } from "next";
import { isPlaceholder, projects, publications, type Project } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Research projects by Rhys Earl: antibody decay, dengue forecasting and influenza.",
};

function ProjectCard({ p }: { p: Project }) {
  const body = (
    <>
      <div className="item-head">
        <span className="item-title">
          {p.title}
          {p.href && (
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          )}
        </span>
      </div>
      <p>{p.summary}</p>
      {p.tags && p.tags.length > 0 && <p className="mono item-tags">{p.tags.join(" · ")}</p>}
    </>
  );
  return p.href ? (
    <a className="item" href={p.href} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    <div className="item">{body}</div>
  );
}

export default function ProjectsPage() {
  // Publications appear once real (non-placeholder) entries are added in lib/content.ts.
  const pubs = publications
    .filter((p) => !isPlaceholder(p.title) && !isPlaceholder(p.venue))
    .sort((a, b) => b.year - a.year);

  return (
    <div className="col page">
      <h1 className="page-title">Projects</h1>
      <p className="page-sub">What I&apos;m working on.</p>

      <section className="list-group enter" aria-label="Projects">
        {projects.map((p, i) => (
          <div key={p.title} style={{ "--i": i } as React.CSSProperties}>
            <ProjectCard p={p} />
          </div>
        ))}
      </section>

      {pubs.length > 0 && (
        <section className="list-group" aria-labelledby="publications">
          <h2 id="publications">Publications</h2>
          {pubs.map((p) => {
            const href = p.url ?? (p.doi ? `https://doi.org/${p.doi}` : undefined);
            const body = (
              <>
                <div className="item-head">
                  <span className="item-title">
                    {p.title}
                    {href && (
                      <span className="arrow" aria-hidden="true">
                        ↗
                      </span>
                    )}
                  </span>
                  <span className="mono">{p.year}</span>
                </div>
                <p>
                  {p.authors}. {p.venue}.
                </p>
              </>
            );
            return href ? (
              <a key={p.title} className="item" href={href} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            ) : (
              <div key={p.title} className="item">
                {body}
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
