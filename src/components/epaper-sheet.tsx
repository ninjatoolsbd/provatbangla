import logoAsset from "@/lib/logo";
import { categoryName } from "@/lib/news-data";
import { Link } from "@tanstack/react-router";

export type EpaperPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image_url: string | null;
  slug: string | null;
  view_count: number;
  published_at: string | null;
  created_at: string;
  author_name?: string | null;
};

export const EPAPER_CATEGORIES: Record<string, string> = {
  jatiyo: "জাতীয়",
  rajniti: "রাজনীতি",
  sarabangla: "সারাবাংলা",
  antorjatik: "আন্তর্জাতিক",
  khela: "খেলা",
  binodon: "বিনোদন",
  arthonity: "অর্থনীতি",
  prajukti: "প্রযুক্তি",
  shikkha: "শিক্ষা",
  sasthyo: "স্বাস্থ্য",
  oporadh: "অপরাধ",
  motamot: "মতামত",
};

export const bnNum = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)] ?? d);

export const bnDate = (d: string | Date) =>
  new Date(d).toLocaleDateString("bn-BD", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const snippet = (p: EpaperPost, len: number) => {
  const t = plain(p.content || p.excerpt || "");
  return t.length > len ? t.slice(0, len).trim() + "…" : t;
};

export type EpaperPageData = { no: number; label: string; posts: EpaperPost[] };

/** Splits selected posts into newspaper pages: front page, category pages, last page. */
export function buildEpaperPages(posts: EpaperPost[], newestFirst = false): EpaperPageData[] {
  if (!posts.length) return [];
  const sorted = newestFirst ? posts : [...posts].sort((a, b) => b.view_count - a.view_count);
  const front = sorted.slice(0, 7);
  const rest = sorted.slice(7);
  const pages: EpaperPageData[] = [{ no: 1, label: "প্রথম পাতা", posts: front }];
  const groups = new Map<string, EpaperPost[]>();
  for (const p of rest) {
    const name = categoryName(p.category);
    const k = EPAPER_CATEGORIES[p.category] ?? (name === p.category ? "অন্যান্য" : name);
    groups.set(k, [...(groups.get(k) ?? []), p]);
  }
  let leftovers: EpaperPost[] = [];
  for (const [label, list] of groups) {
    if (list.length < 3) {
      leftovers = leftovers.concat(list);
      continue;
    }
    for (let i = 0; i < list.length; i += 6) {
      pages.push({ no: pages.length + 1, label, posts: list.slice(i, i + 6) });
    }
  }
  for (let i = 0; i < leftovers.length; i += 6) {
    pages.push({ no: pages.length + 1, label: "বিবিধ", posts: leftovers.slice(i, i + 6) });
  }
  const last = pages[pages.length - 1];
  if (pages.length > 1 && last) last.label = `শেষ পাতা · ${last.label}`;
  return pages;
}

const storyStyle = {
  lead: { headline: "text-[clamp(11px,5.3cqw,52px)] text-emerald-950", length: 1050 },
  feature: { headline: "text-[clamp(8px,3.1cqw,31px)] text-slate-950", length: 620 },
  brief: { headline: "text-[clamp(7px,2.6cqw,26px)] text-slate-950", length: 440 },
};

function Story({
  post,
  kind,
  onSelect,
  selected,
}: {
  post: EpaperPost;
  kind: keyof typeof storyStyle;
  onSelect?: ((post: EpaperPost) => void) | undefined;
  selected?: boolean | undefined;
}) {
  const { headline, length } = storyStyle[kind];
  const section = EPAPER_CATEGORIES[post.category] ?? categoryName(post.category);
  return (
    <article
      className={`flex h-full min-h-0 min-w-0 flex-col break-inside-avoid ${selected ? "outline-1 outline-offset-2 outline-emerald-600 print:outline-none" : ""}`}
    >
      <p className="mb-[0.6cqw] shrink-0 truncate font-bold text-red-800 [font-size:clamp(7px,1.4cqw,13px)]">
        {section}
      </p>
      <h3
        className={`mb-[1cqw] line-clamp-4 shrink-0 break-words font-display font-extrabold leading-[1.15] ${headline}`}
      >
        {onSelect ? (
          <button
            type="button"
            onClick={() => onSelect(post)}
            aria-pressed={selected ?? false}
            className="line-clamp-4 w-full cursor-pointer text-left hover:underline focus-visible:outline-2 focus-visible:outline-emerald-700"
          >
            {post.title}
          </button>
        ) : post.slug ? (
          <Link to="/post/$slug" params={{ slug: post.slug }} className="hover:underline">
            {post.title}
          </Link>
        ) : (
          post.title
        )}
      </h3>
      {post.image_url && kind !== "brief" && (
        <img
          src={post.image_url}
          alt={post.title}
          loading="lazy"
          className={`mb-[1cqw] min-h-0 w-full shrink object-cover ${kind === "lead" ? "max-h-[33cqw]" : "max-h-[16cqw]"}`}
        />
      )}
      {post.author_name && (
        <p className="mb-[0.7cqw] shrink-0 truncate border-b border-slate-200 pb-[0.4cqw] font-bold [font-size:clamp(7px,1.4cqw,13px)]">
          {post.author_name}
        </p>
      )}
      <p
        className={`min-h-0 overflow-hidden break-words leading-[1.35] text-slate-800 [font-size:clamp(5px,1.5cqw,14px)] ${kind === "lead" ? "columns-2 gap-[1.6cqw] [column-rule:1px_solid_#e2e8f0]" : ""}`}
      >
        {snippet(post, length)}
      </p>
    </article>
  );
}

export function EpaperSheet({
  page,
  date,
  total,
  daily = false,
  onSelect,
  selectedId,
}: {
  page: EpaperPageData;
  date: string;
  total: number;
  daily?: boolean;
  onSelect?: (post: EpaperPost) => void;
  selectedId?: string;
}) {
  const [lead, second, third, ...lower] = page.posts;
  const isFront = page.no === 1;
  return (
    <div className="epaper-sheet mx-auto flex aspect-[2/3] w-full max-w-[900px] flex-col overflow-hidden bg-white p-[3%] text-slate-950 shadow-lg [container-type:inline-size] print:shadow-none">
      {isFront ? (
        <header className="mb-[2.2cqw] shrink-0 border-y-[3px] border-emerald-950 pt-[1.8cqw]">
          <div className="grid grid-cols-[1fr_3fr_1fr] items-end gap-[1.5cqw] pb-[1.5cqw]">
            <span className="font-bold text-emerald-900 [font-size:clamp(8px,1.6cqw,15px)]">
              {daily ? "দৈনিক ই-পেপার" : "সাপ্তাহিক ই-পেপার"}
            </span>
            <img
              src={logoAsset.url}
              alt="প্রভাতবাংলা"
              className="mx-auto h-[12cqw] w-full object-contain"
            />
            <span className="text-right font-bold text-emerald-900 [font-size:clamp(8px,1.6cqw,15px)]">
              পৃষ্ঠা {bnNum(total)}
            </span>
          </div>
          <div className="flex justify-between gap-2 border-t border-slate-300 py-[0.8cqw] font-semibold [font-size:clamp(8px,1.5cqw,14px)]">
            <time>{date}</time>
            <span>provatbangla.com</span>
          </div>
        </header>
      ) : (
        <header className="mb-[2cqw] flex shrink-0 items-center justify-between gap-2 border-y-2 border-emerald-900 py-[1cqw] font-bold [font-size:clamp(8px,1.7cqw,16px)]">
          <span>প্রভাতবাংলা</span>
          <span className="font-display text-emerald-900">{page.label}</span>
          <span>
            {date} · {bnNum(page.no)}
          </span>
        </header>
      )}

      <div
        className={`grid min-h-0 flex-1 ${lower.length ? "grid-rows-[minmax(0,1.2fr)_minmax(0,1fr)]" : ""}`}
      >
        {lead && (
          <div
            className={`grid min-h-0 gap-[2cqw] ${second ? "grid-cols-[minmax(0,3fr)_minmax(0,2fr)]" : ""}`}
          >
            <Story post={lead} kind="lead" onSelect={onSelect} selected={lead.id === selectedId} />
            {second && (
              <div
                className={`grid min-h-0 min-w-0 gap-[1.8cqw] border-l border-slate-300 pl-[2cqw] ${third ? "grid-rows-[minmax(0,3fr)_minmax(0,2fr)]" : ""}`}
              >
                <Story
                  post={second}
                  kind="feature"
                  onSelect={onSelect}
                  selected={second.id === selectedId}
                />
                {third && (
                  <div className="min-h-0 border-t border-slate-300 pt-[1.5cqw]">
                    <Story
                      post={third}
                      kind="brief"
                      onSelect={onSelect}
                      selected={third.id === selectedId}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {lower.length > 0 && (
          <div
            className={`mt-[2.2cqw] grid min-h-0 grid-cols-3 gap-[2cqw] border-t-2 border-emerald-950 pt-[1.6cqw] ${lower.length > 3 ? "grid-rows-[minmax(0,3fr)_minmax(0,2fr)]" : ""}`}
          >
            {lower.map((post, index) => (
              <div
                key={post.id}
                className={
                  index === 3
                    ? "col-span-3 min-h-0 border-t border-slate-300 pt-[1.6cqw]"
                    : "min-h-0 min-w-0"
                }
              >
                <Story
                  post={post}
                  kind={index === 0 || index === 3 ? "feature" : "brief"}
                  onSelect={onSelect}
                  selected={post.id === selectedId}
                />
              </div>
            ))}
          </div>
        )}
      </div>
      <footer className="mt-[2cqw] flex shrink-0 justify-between border-t border-slate-300 pt-[0.8cqw] text-slate-600 [font-size:clamp(7px,1.4cqw,13px)]">
        <span>প্রভাতবাংলা</span>
        <span>
          পৃষ্ঠা {bnNum(page.no)} / {bnNum(total)}
        </span>
      </footer>
    </div>
  );
}
