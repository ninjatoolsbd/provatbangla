import { createFileRoute } from "@tanstack/react-router";
import { newsSitemapXml } from "@/lib/news-feeds";
import { FEED_HEADERS, readPublishedFeedPosts } from "@/lib/news-feeds.server";

export const Route = createFileRoute("/news-sitemap.xml")({
  staticData: { sitemap: false },
  server: { handlers: { GET: async () => {
    try {
      const now = new Date();
      const posts = await readPublishedFeedPosts({ since: new Date(now.getTime() - 48 * 60 * 60 * 1000).toISOString(), until: now.toISOString() });
      return new Response(newsSitemapXml(posts, now), { headers: { ...FEED_HEADERS, "Content-Type": "application/xml; charset=utf-8" } });
    } catch (error) {
      console.error("News sitemap unavailable", error);
      return new Response("News sitemap unavailable", { status: 503, headers: FEED_HEADERS });
    }
  } } },
});