import type { Experience } from "@/lib/content";

export default function ExperienceItem({ title, org, dateRange, bullets, tags }: Experience) {
  return (
    <article className="row">
      <div className="row-side">
        <span className="mono">{dateRange}</span>
      </div>
      <div>
        <h2 className="row-title">{title}</h2>
        <p className="row-meta">{org}</p>
        {bullets.length > 0 && (
          <ul>
            {bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "1rem" }}>
            {tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
