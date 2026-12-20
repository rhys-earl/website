"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/lib/content";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

// Page order, left to right. Moving right in the menu slides content left, and back.
const order = ["/", ...navLinks.map((l) => l.href)];

export default function Navbar() {
  const pathname = usePathname();
  const here = order.indexOf(pathname);
  const direction = (href: string) => {
    const there = order.indexOf(href);
    if (here < 0 || there === here) return undefined;
    return [there > here ? "nav-forward" : "nav-back"];
  };

  return (
    <header className="nav-wrap col">
      <nav className="nav" aria-label="Main">
        <Link href="/" className="avatar" aria-label={`${profile.name}, home`} transitionTypes={direction("/")}>
          {profile.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile.photo} alt="" />
          ) : (
            "RE"
          )}
        </Link>

        <div className="nav-links">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              transitionTypes={direction(link.href)}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <ThemeToggle />
      </nav>
    </header>
  );
}
