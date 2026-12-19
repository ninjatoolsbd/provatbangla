import { SITE_NAME, SITE_URL } from "./seo";

export interface FeedPost {
  slug: string;
  title: string;
  excerpt: string | null;
  author_name: string | null;
  published_at: string | null;
  created_at: string;
}

export function escapeFeedXml(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]!);
}

export function postPublicationDate(post: Pick<FeedPost, "published_at" | "created_at">): string {
  const date = new Date(post.published_at ?? post.created_at);
  if (!Number.isFinite(date.getTime())) throw new Error("Invalid article publication date");
  return date.toISOString();
}

export function isRecentNews(post: FeedPost, now: Date): boolean {
  const published = Date.parse(postPublicationDate(post));
  return published >= now.getTime() - 48 * 60 * 60 * 1000 && published <= now.getTime();
}

export function feedPostUrl(slug: string): string {
  return `${SITE_URL}/post/${encodeURIComponent(slug)}`;
}

export function newsSitemapXml(posts: FeedPost[], now: Date): string {
  const recent = posts.filter((post) => isRecentNews(post, now));
  if (recent.length > 1000) throw new Error("News sitemap exceeds 1000 articles; split required");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${recent.map((post) => `
  <url><loc>${escapeFeedXml(feedPostUrl(post.slug))}</loc><lastmod>${postPublicationDate(post)}</lastmod>
    <news:news><news:publication><news:name>${escapeFeedXml(SITE_NAME)}</news:name><news:language>bn</news:language></news:publication>
      <news:publication_date>${postPublicationDate(post)}</news:publication_date><news:title>${escapeFeedXml(post.title)}</news:title>
    </news:news></url>`).join("")}
</urlset>`;
}

export function atomXml(posts: FeedPost[]): string {
  // Feed timestamp reflects its newest article, never request/build time.
  const updated = posts.map(postPublicationDate).sort().at(-1) ?? "1970-01-01T00:00:00.000Z";
  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="bn">
  <id>${SITE_URL}/atom.xml</id><title>${escapeFeedXml(SITE_NAME)}</title><updated>${updated}</updated>
  <link rel="self" href="${SITE_URL}/atom.xml" type="application/atom+xml"/><link rel="alternate" href="${SITE_URL}/"/>
  <author><name>${escapeFeedXml(SITE_NAME)}</name></author>${posts.map((post) => `
  <entry><id>${escapeFeedXml(feedPostUrl(post.slug))}</id><title>${escapeFeedXml(post.title)}</title>
    <link rel="alternate" href="${escapeFeedXml(feedPostUrl(post.slug))}"/>
    <published>${postPublicationDate(post)}</published><updated>${postPublicationDate(post)}</updated>
    <author><name>${escapeFeedXml(post.author_name || SITE_NAME)}</name></author>
    <summary type="text">${escapeFeedXml((post.excerpt ?? "").replace(/<[^>]*>/g, " ").trim())}</summary>
  </entry>`).join("")}
</feed>`;
}