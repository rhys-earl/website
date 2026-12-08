import { links, profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <p className="mono">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <div className="footer-links">
          <a className="link" href={links.scholar} target="_blank" rel="noopener noreferrer">
            Google Scholar
          </a>
          <a className="link" href={links.orcid} target="_blank" rel="noopener noreferrer">
            ORCID
          </a>
          <a className="link" href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a className="link" href={links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
