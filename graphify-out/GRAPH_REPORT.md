# Graph Report - provatbangla  (2026-12-20)

## Corpus Check
- 251 files · ~96,985 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .toml 3, .lock 1)

## Summary
- 1361 nodes · 3507 edges · 84 communities (56 shown, 28 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ab735e50`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Button
- cn
- devDependencies
- routeTree.gen.ts
- cms.ts
- dependencies
- sidebar.tsx
- auto-news.server.ts
- @tanstack/react-router
- users.tsx
- package.json
- rich-text-editor.tsx
- news-cards.tsx
- ai-providers.server.ts
- menubar.tsx
- routes/index.tsx
- admin/epaper.tsx
- compilerOptions
- @radix-ui/react-aspect-ratio
- home-widgets.tsx
- division-map.tsx
- FileRoutesByPath
- components.json
- sheet.tsx
- live-tv/index.tsx
- post.$slug.tsx
- class-variance-authority
- pagination.tsx
- news-data.ts
- import.tsx
- @ai-sdk/openai-compatible@^3.0.20
- SiteHeader
- __root.tsx
- Plan: Auto-Generate and Download News Photocard
- Plan - Integrate Rich Text Editor in Admin Panel
- form.tsx
- Component Refinements
- chart.tsx
- command.tsx
- sitemap[.]xml.ts
- clsx
- Proposed Changes
- Proposed Changes
- scripts
- input-otp
- Technical Details
- Plan: Fix News Detail Page Layout and Social Sharing
- @radix-ui/react-alert-dialog
- drawer.tsx
- write.tsx
- patch-worker-config.mjs
- @radix-ui/react-hover-card
- অটো নিউজে উৎস URL দেখানো
- @radix-ui/react-scroll-area
- react-day-picker
- Plan
- অথর (Author) রোলের কার্যাবলী ও সক্ষমতা
- ফটোকার্ড জেনারেটর পুনরুদ্ধার
- বর্তমান ভাঙা অংশ ঠিক করার পরিকল্পনা
- News bd
- react
- ai@^7.0.47
- পথনির্দেশক তারা
- server.ts
- ads.tsx
- SEO রিভিউ — provatbangla.com
- Routes
- recharts
- navigation-menu.tsx
- @radix-ui/react-collapsible
- @tailwindcss/vite@^4.2.1
- @tiptap/extension-font-family@^3.30.1
- pngjs@^7.0.0
- jpeg-js
- @radix-ui/react-slider
- roadmap.md
- live-tv-players.tsx
- @radix-ui/react-popover
- @radix-ui/react-toggle-group
- @radix-ui/react-tooltip
- tailwindcss@^4.2.1

## God Nodes (most connected - your core abstractions)
1. `cn()` - 249 edges
2. `react` - 80 edges
3. `@tanstack/react-router` - 60 edges
4. `lucide-react` - 57 edges
5. `FileRoutesByPath` - 44 edges
6. `SiteHeader()` - 33 edges
7. `SiteFooter()` - 31 edges
8. `canonicalLinks()` - 30 edges
9. `@tanstack/react-query` - 29 edges
10. `pageSeoMeta()` - 28 edges

## Surprising Connections (you probably didn't know these)
- `3. Ticker & Widgets (`src/components/breaking-ticker.tsx`, `src/components/bottom-widgets.tsx`)` --references--> `BottomWidgets()`  [INFERRED]
  .lovable/plan/responsive-design-overhaul-plan-2026-08-17.md → src/components/bottom-widgets.tsx
- `3. Home Page & Section Layouts` --references--> `BarHeading()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/home-widgets.tsx
- `3. Home Page & Section Layouts` --references--> `LatestPosts()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/latest-posts.tsx
- `4. News Cards & Typography` --references--> `GridCard()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/news-cards.tsx
- `4. News Cards & Typography` --references--> `LeadCard()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/news-cards.tsx

## Import Cycles
- None detected.

## Communities (84 total, 28 thin omitted)

### Community 0 - "Button"
Cohesion: 0.19
Nodes (13): Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext, CarouselOptions (+5 more)

### Community 1 - "cn"
Cohesion: 0.06
Nodes (47): ArchiveCalendar(), LatestPopularTabs(), AccordionContent, AccordionItem, AccordionTrigger, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem (+39 more)

### Community 2 - "devDependencies"
Cohesion: 0.05
Nodes (46): devDependencies, drizzle-kit@0.x, drizzle-orm@0.x, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0 (+38 more)

### Community 3 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (62): getRouter(), Route, Route, Route, Route, Route, Route, AboutUsRoute (+54 more)

### Community 4 - "cms.ts"
Cohesion: 0.06
Nodes (62): test(), test(), emptyForm(), FieldDef, FieldType, Props, ResourceManager(), assertAdmin() (+54 more)

### Community 5 - "dependencies"
Cohesion: 0.04
Nodes (45): dependencies, class-variance-authority@^0.7.1, cmdk@^1.1.1, @hookform/resolvers@^5.2.2, lucide-react@0.414.0, @radix-ui/react-accordion@^1.2.12, @radix-ui/react-checkbox@^1.3.3, @radix-ui/react-context-menu@^2.2.16 (+37 more)

### Community 6 - "sidebar.tsx"
Cohesion: 0.08
Nodes (36): AdminSidebar(), contentItems, engageItems, systemItems, Separator, SidebarContent, SidebarContext, SidebarContextProps (+28 more)

### Community 7 - "auto-news.server.ts"
Cohesion: 0.06
Nodes (56): admin, AutoPreview, AutoRunResult, CATEGORIES, CATEGORY_ALIASES, detectLang(), isNonArticleUrl(), normalizeCategory() (+48 more)

### Community 8 - "@tanstack/react-router"
Cohesion: 0.14
Nodes (17): lucide-react, @tanstack/react-router, extraLinks, socials, SocialGroup, socialGroups, SocialMegaMenu(), TranslateWindow (+9 more)

### Community 9 - "users.tsx"
Cohesion: 0.06
Nodes (43): @supabase/supabase-js@^2.112.3, @supabase/supabase-js, createSupabaseFetch(), isNewSupabaseApiKey(), requireSupabaseAuth, createSupabaseAdminClient(), createSupabaseFetch(), isNewSupabaseApiKey() (+35 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (34): aws4fetch@^1.0.20, date-fns@^4.1.0, embla-carousel-react@^8.6.0, fast-png@^8.0.0, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-label@^2.1.8, @radix-ui/react-navigation-menu@^1.2.14, @radix-ui/react-progress@^1.1.8 (+26 more)

### Community 11 - "rich-text-editor.tsx"
Cohesion: 0.08
Nodes (24): @tiptap/extension-color@^3.30.1, @tiptap/extension-image@^3.30.1, @tiptap/extension-link@^3.30.1, @tiptap/extension-placeholder@^3.30.1, @tiptap/extension-text-style@^3.30.1, @tiptap/extension-underline@^3.30.1, @tiptap/extension-youtube@^3.30.1, @tiptap/react@^3.30.1 (+16 more)

### Community 12 - "news-cards.tsx"
Cohesion: 0.26
Nodes (14): 4. News Cards & Typography, HomeSection(), HomeSectionProps, ArticleLink(), GridCard(), LeadCard(), ListRow(), PLACEHOLDER_IMAGE (+6 more)

### Community 13 - "ai-providers.server.ts"
Cohesion: 0.06
Nodes (53): @tanstack/react-start, zod, createLovableAiGatewayProvider(), assertTextAiAdmin(), extractJsonBlock(), generateTextWithFallback(), getTextAiConfiguration(), requestJson() (+45 more)

### Community 14 - "menubar.tsx"
Cohesion: 0.12
Nodes (11): Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarRadioItem, MenubarSeparator, MenubarShortcut() (+3 more)

### Community 15 - "routes/index.tsx"
Cohesion: 0.20
Nodes (14): @tanstack/react-query, AdBanner(), DemoAd, demoAds, BottomWidgets(), BreakingTicker(), DivisionMap(), PhotoGallery() (+6 more)

### Community 16 - "admin/epaper.tsx"
Cohesion: 0.16
Nodes (25): EpaperSection(), bnDate(), bnNum(), buildEpaperPages(), EPAPER_CATEGORIES, EpaperPageData, EpaperPost, EpaperSheet() (+17 more)

### Community 17 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, jsx, lib, module, moduleResolution, noEmit (+15 more)

### Community 19 - "home-widgets.tsx"
Cohesion: 0.27
Nodes (10): BarHeading(), EpaperCard(), OpinionColumn(), PollWidget(), CategoryPosts, HOME_STORY_COUNT, HomeTopStories(), LatestPosts() (+2 more)

### Community 20 - "division-map.tsx"
Cohesion: 0.29
Nodes (8): DIVISION_DISTRICTS, DIVISION_NAMES, haystack(), newsOfDivision(), DIVISIONS, DivisionShape, MAP_H, MAP_W

### Community 21 - "FileRoutesByPath"
Cohesion: 0.23
Nodes (19): canonicalLinks(), pageSeoMeta(), Route, Route, Route, Route, Route, Route (+11 more)

### Community 22 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 23 - "sheet.tsx"
Cohesion: 0.31
Nodes (9): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants (+1 more)

### Community 25 - "post.$slug.tsx"
Cohesion: 0.25
Nodes (16): Meta(), SectionHeading(), categoryName(), getArticle(), paragraphs(), getRelatedPosts, jsonLdScript(), newsArticleLd() (+8 more)

### Community 26 - "class-variance-authority"
Cohesion: 0.14
Nodes (14): class-variance-authority, Alert, AlertDescription, AlertTitle, alertVariants, Badge(), BadgeProps, badgeVariants (+6 more)

### Community 27 - "pagination.tsx"
Cohesion: 0.13
Nodes (18): AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay, AlertDialogTitle (+10 more)

### Community 28 - "news-data.ts"
Cohesion: 0.19
Nodes (12): SidebarSection(), SidebarSectionProps, kalbelaImages, kbImage(), Article, articles, banglaDate, bodyOf() (+4 more)

### Community 29 - "import.tsx"
Cohesion: 0.28
Nodes (14): collectCategories(), firstImageInHtml(), guessCategory(), htmlToPlainText(), metaMap(), parseWxr(), pick(), text() (+6 more)

### Community 31 - "SiteHeader"
Cohesion: 0.37
Nodes (14): SiteFooter(), SiteHeader(), Card, CardContent, CardHeader, CardTitle, AboutUsPage(), AdvertisementPage() (+6 more)

### Community 32 - "__root.tsx"
Cohesion: 0.17
Nodes (9): BackToTop(), Toaster(), ToasterProps, LovableErrorOptions, LovableEvents, reportLovableError(), Window, ErrorComponent() (+1 more)

### Community 33 - "Plan: Auto-Generate and Download News Photocard"
Cohesion: 0.17
Nodes (11): 1. Database & Storage, 2. Server-side Logic, 3. Admin Integration, 4. Frontend Component, Automated Checks, Manual Verification, Plan: Auto-Generate and Download News Photocard, Proposed Changes (+3 more)

### Community 34 - "Plan - Integrate Rich Text Editor in Admin Panel"
Cohesion: 0.17
Nodes (11): Admin Panel, Automated Tests, Components, Dependencies, Manual Verification, [NEW] `src/components/rich-text-editor.tsx`, Plan - Integrate Rich Text Editor in Admin Panel, Proposed Changes (+3 more)

### Community 35 - "form.tsx"
Cohesion: 0.23
Nodes (10): FormControl, FormDescription, FormFieldContext, FormFieldContextValue, FormItem, FormItemContext, FormItemContextValue, FormLabel (+2 more)

### Community 36 - "Component Refinements"
Cohesion: 0.18
Nodes (10): 1. Header (`src/components/site-header.tsx`), 2. Hero & Sections (`src/components/latest-posts.tsx`, `src/components/home-section.tsx`), 3. Ticker & Widgets (`src/components/breaking-ticker.tsx`, `src/components/bottom-widgets.tsx`), 4. Division Map (`src/components/division-map.tsx`), Component Refinements, Proposed Changes, Responsive Design Overhaul Plan, Styling & Layout Optimization (+2 more)

### Community 37 - "chart.tsx"
Cohesion: 0.27
Nodes (10): ChartConfig, ChartContainer, ChartContext, ChartContextProps, ChartLegendContent, ChartStyle(), ChartTooltipContent, getPayloadConfigFromPayload() (+2 more)

### Community 38 - "command.tsx"
Cohesion: 0.20
Nodes (9): Command, CommandDialog(), CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator (+1 more)

### Community 39 - "sitemap[.]xml.ts"
Cohesion: 0.12
Nodes (29): vitest, atomXml(), escapeFeedXml(), FeedPost, feedPostUrl(), isRecentNews(), newsSitemapXml(), postPublicationDate() (+21 more)

### Community 41 - "Proposed Changes"
Cohesion: 0.22
Nodes (8): 1. Typography & Global Styles, 2. Header & Navigation Refinement, 3. Home Page & Section Layouts, 5. Post Page Layout, 6. Iconography, Proposed Changes, Technical Details, UI Refinement Plan - Kalbela Style Alignment

### Community 42 - "Proposed Changes"
Cohesion: 0.22
Nodes (8): 1. Global Containers & Typography, 2. Header & Icons, 3. News Grid & Section Headings, 4. Special Widgets, 5. Division Map & Bottom Section, Kalbela Style Alignment - Icons, Design, and Layout Refinement, Proposed Changes, Technical Details

### Community 43 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, build:dev, deploy, dev, format, lint, postbuild (+1 more)

### Community 45 - "Technical Details"
Cohesion: 0.25
Nodes (7): 1. New Server Function, 2. UI Integration in `src/routes/admin/write.tsx`, 3. AI Prompting, 4. Logic Safeguards, Plan - Auto-generation of Excerpt, SEO details, and Category, Technical Details, User Review Required

### Community 46 - "Plan: Fix News Detail Page Layout and Social Sharing"
Cohesion: 0.25
Nodes (7): 1. Update Layout in `src/routes/news.$id.tsx`, 2. Implement Social Sharing Functionality, 3. Sidebar Refinement, Plan: Fix News Detail Page Layout and Social Sharing, Proposed Changes, Technical Details, User Preferences

### Community 48 - "drawer.tsx"
Cohesion: 0.29
Nodes (6): DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 49 - "write.tsx"
Cohesion: 0.06
Nodes (65): sonner, Button, Calendar(), CalendarDayButton(), DialogContent, DialogDescription, DialogHeader(), DialogOverlay (+57 more)

### Community 50 - "patch-worker-config.mjs"
Cohesion: 0.33
Nodes (4): candidates, config, flags, path

### Community 52 - "অটো নিউজে উৎস URL দেখানো"
Cohesion: 0.40
Nodes (4): অটো নিউজে উৎস URL দেখানো, কী পরিবর্তন হবে, কারিগরি বিবরণ, যাচাই

### Community 55 - "Plan"
Cohesion: 0.50
Nodes (3): Changes, Plan, Verification

### Community 56 - "অথর (Author) রোলের কার্যাবলী ও সক্ষমতা"
Cohesion: 0.50
Nodes (3): অথর (Author) রোলের কার্যাবলী ও সক্ষমতা, অথর কী কী করতে পারবেন:, অথর কী করতে পারবেন না:

### Community 57 - "ফটোকার্ড জেনারেটর পুনরুদ্ধার"
Cohesion: 0.50
Nodes (3): কী বদলাবে, ফটোকার্ড জেনারেটর পুনরুদ্ধার, যাচাই

### Community 58 - "বর্তমান ভাঙা অংশ ঠিক করার পরিকল্পনা"
Cohesion: 0.50
Nodes (3): কারিগরি বিবরণ, বর্তমান ভাঙা অংশ ঠিক করার পরিকল্পনা, যা ঠিক করব

### Community 59 - "News bd"
Cohesion: 0.50
Nodes (3): Build with Lovable, Development, News bd

### Community 60 - "react"
Cohesion: 0.10
Nodes (17): react, Avatar, AvatarFallback, AvatarImage, Checkbox, HoverCardContent, InputOTP, InputOTPGroup (+9 more)

### Community 63 - "server.ts"
Cohesion: 0.14
Nodes (14): attachSupabaseAuth, consumeLastCapturedError(), describeError(), describeStatus(), originalConsoleError, safeStringify(), renderErrorPage(), fetch() (+6 more)

### Community 65 - "SEO রিভিউ — provatbangla.com"
Cohesion: 0.50
Nodes (3): SEO রিভিউ — provatbangla.com, গুগলে র‍্যাঙ্ক সম্পর্কে, ব্যর্থ সমস্যাগুলোর অর্থ

### Community 68 - "navigation-menu.tsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 87 - "live-tv-players.tsx"
Cohesion: 0.40
Nodes (4): Channel, ChannelBox(), CHANNELS, LiveTvPlayers()

## Knowledge Gaps
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `Button`, `sidebar.tsx`, `rich-text-editor.tsx`, `news-cards.tsx`, `menubar.tsx`, `routes/index.tsx`, `home-widgets.tsx`, `division-map.tsx`, `sheet.tsx`, `post.$slug.tsx`, `class-variance-authority`, `pagination.tsx`, `news-data.ts`, `SiteHeader`, `__root.tsx`, `form.tsx`, `chart.tsx`, `command.tsx`, `drawer.tsx`, `write.tsx`, `react`, `navigation-menu.tsx`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.06359189378057302 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Button`, `cn`, `cms.ts`, `dependencies`, `sidebar.tsx`, `@tanstack/react-router`, `package.json`, `rich-text-editor.tsx`, `news-cards.tsx`, `menubar.tsx`, `routes/index.tsx`, `admin/epaper.tsx`, `home-widgets.tsx`, `division-map.tsx`, `sheet.tsx`, `post.$slug.tsx`, `class-variance-authority`, `pagination.tsx`, `news-data.ts`, `import.tsx`, `SiteHeader`, `__root.tsx`, `form.tsx`, `chart.tsx`, `command.tsx`, `drawer.tsx`, `write.tsx`, `navigation-menu.tsx`, `live-tv-players.tsx`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.045068027210884355 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `routeTree.gen.ts`, `cms.ts`, `dependencies`, `sidebar.tsx`, `users.tsx`, `package.json`, `news-cards.tsx`, `routes/index.tsx`, `admin/epaper.tsx`, `home-widgets.tsx`, `FileRoutesByPath`, `live-tv/index.tsx`, `post.$slug.tsx`, `news-data.ts`, `import.tsx`, `SiteHeader`, `__root.tsx`, `sitemap[.]xml.ts`, `write.tsx`, `ads.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03346901854364541 - nodes in this community are weakly interconnected._
- **Should `cms.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05540499849442939 - nodes in this community are weakly interconnected._