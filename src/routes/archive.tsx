import { createFileRoute, notFound } from "@tanstack/react-router";
import { canonicalLinks, pageSeoMeta } from "@/lib/seo";
import { getCategoryPostsPage, MAX_CATEGORY_PAGE } from "@/lib/public-posts.functions";
import { categoryName } from "@/lib/news-data";
import { buttonVariants } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Link } from "@tanstack/react-router";
import { Calendar, ChevronRight, Hash } from "lucide-react";

export const Route = createFileRoute("/archive")({
  staticData: { sitemap: true },
  component: ArchivePage,
  validateSearch: (search: Record<string, unknown>): { page?: number } => {
    const page = Number(search["page"]);
    return Number.isSafeInteger(page) && page > 1 ? { page } : {};
  },
  loaderDeps: ({ search }) => ({ page: search.page ?? 1 }),
  loader: async ({ deps: { page } }) => {
    if (page > MAX_CATEGORY_PAGE) throw notFound();
    const result = await getCategoryPostsPage({
      data: { category: "sorboshesh", page, orderBy: "created_at" },
    });
    if (page > 1 && result.posts.length === 0) throw notFound();
    return { ...result, page };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { page } = loaderData;
    const path = page > 1 ? `/archive?page=${page}` : "/archive";
    const title =
      page > 1
        ? `আর্কাইভ — পৃষ্ঠা ${page.toLocaleString("bn-BD")} — প্রভাতবাংলা`
        : "আর্কাইভ — প্রভাতবাংলা";
    return {
      meta: [
        ...pageSeoMeta(path),
        { property: "og:title", content: title },
        { property: "og:description", content: "প্রভাতবাংলার পুরনো সংবাদ ও প্রতিবেদন খুঁজুন।" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { title },
        {
          name: "description",
          content: "প্রভাতবাংলা সংবাদ আর্কাইভ - সব পুরনো সংবাদ এখন এক জায়গায়।",
        },
      ],
      links: canonicalLinks(path),
    };
  },
});

function ArchivePage() {
  const { posts, page, hasNextPage } = Route.useLoaderData();

  const toBanglaDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("bn-BD", {
      timeZone: "Asia/Dhaka",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />

      <main className="mx-auto max-w-[1240px] px-4 py-10">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-900 px-6 py-8 text-white">
            <h1 className="text-3xl font-bold font-display flex items-center gap-3">
              <Calendar className="size-8 text-primary" />
              সংবাদ আর্কাইভ
            </h1>
            <p className="mt-2 text-slate-400 max-w-2xl">
              প্রভাতবাংলায় প্রকাশিত সব সংবাদ এবং বিশেষ প্রতিবেদনগুলো এখান থেকে দেখে নিতে পারবেন।
            </p>
          </div>

          <div className="p-6">
            {posts.length > 0 ? (
              <div className="grid gap-px bg-slate-100 border border-slate-100">
                {posts.map((post) => (
                  <Link
                    key={post.id}
                    to="/post/$slug"
                    params={{ slug: post.slug || post.id }}
                    className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 bg-white p-5 hover:bg-slate-50 transition-colors group"
                  >
                    <div className="flex items-center gap-2 shrink-0 sm:w-48">
                      <Calendar className="size-3.5 text-muted-foreground" />
                      <span className="text-sm font-medium text-slate-500">
                        {toBanglaDate(post.created_at)}
                      </span>
                    </div>

                    <div className="flex-1 flex items-start gap-3">
                      <ChevronRight className="size-5 mt-0.5 text-slate-300 group-hover:text-primary shrink-0 transition-colors" />
                      <h2 className="text-lg font-bold text-slate-800 group-hover:text-primary transition-colors leading-snug">
                        {post.title}
                      </h2>
                    </div>

                    {post.category && (
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[12px] font-bold shrink-0 sm:ml-auto">
                        <Hash className="size-3" />
                        {categoryName(post.category)}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white">
                <div className="bg-slate-50 size-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="size-10 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-1">কোনো সংবাদ পাওয়া যায়নি</h3>
                <p className="text-slate-500">
                  বর্তমানে আর্কাইভে কোনো সংবাদ নেই। অনুগ্রহ করে পরে চেষ্টা করুন।
                </p>
              </div>
            )}
            {(page > 1 || hasNextPage) && (
              <nav
                aria-label="আর্কাইভের পৃষ্ঠা"
                className="mt-8 flex flex-wrap items-center justify-center gap-3"
              >
                {page > 1 && (
                  <Link
                    to="/archive"
                    search={page > 2 ? { page: page - 1 } : {}}
                    className={buttonVariants({ variant: "outline" })}
                  >
                    আগের পৃষ্ঠা
                  </Link>
                )}
                <span aria-current="page">পৃষ্ঠা {page.toLocaleString("bn-BD")}</span>
                {hasNextPage && (
                  <Link to="/archive" search={{ page: page + 1 }} className={buttonVariants()}>
                    আরও পুরোনো খবর
                  </Link>
                )}
              </nav>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
