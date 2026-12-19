import { createFileRoute, Link } from "@tanstack/react-router";
import { canonicalLinks, pageSeoMeta } from "@/lib/seo";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Newspaper,
  Printer,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { z } from "zod";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  EpaperSheet,
  bnDate,
  bnNum,
  buildEpaperPages,
  snippet,
  type EpaperPageData,
  type EpaperPost,
} from "@/components/epaper-sheet";
import { editionDateSchema, editionLabel, LIVE_EPAPER_ID, loadEpaper } from "@/lib/epaper-data";

export const Route = createFileRoute("/epaper")({
  staticData: { sitemap: true },
  validateSearch: z.object({
    id: z.string().optional(),
    date: editionDateSchema.optional().catch(undefined),
  }),
  loaderDeps: ({ search }) => ({ id: search.id, date: search.date }),
  loader: ({ deps }) => loadEpaper(deps.id, deps.date),
  head: ({ loaderData }) => ({
    meta: [
      ...pageSeoMeta("/epaper"),
      ...(!loaderData?.edition ? [{ name: "robots", content: "noindex" }] : []),
      { title: "ই-পেপার — প্রভাতবাংলা" },
      {
        name: "description",
        content: "প্রভাতবাংলার সর্বশেষ প্রকাশিত খবর ই-পেপারে পড়ুন ও PDF নামান।",
      },
      { property: "og:title", content: "ই-পেপার — প্রভাতবাংলা" },
      { property: "og:description", content: "প্রভাতবাংলার সর্বশেষ প্রকাশিত খবরের ই-পেপার।" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: canonicalLinks("/epaper"),
  }),
  component: EPaperPage,
});

function EPaperPage() {
  const { editions, edition, posts } = Route.useLoaderData();
  const { id, date } = Route.useSearch();
  const navigate = Route.useNavigate();
  const daily = !!date || edition?.id === LIVE_EPAPER_ID;
  const pages = buildEpaperPages(posts, daily);
  const label = edition ? editionLabel(edition, bnDate) : "";

  return (
    <div className="flex min-h-screen flex-col bg-[#f3f1eb] text-slate-900 print:bg-white">
      <div className="print:hidden">
        <SiteHeader />
      </div>
      <main className="mx-auto w-full max-w-[1360px] flex-1 px-3 py-5 sm:px-6 sm:py-8 print:max-w-none print:p-0">
        <header className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-emerald-900/20 pb-4 print:hidden">
          <div>
            <h1 className="flex items-center gap-2 font-display text-3xl font-extrabold text-emerald-950">
              <Newspaper aria-hidden="true" className="size-7 text-emerald-700" /> প্রভাতবাংলা
              ই-পেপার
            </h1>
            {label && <p className="mt-1 text-sm font-medium text-slate-600">{label}</p>}
          </div>
          <div className="flex flex-wrap items-end gap-2">
            {(date || id) && (
              <Link
                to="/epaper"
                search={{}}
                className="rounded-md px-3 py-2 text-sm font-bold text-emerald-800 hover:underline"
              >
                সর্বশেষ সংখ্যা
              </Link>
            )}
            {editions.length > 0 && (
              <select
                value={id ?? ""}
                onChange={(e) =>
                  void navigate({
                    search: e.currentTarget.value ? { id: e.currentTarget.value } : {},
                  })
                }
                className="h-10 rounded-md border border-slate-300 bg-white px-2 text-sm"
                aria-label="সংরক্ষিত সংখ্যা"
              >
                <option value="">সংরক্ষিত সংখ্যা</option>
                {editions.map((e) => (
                  <option key={e.id} value={e.id}>
                    {editionLabel(e, bnDate)}
                  </option>
                ))}
              </select>
            )}
            <form
              key={date ?? edition?.id}
              className="flex items-end gap-1"
              onSubmit={(e) => {
                e.preventDefault();
                const chosen = editionDateSchema.safeParse(
                  new FormData(e.currentTarget).get("date"),
                );
                if (chosen.success) void navigate({ search: { date: chosen.data } });
              }}
            >
              <label className="grid gap-1 text-xs font-semibold text-slate-600">
                তারিখ ধরে পড়ুন
                <input
                  name="date"
                  type="date"
                  required
                  defaultValue={date ?? edition?.edition_date}
                  className="h-10 rounded-md border border-slate-300 bg-white px-2 text-sm text-slate-900"
                />
              </label>
              <button
                type="submit"
                className="grid size-10 place-items-center rounded-md bg-emerald-800 text-white hover:bg-emerald-900"
                aria-label="নির্বাচিত তারিখের সংখ্যা খুলুন"
              >
                <CalendarDays aria-hidden="true" className="size-4" />
              </button>
            </form>
          </div>
        </header>

        {pages.length ? (
          <EpaperReader key={edition?.id} pages={pages} label={label} daily={daily} />
        ) : (
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-16 text-center text-slate-600">
            {date
              ? `${bnDate(date)} তারিখে কোনো প্রকাশিত খবর পাওয়া যায়নি।`
              : "এখনো কোনো ই-পেপার প্রকাশিত হয়নি।"}
          </div>
        )}
      </main>
      <div className="print:hidden">
        <SiteFooter />
      </div>
    </div>
  );
}

const readerControl =
  "inline-flex h-10 min-w-10 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-2 text-sm font-semibold text-slate-800 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-emerald-700 disabled:opacity-40 aria-pressed:border-emerald-700 aria-pressed:bg-emerald-50 aria-pressed:text-emerald-900";

function EpaperReader({
  pages,
  label,
  daily,
}: {
  pages: EpaperPageData[];
  label: string;
  daily: boolean;
}) {
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(100);
  const [fitHeight, setFitHeight] = useState(430);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      if (!stage.clientHeight) return;
      const top = stage.getBoundingClientRect().top + window.scrollY;
      setFitHeight(Math.max(190, Math.floor(window.innerHeight - top - 12)));
    };
    fit();
    window.addEventListener("resize", fit);
    const observer = new ResizeObserver(fit);
    observer.observe(stage.closest("main") ?? stage);
    return () => {
      window.removeEventListener("resize", fit);
      observer.disconnect();
    };
  }, []);
  const [view, setView] = useState<"split" | "full" | "text">("split");
  const [storyId, setStoryId] = useState<string>();
  const active = Math.min(page, pages.length);
  const pageStories = pages[active - 1]?.posts ?? [];
  const story = pageStories.find((post) => post.id === storyId) ?? pageStories[0];
  const openStory = (post: EpaperPost) => {
    setStoryId(post.id);
    setView("split");
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() =>
        document.getElementById("epaper-selected-story")?.scrollIntoView({ block: "start" }),
      );
    }
  };
  const turn = (direction: number) =>
    setPage(Math.max(1, Math.min(pages.length, active + direction)));

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[9rem_minmax(0,1fr)] print:block">
      <nav
        aria-label="ই-পেপারের পাতা"
        className="min-w-0 rounded-lg border border-[#dbd9cf] bg-white p-3 print:hidden"
      >
        <h2 className="mb-2 font-display text-sm font-bold text-emerald-950">সকল পাতা</h2>
        <div className="flex gap-2 overflow-x-auto pb-1 lg:grid lg:max-h-[70vh] lg:overflow-y-auto">
          {pages.map((item) => (
            <button
              key={item.no}
              type="button"
              aria-label={`পৃষ্ঠা ${bnNum(item.no)} · ${item.label}`}
              aria-current={item.no === active ? "page" : undefined}
              onClick={() => setPage(item.no)}
              className="flex w-36 shrink-0 items-center gap-2 rounded-md border border-slate-200 p-2 text-left hover:border-emerald-700 aria-[current=page]:border-emerald-700 aria-[current=page]:bg-emerald-50 lg:w-full"
            >
              <span
                aria-hidden="true"
                className="flex aspect-[3/4] w-10 shrink-0 flex-col gap-1 overflow-hidden border border-slate-200 bg-white p-1"
              >
                <span className="border-b border-emerald-800 pb-0.5 font-display text-[7px] font-bold leading-none">
                  প্রভাতবাংলা
                </span>
                {item.posts[0]?.image_url && (
                  <img
                    src={item.posts[0].image_url}
                    alt=""
                    loading="lazy"
                    className="h-4 w-full object-cover"
                  />
                )}
                <span className="line-clamp-2 text-[6px] leading-none">{item.posts[0]?.title}</span>
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold text-emerald-900">
                  পৃষ্ঠা {bnNum(item.no)}
                </span>
                <span className="line-clamp-2 text-xs leading-snug">{item.label}</span>
              </span>
            </button>
          ))}
        </div>
      </nav>
      <section
        aria-label="ই-পেপার রিডার"
        className="min-w-0 overflow-hidden rounded-lg border border-[#dbd9cf] bg-[#e6e4d9] print:overflow-visible print:border-0 print:bg-white"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-900/15 bg-white p-2 sm:px-4 print:hidden">
          <div className="flex items-center gap-1">
            <div className="flex flex-wrap gap-1" aria-label="পড়ার ধরন">
              <button
                type="button"
                className={readerControl}
                aria-pressed={view === "split"}
                onClick={() => setView("split")}
              >
                পাতা ও খবর
              </button>
              <button
                type="button"
                className={readerControl}
                aria-pressed={view === "text"}
                onClick={() => setView("text")}
              >
                টেক্সট ভিউ
              </button>
              <button
                type="button"
                className={readerControl}
                aria-pressed={view === "full"}
                onClick={() => setView("full")}
              >
                পূর্ণ পাতা
              </button>
            </div>
            <button
              type="button"
              className={readerControl}
              disabled={active === 1}
              onClick={() => turn(-1)}
              aria-label="আগের পাতা"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <span
              aria-live="polite"
              className="min-w-16 px-2 text-center text-sm font-bold tabular-nums"
            >
              {bnNum(active)} / {bnNum(pages.length)}
            </span>
            <button
              type="button"
              className={readerControl}
              disabled={active === pages.length}
              onClick={() => turn(1)}
              aria-label="পরের পাতা"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              className={readerControl}
              disabled={zoom === 100}
              onClick={() => setZoom(zoom - 25)}
              aria-label="ছোট করুন"
            >
              <ZoomOut aria-hidden="true" className="size-4" />
            </button>
            <span aria-live="polite" className="min-w-12 text-center text-sm tabular-nums">
              {bnNum(zoom)}%
            </span>
            <button
              type="button"
              className={readerControl}
              disabled={zoom === 300}
              onClick={() => setZoom(zoom + 25)}
              aria-label="বড় করুন"
            >
              <ZoomIn aria-hidden="true" className="size-4" />
            </button>
            <button
              type="button"
              className={readerControl}
              onClick={() => window.print()}
              aria-label="PDF / প্রিন্ট"
            >
              <Printer aria-hidden="true" className="size-4" />
              <span className="hidden sm:inline">PDF / প্রিন্ট</span>
            </button>
          </div>
        </div>
        {view === "text" && (
          <div className="space-y-5 bg-white p-5 sm:p-8 print:hidden">
            {pageStories.map((post) => (
              <article key={post.id} className="border-b border-slate-200 pb-4 last:border-0">
                <h2 className="font-display text-xl font-bold">{post.title}</h2>
                <p className="mt-2 max-w-prose leading-relaxed">{snippet(post, 900)}</p>
                {post.slug && (
                  <Link
                    to="/post/$slug"
                    params={{ slug: post.slug }}
                    className="mt-2 inline-block font-semibold text-emerald-800 hover:underline"
                  >
                    পুরো খবর পড়ুন
                  </Link>
                )}
              </article>
            ))}
          </div>
        )}
        <div
          style={{ "--paper-fit-height": `${fitHeight}px` } as CSSProperties}
          className={`${view === "split" ? "lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" : ""} print:block`}
        >
          <div
            ref={stageRef}
            className={`${view === "text" ? "hidden print:block" : ""} h-[var(--paper-fit-height)] min-w-0 overflow-auto p-2 [container-type:inline-size] print:h-auto print:overflow-visible print:p-0 print:[container-type:normal]`}
          >
            {pages.map((item) => (
              <div
                key={item.no}
                style={{ "--paper-zoom": zoom / 100 } as CSSProperties}
                className={`${item.no === active ? "block" : "hidden"} mx-auto w-[min(100cqw,900px,calc((var(--paper-fit-height)-18px)*2/3))] [zoom:var(--paper-zoom)] print:block print:w-[min(100%,180mm)] print:break-after-page print:[zoom:1] print:last:break-after-auto`}
              >
                <EpaperSheet
                  page={item}
                  date={label}
                  total={pages.length}
                  daily={daily}
                  onSelect={openStory}
                  {...(view === "split" && story ? { selectedId: story.id } : {})}
                />
              </div>
            ))}
          </div>
          {view === "split" && story && (
            <aside
              id="epaper-selected-story"
              aria-label="নির্বাচিত খবর"
              className="min-w-0 scroll-mt-24 lg:max-h-[var(--paper-fit-height)] lg:overflow-y-auto border-t border-[#dbd9cf] bg-white p-4 sm:p-6 lg:border-t-0 lg:border-l print:hidden"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-emerald-800 pb-2">
                <span className="font-display font-bold text-emerald-900">নির্বাচিত খবর</span>
                <span className="text-xs text-slate-600">{label}</span>
              </div>
              <article key={story.id}>
                <h2 className="font-display text-2xl font-extrabold leading-snug text-emerald-950 xl:text-3xl">
                  {story.title}
                </h2>
                {story.author_name && (
                  <p className="mt-2 text-sm font-bold text-slate-600">{story.author_name}</p>
                )}
                {story.image_url && (
                  <img
                    src={story.image_url}
                    alt={story.title}
                    className="mt-4 aspect-video w-full object-cover"
                  />
                )}
                <p className="mt-4 max-w-prose leading-relaxed text-slate-800">
                  {snippet(story, 1300)}
                </p>
                {story.slug && (
                  <Link
                    to="/post/$slug"
                    params={{ slug: story.slug }}
                    className="mt-5 inline-block rounded-md bg-emerald-800 px-3 py-2 text-sm font-bold text-white hover:bg-emerald-900"
                  >
                    পুরো খবর পড়ুন
                  </Link>
                )}
              </article>
            </aside>
          )}
        </div>
      </section>
    </div>
  );
}
