import { Link } from "@tanstack/react-router";
import { NewsImage } from "@/components/news-cards";
import { BarHeading } from "@/components/home-widgets";
import { banglaDateTime, type Post } from "@/lib/posts";
import { summarize } from "@/lib/post-utils";
import type { getCategoryPostsPage } from "@/lib/public-posts.functions";

export const HOME_STORY_COUNT = 7;

type CategoryPosts = Awaited<ReturnType<typeof getCategoryPostsPage>>["posts"];

export function LatestPosts({ posts }: { posts: CategoryPosts }) {
  if (!posts.length) {
    return <p className="text-muted-foreground">এই বিভাগে এখনো কোনো খবর প্রকাশিত হয়নি।</p>;
  }

  return (
    <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
      {posts.map((p) => (
        <article key={p.id} className="group">
          {p.image_url && (
            <Link
              to="/post/$slug"
              params={{ slug: p.slug ?? "" }}
              className="block overflow-hidden rounded-sm"
            >
              <NewsImage
                src={p.image_url}
                alt={p.title}
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                width="400"
                height="250"
              />
            </Link>
          )}
          <div className="mt-3">
            <Link to="/post/$slug" params={{ slug: p.slug ?? "" }}>
              <h2 className="line-clamp-2 font-display text-[17px] font-bold leading-tight group-hover:text-primary">
                {p.title}
              </h2>
            </Link>
            <p className="mt-1 text-xs text-muted-foreground">
              {banglaDateTime(p.published_at ?? p.created_at)}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function HomeTopStories({ posts }: { posts: Post[] }) {
  const [lead, ...latest] = posts;

  if (!lead) return null;

  return (
    <section className="grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-stretch lg:gap-6">
      <Link
        to="/post/$slug"
        params={{ slug: lead.slug ?? "" }}
        className="group block overflow-hidden rounded-md border border-border bg-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
      >
        <div className="px-4 pt-3 pb-2 sm:px-5 sm:pt-4 sm:pb-3">
          <span className="text-sm font-bold text-primary">প্রধান সংবাদ</span>
          <h2 className="mt-1 font-display text-[22px] leading-[1.3] font-bold text-slate-900 group-hover:text-primary sm:text-[28px] lg:text-[32px]">
            {lead.title}
          </h2>
          <time
            dateTime={lead.published_at ?? lead.created_at}
            className="mt-1.5 block text-xs text-slate-600 sm:text-sm"
          >
            {banglaDateTime(lead.published_at ?? lead.created_at)}
          </time>
        </div>
        {lead.image_url && (
          <NewsImage
            src={lead.image_url}
            alt=""
            className="aspect-[16/9] w-full object-cover"
            loading="eager"
            width={800}
            height={450}
          />
        )}
        <div className="px-4 py-2 sm:px-5 sm:py-3">
          <p className="line-clamp-2 text-sm leading-relaxed text-slate-700 sm:text-base">
            {summarize(lead.excerpt, lead.content, 150)}
          </p>
        </div>
      </Link>

      {latest.length > 0 && (
        <section className="flex flex-col rounded-md border border-border bg-card p-3 sm:p-4">
          <BarHeading title="সর্বশেষ সংবাদ" slug="sorboshesh" className="mb-1" />
          <ul className="flex flex-1 flex-col justify-between divide-y divide-border">
            {latest.map((post) => (
              <li key={post.id}>
                <Link
                  to="/post/$slug"
                  params={{ slug: post.slug ?? "" }}
                  className="group flex items-center gap-3 py-2"
                >
                  {post.image_url && (
                    <NewsImage
                      src={post.image_url}
                      alt=""
                      className="size-12 shrink-0 rounded object-cover sm:size-14"
                      width={56}
                      height={56}
                    />
                  )}
                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] leading-snug font-bold text-slate-900 group-hover:text-primary sm:text-base">
                      {post.title}
                    </h3>
                    <time
                      dateTime={post.published_at ?? post.created_at}
                      className="mt-0.5 block text-xs text-slate-600"
                    >
                      {banglaDateTime(post.published_at ?? post.created_at)}
                    </time>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}
