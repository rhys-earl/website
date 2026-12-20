import type { Metadata } from "next";
import { emails } from "@/lib/content";
import { BrandIcon, profiles } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Rhys Earl.",
};

export default function ContactPage() {
  return (
    <div className="col page">
      <h1 className="page-title">Contact</h1>
      <p className="page-sub">
        For collaborations, data or questions about my work, email is best. I try to reply within a few days.
      </p>

      <div className="big-links">
        {emails.map((e) => (
          <a key={e} href={`mailto:${e}`} className="tlink">
            {e}
          </a>
        ))}
      </div>

      <h2 className="section-title">Elsewhere</h2>
      {profiles.map((p) => (
        <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="item">
          <div className="item-head" style={{ justifyContent: "flex-start", alignItems: "center", gap: "0.85rem" }}>
            <BrandIcon path={p.path} color={p.color} size={20} />
            <span className="item-title">
              {p.label}
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
