"use client";

import { useState } from "react";
import type { Publication } from "@/lib/content";

type Props = Publication & { authorName?: string; showAbstract?: boolean };

export default function PublicationCard({
  title,
  authors,
  venue,
  year,
  abstract,
  tags,
  doi,
  url,
  authorName = "Rhys Earl",
  showAbstract = true,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const long = abstract.length > 180;
  const href = url ?? (doi ? `https://doi.org/${doi}` : undefined);

  const authorList = authors.split(",").map((a) => a.trim());

  return (
    <article className="row">
      <div className="row-side">
        <span className="mono">{year}</span>
        {tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <div>
        <h3 className="row-title">
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="link">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        <p className="row-meta">
          {authorList.map((a, i) => (
            <span key={a}>
              {a === authorName ? <strong>{a}</strong> : a}
              {i < authorList.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
        <p className="row-meta">
          <em>{venue}</em>
          {doi && (
            <>
              {" · "}
              <a href={`https://doi.org/${doi}`} target="_blank" rel="noopener noreferrer" className="link link-accent">
                DOI ↗
              </a>
            </>
          )}
        </p>
        {showAbstract && (
          <>
            <p className="row-body">{expanded || !long ? abstract : abstract.slice(0, 180).trimEnd() + "…"}</p>
            {long && (
              <button type="button" className="text-btn" onClick={() => setExpanded((e) => !e)} aria-expanded={expanded}>
                {expanded ? "Show less" : "Read the abstract"}
              </button>
            )}
          </>
        )}
      </div>
    </article>
  );
}
