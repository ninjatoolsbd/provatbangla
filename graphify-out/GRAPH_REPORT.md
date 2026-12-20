# Graph Report - provatbangla  (2026-12-20)

## Corpus Check
- 251 files · ~96,399 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .toml 3, .lock 1)

## Summary
- 1357 nodes · 3495 edges · 104 communities (61 shown, 43 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `71908604`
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
- public-posts.functions.ts
- news-generate.server.ts
- post.$slug.tsx
- class-variance-authority
- pagination.tsx
- news-data.ts
- import.tsx
- @tanstack/react-start
- SiteHeader
- __root.tsx
- Plan: Auto-Generate and Download News Photocard
- Plan - Integrate Rich Text Editor in Admin Panel
- generateTextWithFallback
- Component Refinements
- chart.tsx
- command.tsx
- sitemap[.]xml.ts
- clsx
- Proposed Changes
- Proposed Changes
- scripts
- banglaDateTime
- Technical Details
- Plan: Fix News Detail Page Layout and Social Sharing
- news-rewrite.server.ts
- auto-news.functions.ts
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
- image-prompt.server.ts
- @tiptap/extension-font-family@^3.30.1
- news-metadata.server.ts
- breaking.tsx
- pngjs@^7.0.0
- aws4fetch
- cmdk
- @radix-ui/react-slider
- @hookform/resolvers@^5.2.2
- @radix-ui/react-accordion
- @radix-ui/react-checkbox
- @radix-ui/react-label
- @radix-ui/react-menubar
- @radix-ui/react-navigation-menu
- @radix-ui/react-radio-group
- @radix-ui/react-separator
- roadmap.md
- @radix-ui/react-slot
- react-dom@^19.2.0
- react-intersection-observer@^11.0.0
- tailwind-merge
- @radix-ui/react-popover
- @tanstack/router-plugin@1.168.42
- @tiptap/extension-color
- @tiptap/extension-youtube
- @tiptap/starter-kit
- tw-animate-css@^1.3.4
- @radix-ui/react-tooltip
- tailwindcss@^4.2.1
- vaul
- vite-tsconfig-paths@^6.0.2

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

## Communities (104 total, 43 thin omitted)

### Community 0 - "Button"
Cohesion: 0.19
Nodes (13): Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext, CarouselOptions (+5 more)

### Community 1 - "cn"
Cohesion: 0.06
Nodes (50): ArchiveCalendar(), LatestPopularTabs(), AccordionContent, AccordionItem, AccordionTrigger, Avatar, AvatarFallback, AvatarImage (+42 more)

### Community 2 - "devDependencies"
Cohesion: 0.05
Nodes (45): devDependencies, drizzle-kit@0.x, drizzle-orm@0.x, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0 (+37 more)

### Community 3 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (60): getRouter(), Route, Route, Route, Route, AboutUsRoute, AdminAdsRoute, AdminAutomationRoute (+52 more)

### Community 4 - "cms.ts"
Cohesion: 0.12
Nodes (41): lucide-react, sonner, @tanstack/react-query, emptyForm(), FieldDef, FieldType, Props, ResourceManager() (+33 more)

### Community 5 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @ai-sdk/openai-compatible@^3.0.20, date-fns@^4.1.0, embla-carousel-react@^8.6.0, fast-png@^8.0.0, lucide-react@0.414.0, @radix-ui/react-alert-dialog@^1.1.15, @radix-ui/react-context-menu@^2.2.16 (+32 more)

### Community 6 - "sidebar.tsx"
Cohesion: 0.07
Nodes (44): AdminSidebar(), contentItems, engageItems, systemItems, Separator, SheetContent, SheetContentProps, SheetDescription (+36 more)

### Community 7 - "auto-news.server.ts"
Cohesion: 0.06
Nodes (58): vitest@^5.1.0, vitest, admin, AutoPreview, AutoRunResult, CATEGORIES, CATEGORY_ALIASES, detectLang() (+50 more)

### Community 8 - "@tanstack/react-router"
Cohesion: 0.13
Nodes (25): @tanstack/react-router, VideoStrip(), extraLinks, SiteFooter(), socials, SiteHeader(), SocialGroup, socialGroups (+17 more)

### Community 9 - "users.tsx"
Cohesion: 0.06
Nodes (42): @supabase/supabase-js@^2.112.3, @supabase/supabase-js, createSupabaseFetch(), isNewSupabaseApiKey(), requireSupabaseAuth, createSupabaseClient(), createSupabaseFetch(), isNewSupabaseApiKey() (+34 more)

### Community 10 - "package.json"
Cohesion: 0.07
Nodes (26): input-otp@^1.4.2, jpeg-js@^0.4.4, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-progress@^1.1.8, @radix-ui/react-select@^2.2.6, @radix-ui/react-tabs@^1.1.13, @radix-ui/react-toggle@^1.1.10 (+18 more)

### Community 11 - "rich-text-editor.tsx"
Cohesion: 0.14
Nodes (13): ResizableImage, MenuBar(), RichTextEditor(), RichTextEditorProps, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel (+5 more)

### Community 12 - "news-cards.tsx"
Cohesion: 0.25
Nodes (16): 4. News Cards & Typography, HomeSection(), HomeSectionProps, HOME_STORY_COUNT, ArticleLink(), GridCard(), LeadCard(), ListRow() (+8 more)

### Community 13 - "ai-providers.server.ts"
Cohesion: 0.15
Nodes (19): createLovableAiGatewayProvider(), assertTextAiAdmin(), getTextAiConfiguration(), requestJson(), RequestOptions, runTextProvider(), testAiKey(), testImageAiKey() (+11 more)

### Community 14 - "menubar.tsx"
Cohesion: 0.12
Nodes (11): Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarRadioItem, MenubarSeparator, MenubarShortcut() (+3 more)

### Community 15 - "routes/index.tsx"
Cohesion: 0.20
Nodes (12): AdBanner(), DemoAd, demoAds, BottomWidgets(), BreakingTicker(), PhotoGallery(), VideoGallery(), MoreNewsSection() (+4 more)

### Community 16 - "admin/epaper.tsx"
Cohesion: 0.18
Nodes (25): EpaperSection(), bnDate(), bnNum(), buildEpaperPages(), EPAPER_CATEGORIES, EpaperPageData, EpaperPost, EpaperSheet() (+17 more)

### Community 17 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, jsx, lib, module, moduleResolution, noEmit (+15 more)

### Community 19 - "home-widgets.tsx"
Cohesion: 0.21
Nodes (8): BarHeading(), EpaperCard(), OpinionColumn(), PollWidget(), Channel, ChannelBox(), CHANNELS, LiveTvPlayers()

### Community 20 - "division-map.tsx"
Cohesion: 0.27
Nodes (9): DIVISION_DISTRICTS, DIVISION_NAMES, DivisionMap(), haystack(), newsOfDivision(), DIVISIONS, DivisionShape, MAP_H (+1 more)

### Community 21 - "FileRoutesByPath"
Cohesion: 0.17
Nodes (23): canonicalLinks(), pageSeoMeta(), Route, Route, Route, Route, Route, Route (+15 more)

### Community 22 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 23 - "public-posts.functions.ts"
Cohesion: 0.17
Nodes (15): getCategoryPostsPage, getHomeSectionPosts, getPostForPreview, getPublishedPost, pickPostFields(), { createClient }, Validate, getRelatedPosts (+7 more)

### Community 24 - "news-generate.server.ts"
Cohesion: 0.18
Nodes (11): test(), test(), generateNews, Article, GenerateInput, GenerateInputType, runGenerate(), toneHint (+3 more)

### Community 25 - "post.$slug.tsx"
Cohesion: 0.21
Nodes (11): Reveal(), paragraphs(), jsonLdScript(), newsArticleLd(), SITE_NAME, article, absolutePublicUrl(), PostPage() (+3 more)

### Community 26 - "class-variance-authority"
Cohesion: 0.15
Nodes (14): class-variance-authority@^0.7.1, class-variance-authority, Alert, AlertDescription, AlertTitle, alertVariants, Badge(), BadgeProps (+6 more)

### Community 27 - "pagination.tsx"
Cohesion: 0.14
Nodes (18): AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay, AlertDialogTitle (+10 more)

### Community 28 - "news-data.ts"
Cohesion: 0.20
Nodes (16): Meta(), SectionHeading(), kalbelaImages, kbImage(), articles, banglaDate, bodyOf(), byCategory() (+8 more)

### Community 29 - "import.tsx"
Cohesion: 0.28
Nodes (14): collectCategories(), firstImageInHtml(), guessCategory(), htmlToPlainText(), metaMap(), parseWxr(), pick(), text() (+6 more)

### Community 30 - "@tanstack/react-start"
Cohesion: 0.30
Nodes (9): @tanstack/react-start, zod, createBackendFetch(), requireCloudAuth, importWpPosts, itemSchema, mirrorImage(), normalizeSlug() (+1 more)

### Community 31 - "SiteHeader"
Cohesion: 0.46
Nodes (9): Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, ContactPage(), PrivacyPolicy() (+1 more)

### Community 32 - "__root.tsx"
Cohesion: 0.18
Nodes (9): BackToTop(), Toaster(), ToasterProps, LovableErrorOptions, LovableEvents, reportLovableError(), Window, ErrorComponent() (+1 more)

### Community 33 - "Plan: Auto-Generate and Download News Photocard"
Cohesion: 0.17
Nodes (11): 1. Database & Storage, 2. Server-side Logic, 3. Admin Integration, 4. Frontend Component, Automated Checks, Manual Verification, Plan: Auto-Generate and Download News Photocard, Proposed Changes (+3 more)

### Community 34 - "Plan - Integrate Rich Text Editor in Admin Panel"
Cohesion: 0.17
Nodes (11): Admin Panel, Automated Tests, Components, Dependencies, Manual Verification, [NEW] `src/components/rich-text-editor.tsx`, Plan - Integrate Rich Text Editor in Admin Panel, Proposed Changes (+3 more)

### Community 35 - "generateTextWithFallback"
Cohesion: 0.24
Nodes (7): extractJsonBlock(), generateTextWithFallback(), suggestCategory, test(), test(), test(), test()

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
Cohesion: 0.14
Nodes (26): atomXml(), escapeFeedXml(), FeedPost, feedPostUrl(), isRecentNews(), newsSitemapXml(), postPublicationDate(), FEED_HEADERS (+18 more)

### Community 41 - "Proposed Changes"
Cohesion: 0.22
Nodes (8): 1. Typography & Global Styles, 2. Header & Navigation Refinement, 3. Home Page & Section Layouts, 5. Post Page Layout, 6. Iconography, Proposed Changes, Technical Details, UI Refinement Plan - Kalbela Style Alignment

### Community 42 - "Proposed Changes"
Cohesion: 0.22
Nodes (8): 1. Global Containers & Typography, 2. Header & Icons, 3. News Grid & Section Headings, 4. Special Widgets, 5. Division Map & Bottom Section, Kalbela Style Alignment - Icons, Design, and Layout Refinement, Proposed Changes, Technical Details

### Community 43 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, build:dev, deploy, dev, format, lint, postbuild (+1 more)

### Community 44 - "banglaDateTime"
Cohesion: 0.43
Nodes (6): CategoryPosts, HomeTopStories(), LatestPosts(), firstParagraph(), summarize(), banglaDateTime()

### Community 45 - "Technical Details"
Cohesion: 0.25
Nodes (7): 1. New Server Function, 2. UI Integration in `src/routes/admin/write.tsx`, 3. AI Prompting, 4. Logic Safeguards, Plan - Auto-generation of Excerpt, SEO details, and Category, Technical Details, User Review Required

### Community 46 - "Plan: Fix News Detail Page Layout and Social Sharing"
Cohesion: 0.25
Nodes (7): 1. Update Layout in `src/routes/news.$id.tsx`, 2. Implement Social Sharing Functionality, 3. Sidebar Refinement, Plan: Fix News Detail Page Layout and Social Sharing, Proposed Changes, Technical Details, User Preferences

### Community 47 - "news-rewrite.server.ts"
Cohesion: 0.29
Nodes (6): rewriteNews, RewriteInput, RewriteResult, RewriteSchema, runRewrite(), toneHint

### Community 48 - "auto-news.functions.ts"
Cohesion: 0.53
Nodes (5): assertAdmin(), previewSchema, previewSource, publishAutoPreview, runAutoImport

### Community 49 - "write.tsx"
Cohesion: 0.06
Nodes (58): DialogContent, DialogDescription, DialogFooter(), DialogHeader(), DialogOverlay, DialogTitle, FormControl, FormDescription (+50 more)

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
Cohesion: 0.11
Nodes (19): react, Button, Calendar(), CalendarDayButton(), Checkbox, HoverCardContent, PopoverContent, Progress (+11 more)

### Community 63 - "server.ts"
Cohesion: 0.14
Nodes (14): attachSupabaseAuth, consumeLastCapturedError(), describeError(), describeStatus(), originalConsoleError, safeStringify(), renderErrorPage(), fetch() (+6 more)

### Community 65 - "SEO রিভিউ — provatbangla.com"
Cohesion: 0.50
Nodes (3): SEO রিভিউ — provatbangla.com, গুগলে র‍্যাঙ্ক সম্পর্কে, ব্যর্থ সমস্যাগুলোর অর্থ

### Community 68 - "navigation-menu.tsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 70 - "image-prompt.server.ts"
Cohesion: 0.53
Nodes (5): basicPrompt(), buildRelevantImagePrompt(), stripHtml(), buildPrompt(), regeneratePostImage

### Community 72 - "news-metadata.server.ts"
Cohesion: 0.40
Nodes (5): generateMetadata, MetadataResult, MetadataSchema, plain(), runGenerateMetadata()

## Knowledge Gaps
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `__root.tsx`, `Button`, `navigation-menu.tsx`, `chart.tsx`, `command.tsx`, `sidebar.tsx`, `rich-text-editor.tsx`, `news-cards.tsx`, `menubar.tsx`, `routes/index.tsx`, `write.tsx`, `home-widgets.tsx`, `division-map.tsx`, `post.$slug.tsx`, `class-variance-authority`, `pagination.tsx`, `react`, `SiteHeader`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.05792349726775956 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Button`, `cn`, `cms.ts`, `dependencies`, `sidebar.tsx`, `@tanstack/react-router`, `users.tsx`, `package.json`, `rich-text-editor.tsx`, `news-cards.tsx`, `ai-providers.server.ts`, `menubar.tsx`, `routes/index.tsx`, `admin/epaper.tsx`, `home-widgets.tsx`, `division-map.tsx`, `post.$slug.tsx`, `class-variance-authority`, `pagination.tsx`, `import.tsx`, `SiteHeader`, `__root.tsx`, `chart.tsx`, `command.tsx`, `write.tsx`, `navigation-menu.tsx`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.04609929078014184 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `routeTree.gen.ts`, `cms.ts`, `dependencies`, `sidebar.tsx`, `users.tsx`, `package.json`, `news-cards.tsx`, `ai-providers.server.ts`, `routes/index.tsx`, `admin/epaper.tsx`, `home-widgets.tsx`, `public-posts.functions.ts`, `post.$slug.tsx`, `news-data.ts`, `import.tsx`, `SiteHeader`, `__root.tsx`, `sitemap[.]xml.ts`, `banglaDateTime`, `write.tsx`, `react`, `ads.tsx`, `breaking.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03461538461538462 - nodes in this community are weakly interconnected._
- **Should `cms.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11683599419448476 - nodes in this community are weakly interconnected._