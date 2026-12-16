import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";

import { categories } from "@/lib/news-data";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";
import { createPublicServerClient } from "@/lib/supabase-public";

const BASE_URL = "https://provatbangla.com";
const PAGE_SIZE = 1000;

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
          const supabase = createPublicServerClient();
          for (let offset = 0; ; ) {
            const { data, error } = await supabase
              .from("posts")
              .select("slug, published_at, created_at")
              .eq("status", "published")
              .order("id")
              .range(offset, offset + PAGE_SIZE - 1);
            if (error) throw new Error(error.message);
            if (data.length === 0) break;
            for (const row of data) {
              if (!row.slug) continue;
              // Same address the article page declares as canonical.
              const href = `/post/${encodeURIComponent(row.slug)}`;
              const path = sitemapPathForLocation(router, { pathname: href, publicHref: href }, postRouteId);
              if (!path) continue;
              const published = row.published_at ?? row.created_at;
              entries.push(published ? { path, lastmod: new Date(published).toISOString() } : { path });
            }
            offset += data.length;
          }
        }

        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=900" },
        });
      },
    },
  },
});
