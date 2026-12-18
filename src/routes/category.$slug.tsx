import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionHeading } from "@/components/news-cards";
import { LatestPosts } from "@/components/latest-posts";
import { canonicalLinks, pageSeoMeta } from "@/lib/seo";
import { categories, categoryName } from "@/lib/news-data";
import { getCategoryPostsPage, MAX_CATEGORY_PAGE } from "@/lib/public-posts.functions";
import { buttonVariants } from "@/components/ui/button";

export const Route = createFileRoute("/category/$slug")({
  staticData: { sitemap: true },
  validateSearch: (search: Record<string, unknown>): { page?: number } => {
    const page = Number(search["page"]);
    return Number.isSafeInteger(page) && page > 1 ? { page } : {};
  },
  loaderDeps: ({ search }) => ({ page: search.page ?? 1 }),
  loader: async ({ params, deps: { page } }) => {
    const exists = categories.some((c) => c.slug === params.slug);
    if (!exists) throw notFound();
    if (page > MAX_CATEGORY_PAGE) throw notFound();
    const result = await getCategoryPostsPage({ data: { category: params.slug, page } });
    if (page > 1 && result.posts.length === 0) throw notFound();
    return { ...result, page };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) return {};
    const name = categoryName(params.slug);
    const { page } = loaderData;
    const pageNumber = page.toLocaleString("bn-BD");
    const path = `/category/${params.slug}${page > 1 ? `?page=${page}` : ""}`;
    const title = `${name}${page > 1 ? ` — পৃষ্ঠা ${pageNumber}` : ""} — প্রভাতবাংলা`;
    const description =
      page > 1
        ? `${name} বিভাগের প্রকাশিত সংবাদ ও প্রতিবেদনের পৃষ্ঠা ${pageNumber}।`
        : `${name} বিভাগের সর্বশেষ বাংলা সংবাদ ও প্রতিবেদন।`;
    return {
      meta: [
        ...pageSeoMeta(path),
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
      links: canonicalLinks(path),
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();
  const { posts, page, hasNextPage } = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-6">
        <SectionHeading title={categoryName(slug)} as="h1" />
        <LatestPosts posts={posts} />
        {(page > 1 || hasNextPage) && (
          <nav
            aria-label="খবরের পৃষ্ঠা"
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            {page > 1 && (
              <Link
                to="/category/$slug"
                params={{ slug }}
                search={page > 2 ? { page: page - 1 } : {}}
                className={buttonVariants({ variant: "outline" })}
              >
                আগের পৃষ্ঠা
              </Link>
            )}
            <span aria-current="page">পৃষ্ঠা {page.toLocaleString("bn-BD")}</span>
            {hasNextPage && (
              <Link
                to="/category/$slug"
                params={{ slug }}
                search={{ page: page + 1 }}
                className={buttonVariants()}
              >
                আরও পুরোনো খবর
              </Link>
            )}
          </nav>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
