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
  lead: { headline: "text-[5.1cqw] text-red-900", length: 2200 },
  feature: { headline: "text-[3.05cqw]", length: 1400 },
  brief: { headline: "text-[2.5cqw]", length: 1200 },
  photo: { headline: "text-[3.1cqw] text-emerald-950", length: 850 },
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
  const photo = kind === "photo" && post.image_url;
  const showImage = post.image_url && kind !== "brief" && !photo;
  return (
    <article
      className={`h-full min-h-0 min-w-0 break-inside-avoid overflow-hidden ${photo ? "grid grid-cols-[minmax(0,7fr)_minmax(0,3fr)] gap-[1.5cqw]" : ""} ${selected ? "outline-1 outline-offset-1 outline-emerald-600 print:outline-none" : ""}`}
    >
      {photo && (
        <img
          src={photo}
          alt={post.title}
          loading="lazy"
          className="h-full min-h-0 w-full object-cover"
        />
      )}
      <div className="flex h-full min-h-0 min-w-0 flex-col">
        <p className="mb-[0.5cqw] shrink-0 truncate font-bold text-red-900 [font-size:1.45cqw]">
          {section}
        </p>
        <h3
          className={`mb-[0.85cqw] line-clamp-4 shrink-0 break-words font-display font-extrabold leading-[1.15] ${headline}`}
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
        {showImage && (
          <img
            src={post.image_url ?? ""}
            alt={post.title}
            loading="lazy"
            className={`mb-[1cqw] w-full shrink-0 object-cover ${kind === "lead" ? "h-[24cqw]" : "h-[13cqw]"}`}
          />
        )}
        {post.author_name && (
          <p className="mb-[0.6cqw] shrink-0 truncate border-b border-slate-200 pb-[0.4cqw] font-bold [font-size:1.35cqw]">
            {post.author_name}
          </p>
        )}
        <p
          className={`min-h-0 overflow-hidden break-words text-justify leading-[1.38] text-slate-800 [font-size:1.46cqw] ${kind === "lead" ? "columns-2 gap-[1.6cqw] [column-rule:1px_solid_#d9d6ce]" : ""}`}
        >
          {snippet(post, length)}
        </p>
      </div>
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
  const photoStory = [...lower].reverse().find((post) => post.image_url) ?? lower.at(-1);
  const middle = lower.filter((post) => post !== photoStory);
  const story = (post: EpaperPost, kind: keyof typeof storyStyle) => (
    <Story post={post} kind={kind} onSelect={onSelect} selected={post.id === selectedId} />
  );
  return (
    <div className="epaper-sheet mx-auto flex aspect-[2/3] w-full max-w-[900px] flex-col overflow-hidden bg-white p-[3%] text-slate-950 shadow-lg [container-type:inline-size] print:shadow-none">
      {isFront ? (
        <header className="mb-[1.6cqw] shrink-0 border-t-2 border-emerald-950">
          <div className="flex items-center justify-between border-b border-emerald-950/30 py-[0.7cqw] font-bold text-emerald-950 [font-size:1.65cqw]">
            <span>{daily ? "দৈনিক ই-পেপার" : "সাপ্তাহিক ই-পেপার"}</span>
            <time>{date}</time>
            <span>{bnNum(total)} পৃষ্ঠা</span>
          </div>
          <div className="grid grid-cols-[1fr_4fr_1fr] items-center gap-[1cqw] bg-[#f5f2e7] px-[1.2cqw] py-[0.6cqw]">
            <div className="border-l-2 border-red-800 pl-[0.8cqw] font-bold leading-tight text-emerald-950 [font-size:1.8cqw]">
              বাংলা সংবাদপত্র
            </div>
            <img
              src={logoAsset.url}
              alt="প্রভাতবাংলা"
              className="mx-auto h-[17cqw] w-full object-contain"
            />
            <div className="text-right font-bold text-emerald-950 [font-size:1.5cqw]">
              provatbangla.com
            </div>
          </div>
          {second && (
            <div className="flex divide-x divide-white/35 bg-emerald-950 text-white [font-size:1.65cqw]">
              {[second, third]
                .filter((post) => post !== undefined)
                .map((post) => (
                  <span
                    key={post.id}
                    className="flex min-w-0 flex-1 items-center gap-[0.8cqw] px-[1cqw] py-[0.55cqw]"
                  >
                    <span aria-hidden="true" className="shrink-0 text-amber-300">
                      ◆
                    </span>
                    <span className="truncate">{post.title}</span>
                  </span>
                ))}
            </div>
          )}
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

      {isFront && lead && (
        <div className="flex min-h-0 flex-1 flex-col gap-[1.5cqw]">
          <div className="grid min-h-0 flex-[1.65] grid-cols-12 gap-[1.5cqw]">
            <div
              className={`min-h-0 ${third ? "col-span-6" : second ? "col-span-8" : "col-span-12"}`}
            >
              {story(lead, "lead")}
            </div>
            {second && (
              <div
                className={`min-h-0 border-t-[0.3cqw] border-red-900 bg-[#f4efe1] p-[1cqw] ${third ? "col-span-3" : "col-span-4"}`}
              >
                {story(second, "feature")}
              </div>
            )}
            {third && (
              <div className="col-span-3 min-h-0 border-l border-[#d9d6ce] pl-[1.1cqw]">
                {story(third, "brief")}
              </div>
            )}
          </div>
          {middle.length > 0 && (
            <div className="grid min-h-0 flex-1 grid-flow-col auto-cols-fr divide-x divide-[#d9d6ce] border-t border-emerald-950 pt-[1cqw]">
              {middle.map((post, index) => (
                <div key={post.id} className="min-h-0 min-w-0 px-[1cqw] first:pl-0 last:pr-0">
                  {story(post, index === 0 ? "feature" : "brief")}
                </div>
              ))}
            </div>
          )}
          {photoStory && (
            <div className="min-h-0 flex-[0.9] border-t border-emerald-950 bg-[#f7f5ed] p-[1cqw]">
              {story(photoStory, "photo")}
            </div>
          )}
        </div>
      )}
      {!isFront && (
        <div className="grid min-h-0 flex-1 grid-cols-6 auto-rows-fr gap-[1.4cqw]">
          {page.posts.map((post, index) => (
            <div
              key={post.id}
              className={`min-h-0 min-w-0 border-t border-slate-300 pt-[0.8cqw] ${index === 0 ? (page.posts.length === 1 ? "col-span-6" : "col-span-4") : index === 1 ? "col-span-2" : "col-span-3"}`}
            >
              {story(post, index === 0 ? "lead" : index % 2 === 0 ? "feature" : "brief")}
            </div>
          ))}
        </div>
      )}
      <footer className="mt-[1.6cqw] flex shrink-0 justify-between border-t-2 border-emerald-950 pt-[0.7cqw] text-slate-600 [font-size:1.45cqw]">
        <span>প্রভাতবাংলা</span>
        <span>
          পৃষ্ঠা {bnNum(page.no)} / {bnNum(total)}
        </span>
      </footer>
    </div>
  );
}
