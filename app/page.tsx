import Link from "next/link";
import type { CSSProperties } from "react";
import ParticlePhoto from "@/components/ParticlePhoto";
import { profile } from "@/lib/content";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function Home() {
  return (
    <div className="col home">
      <div className="home-grid">
        <div className="intro enter">
          <p style={i(0)}>
            I&apos;m Rhys, an <span className="highlight">infectious disease modeller</span> based in{" "}
            {profile.location}. I&apos;m a {profile.role} at the{" "}
            <a className="tlink" href={profile.institutionUrl} target="_blank" rel="noopener noreferrer">
              {profile.institution}
            </a>
            , working on antibody decay, dengue forecasting and influenza.
          </p>
          <p style={i(1)}>
            Before that I was at {profile.previously}. You can read{" "}
            <Link className="tlink" href="/about">
              more about me
            </Link>
            , browse my{" "}
            <Link className="tlink" href="/lists">
              lists
            </Link>
            , or{" "}
            <Link className="tlink" href="/contact">
              get in touch
            </Link>
            .
          </p>
        </div>

        <ParticlePhoto src="/home-photo.jpg" alt="A bare tree in a green field at dawn, with cows standing beneath it." />
      </div>
    </div>
  );
}
