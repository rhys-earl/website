"use client";

import { useState } from "react";

export type Item = { title: string; note?: string; meta?: string; href?: string };
export type Group = { id: string; label: string; items: Item[] };

export default function ListsView({ groups }: { groups: Group[] }) {
  const [active, setActive] = useState<string>("all");
  const shown = active === "all" ? groups : groups.filter((g) => g.id === active);

  return (
    <>
      {groups.length > 1 && (
        <div className="chips" role="group" aria-label="Filter lists">
          {[{ id: "all", label: "All" }, ...groups].map((g) => (
            <button key={g.id} type="button" className="chip" aria-pressed={active === g.id} onClick={() => setActive(g.id)}>
              {g.label}
            </button>
          ))}
        </div>
      )}

      {shown.map((g) => (
        <section key={g.id} className="list-group" aria-labelledby={`list-${g.id}`}>
          <h2 id={`list-${g.id}`}>{g.label}</h2>
          {g.items.map((item) => {
            const body = (
              <>
                <div className="item-head">
                  <span className="item-title">
                    {item.title}
                    {item.href && (
                      <span className="arrow" aria-hidden="true">
                        ↗
                      </span>
                    )}
                  </span>
                  {item.meta && <span className="mono">{item.meta}</span>}
                </div>
                {item.note && <p>{item.note}</p>}
              </>
            );
            return item.href ? (
              <a key={item.title} className="item" href={item.href} target="_blank" rel="noopener noreferrer">
                {body}
              </a>
            ) : (
              <div key={item.title} className="item">
                {body}
              </div>
            );
          })}
        </section>
      ))}
    </>
  );
}
