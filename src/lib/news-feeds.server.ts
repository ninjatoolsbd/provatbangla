import { createPublicServerClient } from "./supabase-public";
import type { FeedPost } from "./news-feeds";

export const FEED_HEADERS = { "Cache-Control": "no-store" };

// Advance by the actual response size: a lower Data API cap must not omit rows.
export async function readPublishedFeedPosts(options: { since?: string; until?: string; limit?: number } = {}): Promise<FeedPost[]> {
  const client = createPublicServerClient();
  const posts: FeedPost[] = [];
  for (let offset = 0; ; ) {
    const pageSize = Math.min(1000, (options.limit ?? 50001) - offset);
    if (pageSize <= 0) break;
    let query = client.from("posts")
      .select("slug,title,excerpt,author_name,published_at,created_at")
      .eq("status", "published")
      .order("published_at", { ascending: false, nullsFirst: false }).order("id")
      .range(offset, offset + pageSize - 1);
    if (options.since) query = query.gte("published_at", options.since);
    if (options.until) query = query.lte("published_at", options.until);
    const { data, error } = await query;
    if (error) throw new Error(`Public feed query failed: ${error.message}`);
    if (!data?.length) break;
    for (const row of data) {
      if (!row.slug) throw new Error("Published article has no canonical slug");
      posts.push({ ...row, slug: row.slug });
    }
    offset += data.length;
    if (posts.length > 50000) throw new Error("Sitemap requires partitioning beyond 50000 articles");
  }
  return posts;
}