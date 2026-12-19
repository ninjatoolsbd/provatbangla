import { createFileRoute } from "@tanstack/react-router";
import { atomXml } from "@/lib/news-feeds";
import { FEED_HEADERS, readPublishedFeedPosts } from "@/lib/news-feeds.server";

export const Route = createFileRoute("/atom.xml")({
  staticData: { sitemap: false },
  server: { handlers: { GET: async () => {
    try {
      const posts = await readPublishedFeedPosts({ limit: 50 });
      return new Response(atomXml(posts), { headers: { ...FEED_HEADERS, "Content-Type": "application/atom+xml; charset=utf-8" } });
    } catch (error) {
      console.error("Atom feed unavailable", error);
      return new Response("Atom feed unavailable", { status: 503, headers: FEED_HEADERS });
    }
  } } },
});