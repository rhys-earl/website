"use client";

// Animates the page content when moving between pages. Menu links slide the
// content left or right; every other link uses a short fade and rise.
// The CSS for each animation is in globals.css under "Page transitions".

import { ViewTransition, useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const first = useRef(true);

  // After the first page change, turn off each page's own rise-in animation,
  // so content doesn't animate twice.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    document.documentElement.dataset.navigated = "";
  }, [pathname]);

  return (
    <ViewTransition
      update={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "page-fade" }}
      default="none"
    >
      <div className="page-root">{children}</div>
    </ViewTransition>
  );
}
