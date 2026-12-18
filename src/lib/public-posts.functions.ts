import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { createPublicServerClient } from "@/lib/supabase-public";

function pickPostFields(p: any) {
  if (!p) return null;
  return {
    id: p.id,
    title: p.title,
    slug: p.slug,
    
    excerpt: p.excerpt,
    content: p.content,
    image_url: p.image_url,
    category: p.category,
    seo_title: p.seo_title,
    seo_description: p.seo_description,
    status: p.status,
    author_id: p.author_id ?? null,
    author_name: p.author_name,
    published_at: p.published_at,
    created_at: p.created_at,
    updated_at: p.updated_at,
    location: p.location,
    image_caption: p.image_caption
  };
}

export const getPublishedPost = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => z.object({ slug: z.string().min(1) }).parse(input))
  .handler(async ({ data }) => {
    const supabase = createPublicServerClient();

    const { data: post, error } = await supabase
      .from("posts")
      .select("*")
      .eq("slug", data.slug)
      .eq("status", "published")
      .maybeSingle();
    if (error) throw new Error(error.message);
    return pickPostFields(post);
  });

export const getPostForPreview = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => z.object({ slug: z.string().min(1) }).parse(input))
  .handler(async ({ data }) => {
    const supabase = createPublicServerClient();

    const { data: post, error } = await supabase
      .from("posts")
      .select("*")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return pickPostFields(post);
  });

export const getHomeSectionPosts = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => 
    z.object({ 
      category: z.string().optional(),
      limit: z.number().default(10) 
    }).parse(input)
  )
  .handler(async ({ data }) => {
    try {
      const supabase = createPublicServerClient();

      let query = supabase
        .from("posts")
        .select("*")
        .eq("status", "published")
        .order("published_at", { ascending: false })
        .limit(data.limit);

      if (data.category && data.category !== "sorboshesh") {
        query = query.eq("category", data.category);
      }

      const { data: posts, error } = await query;
      if (error) throw new Error(error.message);
      return (posts || []).map(pickPostFields);
    } catch (error) {
      // An unavailable public news section must not abort the whole SSR page.
      console.error("Public news section unavailable", data.category ?? "sorboshesh", error);
      return [];
    }
  });

const CATEGORY_PAGE_SIZE = 20;
export const MAX_CATEGORY_PAGE = Math.floor(2_147_483_647 / CATEGORY_PAGE_SIZE);

export const getCategoryPostsPage = createServerFn({ method: "GET" })
  .validator(
    z.object({
      category: z.string().min(1),
      page: z.number().int().min(1).max(MAX_CATEGORY_PAGE),
      orderBy: z.enum(["published_at", "created_at"]).default("published_at"),
    }),
  )
  .handler(async ({ data: { category, page, orderBy } }) => {
    const client = createPublicServerClient();
    const offset = (page - 1) * CATEGORY_PAGE_SIZE;
    let query = client
      .from("posts")
      .select("id, title, slug, image_url, category, published_at, created_at")
      .eq("status", "published")
      .order(orderBy, { ascending: false, nullsFirst: false })
      .order("id", { ascending: false })
      .range(offset, offset + CATEGORY_PAGE_SIZE);

    if (category !== "sorboshesh") query = query.eq("category", category);

    const { data, error } = await query;
    if (error) throw error;

    return {
      posts: data.slice(0, CATEGORY_PAGE_SIZE),
      hasNextPage: data.length > CATEGORY_PAGE_SIZE,
    };
  });
