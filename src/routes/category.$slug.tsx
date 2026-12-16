import { createFileRoute, notFound } from "@tanstack/react-router";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionHeading } from "@/components/news-cards";
import { LatestPosts } from "@/components/latest-posts";
import { canonicalLinks, pageSeoMeta } from "@/lib/seo";
import { categories, categoryName } from "@/lib/news-data";

export const Route = createFileRoute("/category/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const exists = categories.some((c) => c.slug === params.slug);
    if (!exists) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const name = categoryName(params.slug);
    return {
      meta: [
        ...pageSeoMeta(`/category/${params.slug}`),
        { title: `${name} — প্রভাতবাংলা` },
        { name: "description", content: `${name} বিভাগের সর্বশেষ বাংলা সংবাদ ও প্রতিবেদন।` },
        { property: "og:title", content: `${name} — প্রভাতবাংলা` },
        { property: "og:description", content: `${name} বিভাগের সর্বশেষ খবর।` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
      links: canonicalLinks(`/category/${params.slug}`),
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { slug } = Route.useParams();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-[1200px] px-4 py-6">
        <SectionHeading title={categoryName(slug)} as="h1" />
        <LatestPosts category={slug} />
      </main>
      <SiteFooter />
    </div>
  );
}
