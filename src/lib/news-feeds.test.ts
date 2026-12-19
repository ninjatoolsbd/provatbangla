import { describe, expect, it } from "vitest";
import { atomXml, isRecentNews, newsSitemapXml, postPublicationDate, type FeedPost } from "./news-feeds";

const now = new Date("2026-12-19T14:40:00Z");
const post: FeedPost = { slug: "বাংলা খবর", title: "খবর & <শিরোনাম>", excerpt: "সারাংশ", author_name: "রহমত আলী", published_at: now.toISOString(), created_at: "2026-12-01T00:00:00Z" };

describe("news feed rules", () => {
  it("uses the article publication date, not the request date", () => {
    expect(postPublicationDate({ ...post, published_at: "2026-12-18T10:00:00Z" })).toBe("2026-12-18T10:00:00.000Z");
  });
  it("includes the 48-hour boundary but excludes older and future news", () => {
    expect(isRecentNews({ ...post, published_at: "2026-12-17T14:40:00Z" }, now)).toBe(true);
    expect(isRecentNews({ ...post, published_at: "2026-12-17T14:39:59Z" }, now)).toBe(false);
    expect(isRecentNews({ ...post, published_at: "2026-12-19T14:40:01Z" }, now)).toBe(false);
  });
  it("escapes titles and uses the public domain in the news sitemap", () => {
    const xml = newsSitemapXml([post], now);
    expect(xml).toContain("<news:language>bn</news:language>");
    expect(xml).toContain("খবর &amp; &lt;শিরোনাম&gt;");
    expect(xml).toContain(`https://provatbangla.com/post/${encodeURIComponent(post.slug)}`);
    expect(xml).toContain(`<lastmod>${post.published_at}</lastmod>`);
  });
  it("does not silently truncate an oversized news sitemap", () => {
    expect(() => newsSitemapXml(Array.from({ length: 1001 }, () => post), now)).toThrow("split required");
  });
  it("emits stable Atom ids, timestamps and author names", () => {
    const xml = atomXml([post]);
    expect(xml).toContain("http://www.w3.org/2005/Atom");
    expect(xml).toContain(`<id>https://provatbangla.com/post/${encodeURIComponent(post.slug)}</id>`);
    expect(xml).toContain(`<updated>${post.published_at}</updated>`);
    expect(xml).toContain("<name>রহমত আলী</name>");
  });
});