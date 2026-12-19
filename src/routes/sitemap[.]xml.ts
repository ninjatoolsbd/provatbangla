import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";

import { categories } from "@/lib/news-data";
import { SITE_URL } from "@/lib/seo";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";
import { postPublicationDate } from "@/lib/news-feeds";
import { FEED_HEADERS, readPublishedFeedPosts } from "@/lib/news-feeds.server";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));

        const categoryRouteId = "/category/$slug";
        if (isSitemapRouteIncluded(router.routesById[categoryRouteId])) {
          for (const category of categories) {
            const location = router.buildLocation({
              to: "/category/$slug",
              params: { slug: category.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, categoryRouteId);
            if (path) entries.push({ path });
          }
        }

        const postRouteId = "/post/$slug";
        if (isSitemapRouteIncluded(router.routesById[postRouteId])) {
          // Same visibility filter as the public article page; a failed batch
          // throws so a partial sitemap is never served.
          const posts = await readPublishedFeedPosts();
          for (const row of posts) {
            // Same address the article page declares as canonical.
            const href = `/post/${encodeURIComponent(row.slug)}`;
            const path = sitemapPathForLocation(router, { pathname: href, publicHref: href }, postRouteId);
            if (!path) continue;
            entries.push({ path, lastmod: postPublicationDate(row) });
          }
        }

        return new Response(sitemapXML(SITE_URL, entries), {
          headers: { ...FEED_HEADERS, "Content-Type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
