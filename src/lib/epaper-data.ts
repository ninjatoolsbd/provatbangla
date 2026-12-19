import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createPublicServerClient } from "@/lib/supabase-public";
import type { EpaperPost } from "@/components/epaper-sheet";

export type EpaperEdition = {
  id: string;
  title: string;
  edition_date: string;
  week_start: string | null;
  week_end: string | null;
  post_ids: string[];
};

const POST_COLS =
  "id,title,excerpt,content,category,image_url,slug,author_name,view_count,published_at,created_at";
export const LIVE_EPAPER_ID = "latest";

const dhakaDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Dhaka", dateStyle: "short" });
export const editionDateSchema = z.string().date();

const getEpaper = createServerFn({ method: "GET" })
  .validator(z.object({ id: z.string().optional(), date: editionDateSchema.optional() }))
  .handler(async ({ data: { id, date: archiveDate } }) => {
    const supabase = createPublicServerClient();
    const { data: list } = await supabase
      .from("epaper_editions")
      .select("id,title,edition_date,week_start,week_end,post_ids")
      .eq("is_published", true)
      .order("edition_date", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(20);
    const editions: EpaperEdition[] = (list ?? []).filter((e) => e.post_ids?.length);
    const requested = editions.find((e) => e.id === id);

    if (!requested) {
      let query = supabase
        .from("posts")
        .select(POST_COLS)
        .eq("status", "published")
        .order("published_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(40);
      if (archiveDate) {
        const start = new Date(`${archiveDate}T00:00:00+06:00`);
        const end = new Date(start.getTime() + 86_400_000);
        query = query
          .gte("published_at", start.toISOString())
          .lt("published_at", end.toISOString());
      }
      const { data: latest, error } = await query;
      if (archiveDate && error) throw error;
      const first = latest?.[0];
      if (first) {
        const date = dhakaDate.format(new Date(first.published_at ?? first.created_at));
        const posts = (latest ?? []).filter(
          (p) => dhakaDate.format(new Date(p.published_at ?? p.created_at)) === date,
        );
        const edition: EpaperEdition = {
          id: archiveDate ?? LIVE_EPAPER_ID,
          title: "প্রভাতবাংলা দৈনিক ই-পেপার",
          edition_date: date,
          week_start: null,
          week_end: null,
          post_ids: posts.map((post) => post.id),
        };
        return { editions, edition, posts };
      }
      if (archiveDate) return { editions, edition: null, posts: [] as EpaperPost[] };
    }

    const edition = requested ?? editions[0] ?? null;
    if (!edition) return { editions, edition, posts: [] as EpaperPost[] };
    const { data: posts } = await supabase
      .from("posts")
      .select(POST_COLS)
      .in("id", edition.post_ids)
      .eq("status", "published");
    return { editions, edition, posts: posts ?? [] };
  });

export async function loadEpaper(id?: string, date?: string) {
  if (date) return getEpaper({ data: { date } });
  try {
    return await getEpaper({ data: { id } });
  } catch {
    return { editions: [] as EpaperEdition[], edition: null, posts: [] as EpaperPost[] };
  }
}

export const editionLabel = (e: EpaperEdition, fmt: (d: string) => string) =>
  e.week_start ? `${fmt(e.week_start)} – ${fmt(e.edition_date)}` : fmt(e.edition_date);
