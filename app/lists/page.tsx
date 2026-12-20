import type { Metadata } from "next";
import ListsView, { type Group } from "@/components/ListsView";
import { profiles } from "@/components/Icons";
import { fetchRSSPosts } from "@/lib/fetchRSS";
import { isPlaceholder, publications, reading, researchAreas, rssUrl, tools } from "@/lib/content";

export const revalidate = 3600; // refresh the writing feed hourly

export const metadata: Metadata = {
  title: "Lists",
  description: "Research, publications, writing and other lists from Rhys Earl.",
};

export default async function ListsPage() {
  const posts = await fetchRSSPosts(rssUrl, 20);

  const groups: Group[] = [
    {
      id: "research",
      label: "Research",
      items: researchAreas.map((a) => ({ title: a.title, note: a.summary })),
    },
    {
      id: "publications",
      label: "Publications",
      items: publications
        .filter((p) => !isPlaceholder(p.title) && !isPlaceholder(p.venue))
        .sort((a, b) => b.year - a.year)
        .map((p) => ({
          title: p.title,
          note: `${p.authors}. ${p.venue}.`,
          meta: String(p.year),
          href: p.url ?? (p.doi ? `https://doi.org/${p.doi}` : undefined),
        })),
    },
    {
      id: "writing",
      label: "Writing",
      items: posts.map((p) => ({ title: p.title, meta: p.date, href: p.url })),
    },
    { id: "reading", label: "Reading", items: reading },
    { id: "tools", label: "Tools", items: tools },
    {
      id: "profiles",
      label: "Profiles",
      items: profiles.map((p) => ({ title: p.label, href: p.href })),
    },
  ].filter((g) => g.items.length > 0);

  return (
    <div className="col page">
      <h1 className="page-title">Lists</h1>
      <p className="page-sub">Research, publications and other things worth keeping track of.</p>
      <ListsView groups={groups} />
    </div>
  );
}
