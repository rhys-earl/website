interface BlogPostCardProps {
  title: string;
  date: string;
  excerpt: string;
  url: string;
  platform?: string;
}

export default function BlogPostCard({ title, date, excerpt, url, platform = "Substack" }: BlogPostCardProps) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="card post">
      <span className="mono">{date}</span>
      <h3 className="h3">{title}</h3>
      <p>{excerpt.length > 150 ? excerpt.slice(0, 150).trimEnd() + "…" : excerpt}</p>
      <span className="read">Read on {platform} →</span>
    </a>
  );
}
