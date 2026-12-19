import { beforeEach, expect, it, vi } from "vitest";

const { read, filters, ranges } = vi.hoisted(() => ({ read: vi.fn(), filters: vi.fn(), ranges: vi.fn() }));
vi.mock("./supabase-public", () => ({ createPublicServerClient: () => ({ from: () => {
  const query = { select: () => query, eq: filters.mockImplementation(() => query), order: () => query, gte: () => query, lte: () => query, range: ranges.mockImplementation((start, end) => read(start, end)) };
  return query;
} }) }));
import { readPublishedFeedPosts } from "./news-feeds.server";

beforeEach(() => vi.clearAllMocks());

it("continues past short pages and filters out unpublished data at the source", async () => {
  read.mockResolvedValueOnce({ data: [{ slug: "one" }, { slug: "two" }], error: null })
    .mockResolvedValueOnce({ data: [{ slug: "three" }], error: null })
    .mockResolvedValueOnce({ data: [], error: null });
  expect(await readPublishedFeedPosts()).toHaveLength(3);
  expect(ranges.mock.calls.map((args) => args[0])).toEqual([0, 2, 3]);
  expect(filters).toHaveBeenCalledWith("status", "published");
});

it("rejects a failed later page instead of returning an incomplete sitemap", async () => {
  read.mockResolvedValueOnce({ data: [{ slug: "one" }], error: null })
    .mockResolvedValueOnce({ data: null, error: { message: "unavailable" } });
  await expect(readPublishedFeedPosts()).rejects.toThrow("Public feed query failed");
});