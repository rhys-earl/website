import { emails, profile } from "@/lib/content";
import { BrandIcon, profiles } from "./Icons";

export default function Footer() {
  return (
    <footer className="site-footer col">
      <div className="footer-inner">
        <p className="mono">
          © {new Date().getFullYear()} {profile.name} ·{" "}
          <a className="tlink" href={`mailto:${emails[0]}`}>
            Email
          </a>
        </p>
        <div className="socials">
          {profiles.map((p) => (
            <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={p.label}>
              <BrandIcon path={p.path} color={p.color} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
