import Link from "next/link";
import type { CSSProperties } from "react";
import PublicationCard from "@/components/PublicationCard";
import BlogPostCard from "@/components/BlogPostCard";
import { ForecastFigure, AreaFigure } from "@/components/Figures";
import { fetchRSSPosts } from "@/lib/fetchRSS";
import { emails, profile, publications, researchAreas, rssUrl } from "@/lib/content";

export const revalidate = 3600;

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default async function Home() {
  const posts = await fetchRSSPosts(rssUrl, 3);
  const featured = publications.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy enter">
            <p className="eyebrow" style={i(0)}>
              Infectious disease modelling · {profile.location}
            </p>
            <h1 className="display" style={i(1)}>
              Rhys Earl
            </h1>
            <p className="lede" style={i(2)}>
              {profile.statement}
            </p>
            <div className="hero-facts mono" style={i(3)}>
              <span>
                {profile.role}, {profile.institution}
              </span>
              <span>Previously {profile.previously}</span>
            </div>
            <div className="actions" style={i(4)}>
              <Link href="/research" className="btn btn-primary">
                See my research <span className="arrow">→</span>
              </Link>
              <Link href="/contact" className="btn btn-ghost">
                Get in touch
              </Link>
            </div>
          </div>

          <div className="card hero-figure enter">
            <div className="figure-meta mono" style={i(2)}>
              <span>Observed</span>
              <span>Forecast</span>
            </div>
            <div style={i(3)}>
              <ForecastFigure />
            </div>
          </div>
        </div>
      </section>

      {/* Research areas */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">What I work on</h2>
            <Link href="/research" className="link link-accent">
              Research and publications →
            </Link>
          </div>
          <div className="area-grid">
            {researchAreas.map((area) => (
              <Link key={area.id} href={`/research#${area.id}`} className="card area">
                <div className="area-figure">
                  <AreaFigure id={area.id} />
                </div>
                <h3 className="h3">{area.title}</h3>
                <p>{area.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Selected publications */}
      {featured.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2 className="h2">Selected publications</h2>
              <Link href="/research" className="link link-accent">
                All publications →
              </Link>
            </div>
            <div className="rows">
              {featured.map((pub) => (
                <PublicationCard key={pub.title} {...pub} showAbstract={false} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Writing: only shown once the feed has posts */}
      {posts.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2 className="h2">Latest writing</h2>
              <Link href="/blog" className="link link-accent">
                All posts →
              </Link>
            </div>
            <div className="post-grid">
              {posts.map((post) => (
                <BlogPostCard key={post.url} {...post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Close */}
      <section className="close">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h2 className="h1">Working on dengue, influenza or serology? Let&apos;s talk.</h2>
          <div className="email-list">
            {emails.map((e) => (
              <a key={e} href={`mailto:${e}`} className="link">
                {e}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
