# Graph Report - provatbangla  (2026-12-20)

## Corpus Check
- 251 files · ~97,404 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .toml 3, .lock 1)

## Summary
- 1362 nodes · 3510 edges · 107 communities (63 shown, 44 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `baacc58b`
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
- category.$slug.tsx
- users.tsx
- package.json
- rich-text-editor.tsx
- news-cards.tsx
- ai-providers.server.ts
- photocard-render.ts
- routes/index.tsx
- admin/epaper.tsx
- compilerOptions
- @radix-ui/react-aspect-ratio
- news-generate.server.ts
- news-rewrite.server.ts
- FileRoutesByPath
- components.json
- generateTextWithFallback
- @tanstack/react-start
- post.$slug.tsx
- class-variance-authority
- posts.tsx
- news-data.ts
- import.tsx
- news-metadata.server.ts
- @tanstack/react-router
- __root.tsx
- Plan: Auto-Generate and Download News Photocard
- Plan - Integrate Rich Text Editor in Admin Panel
- form.tsx
- Component Refinements
- chart.tsx
- command.tsx
- sitemap[.]xml.ts
- pagination.tsx
- Proposed Changes
- Proposed Changes
- scripts
- image-prompt.server.ts
- Technical Details
- Plan: Fix News Detail Page Layout and Social Sharing
- aws4fetch
- drawer.tsx
- write.tsx
- patch-worker-config.mjs
- vitest
- অটো নিউজে উৎস URL দেখানো
- router.tsx
- rss[.]xml.ts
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
- breaking.tsx
- navigation-menu.tsx
- @radix-ui/react-collapsible
- cmdk
- date-fns
- embla-carousel-react
- fast-png
- pngjs@^7.0.0
- jpeg-js
- @radix-ui/react-dialog
- @radix-ui/react-slider
- @radix-ui/react-checkbox
- react-dom@^19.2.0
- tw-animate-css@^1.3.4
- vite-tsconfig-paths@^6.0.2
- @radix-ui/react-context-menu
- vaul
- cron-sync.ts
- news-image.$.ts
- roadmap.md
- home-widgets.tsx
- r2.$.ts
- Route
- @radix-ui/react-dropdown-menu
- @radix-ui/react-popover
- @radix-ui/react-select
- @radix-ui/react-switch
- @radix-ui/react-tabs
- @radix-ui/react-toggle
- @radix-ui/react-toggle-group
- @radix-ui/react-tooltip
- tailwindcss@^4.2.1
- @tiptap/extension-link
- @tiptap/extension-placeholder
- @tiptap/extension-youtube
- @tiptap/react
- @tiptap/starter-kit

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

## Communities (107 total, 44 thin omitted)

### Community 0 - "Button"
Cohesion: 0.19
Nodes (13): Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext, CarouselOptions (+5 more)

### Community 1 - "cn"
Cohesion: 0.06
Nodes (44): Avatar, AvatarFallback, AvatarImage, Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList (+36 more)

### Community 2 - "devDependencies"
Cohesion: 0.05
Nodes (46): devDependencies, drizzle-kit@0.x, drizzle-orm@0.x, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0 (+38 more)

### Community 3 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (51): AboutUsRoute, AdminAdsRoute, AdminAutomationRoute, AdminBreakingRoute, AdminCategoriesRoute, AdminCommentsRoute, AdminEpaperRoute, AdminImportRoute (+43 more)

### Community 4 - "cms.ts"
Cohesion: 0.09
Nodes (47): lucide-react, sonner, @tanstack/react-query, emptyForm(), FieldDef, FieldType, Props, ResourceManager() (+39 more)

### Community 5 - "dependencies"
Cohesion: 0.05
Nodes (42): dependencies, @hookform/resolvers@^5.2.2, lucide-react@0.414.0, @radix-ui/react-accordion@^1.2.12, @radix-ui/react-avatar@^1.1.11, @radix-ui/react-hover-card@^1.1.15, @radix-ui/react-label@^2.1.8, @radix-ui/react-navigation-menu@^1.2.14 (+34 more)

### Community 6 - "sidebar.tsx"
Cohesion: 0.07
Nodes (45): AdminSidebar(), contentItems, engageItems, systemItems, Separator, SheetContent, SheetContentProps, SheetDescription (+37 more)

### Community 7 - "auto-news.server.ts"
Cohesion: 0.09
Nodes (41): assertAdmin(), previewSchema, previewSource, publishAutoPreview, runAutoImport, admin, AutoPreview, AutoRunResult (+33 more)

### Community 8 - "category.$slug.tsx"
Cohesion: 0.30
Nodes (11): LatestPosts(), SectionHeading(), getCategoryPostsPage, getHomeSectionPosts, getPostForPreview, getPublishedPost, MAX_CATEGORY_PAGE, pickPostFields() (+3 more)

### Community 9 - "users.tsx"
Cohesion: 0.07
Nodes (33): @supabase/supabase-js@^2.112.3, @supabase/supabase-js, createSupabaseFetch(), isNewSupabaseApiKey(), requireSupabaseAuth, createSupabaseAdminClient(), createSupabaseFetch(), isNewSupabaseApiKey() (+25 more)

### Community 10 - "package.json"
Cohesion: 0.07
Nodes (28): @ai-sdk/openai-compatible@^3.0.20, clsx@^2.1.1, input-otp@^1.4.2, @radix-ui/react-alert-dialog@^1.1.15, @radix-ui/react-menubar@^1.1.16, @radix-ui/react-scroll-area@^1.2.10, @radix-ui/react-separator@^1.1.8, react-pageflip@^2.0.3 (+20 more)

### Community 11 - "rich-text-editor.tsx"
Cohesion: 0.14
Nodes (13): ResizableImage, MenuBar(), RichTextEditor(), RichTextEditorProps, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel (+5 more)

### Community 12 - "news-cards.tsx"
Cohesion: 0.18
Nodes (23): 4. News Cards & Typography, HomeSection(), HomeSectionProps, BarHeading(), OpinionColumn(), PollWidget(), CategoryPosts, HOME_STORY_COUNT (+15 more)

### Community 13 - "ai-providers.server.ts"
Cohesion: 0.18
Nodes (18): createLovableAiGatewayProvider(), assertTextAiAdmin(), geminiApi(), getTextAiConfiguration(), requestJson(), RequestOptions, runTextProvider(), testAiKey() (+10 more)

### Community 14 - "photocard-render.ts"
Cohesion: 0.14
Nodes (20): base64ToBytes(), bytesToBase64(), fetchBytes(), geminiEdit(), GeminiParts, processSourceImage(), processSourceImageDetailed(), resolveAssetUrl() (+12 more)

### Community 15 - "routes/index.tsx"
Cohesion: 0.15
Nodes (18): AdBanner(), DemoAd, demoAds, BottomWidgets(), BreakingTicker(), DIVISION_DISTRICTS, DIVISION_NAMES, DivisionMap() (+10 more)

### Community 16 - "admin/epaper.tsx"
Cohesion: 0.18
Nodes (25): EpaperSection(), bnDate(), bnNum(), buildEpaperPages(), EPAPER_CATEGORIES, EpaperPageData, EpaperPost, EpaperSheet() (+17 more)

### Community 17 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, jsx, lib, module, moduleResolution, noEmit (+15 more)

### Community 19 - "news-generate.server.ts"
Cohesion: 0.21
Nodes (9): test(), test(), generateNews, Article, GenerateInput, GenerateInputType, runGenerate(), toneHint (+1 more)

### Community 20 - "news-rewrite.server.ts"
Cohesion: 0.29
Nodes (6): rewriteNews, RewriteInput, RewriteResult, RewriteSchema, runRewrite(), toneHint

### Community 21 - "FileRoutesByPath"
Cohesion: 0.12
Nodes (16): Route, Route, Route, Route, Route, Route, Route, meta() (+8 more)

### Community 22 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 23 - "generateTextWithFallback"
Cohesion: 0.24
Nodes (7): extractJsonBlock(), generateTextWithFallback(), suggestCategory, test(), test(), test(), test()

### Community 24 - "@tanstack/react-start"
Cohesion: 0.21
Nodes (13): @tanstack/react-start@1.168.60, zod@^3.24.2, @tanstack/react-start, zod, createBackendFetch(), requireCloudAuth, buildPrompt(), regeneratePostImage (+5 more)

### Community 25 - "post.$slug.tsx"
Cohesion: 0.16
Nodes (21): Meta(), categoryName(), getArticle(), paragraphs(), getRelatedPosts, DEFAULT_SHARE_IMAGE, jsonLdScript(), newsArticleLd() (+13 more)

### Community 26 - "class-variance-authority"
Cohesion: 0.15
Nodes (14): class-variance-authority@^0.7.1, class-variance-authority, Alert, AlertDescription, AlertTitle, alertVariants, Badge(), BadgeProps (+6 more)

### Community 27 - "posts.tsx"
Cohesion: 0.12
Nodes (23): AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay, AlertDialogTitle (+15 more)

### Community 28 - "news-data.ts"
Cohesion: 0.19
Nodes (12): SidebarSection(), SidebarSectionProps, kalbelaImages, kbImage(), Article, articles, banglaDate, bodyOf() (+4 more)

### Community 29 - "import.tsx"
Cohesion: 0.28
Nodes (14): collectCategories(), firstImageInHtml(), guessCategory(), htmlToPlainText(), metaMap(), parseWxr(), pick(), text() (+6 more)

### Community 30 - "news-metadata.server.ts"
Cohesion: 0.40
Nodes (5): generateMetadata, MetadataResult, MetadataSchema, plain(), runGenerateMetadata()

### Community 31 - "@tanstack/react-router"
Cohesion: 0.12
Nodes (38): @tanstack/react-router, extraLinks, SiteFooter(), socials, SiteHeader(), SocialGroup, socialGroups, SocialMegaMenu() (+30 more)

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
Cohesion: 0.15
Nodes (25): atomXml(), escapeFeedXml(), FeedPost, feedPostUrl(), isRecentNews(), newsSitemapXml(), postPublicationDate(), FEED_HEADERS (+17 more)

### Community 40 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 41 - "Proposed Changes"
Cohesion: 0.22
Nodes (8): 1. Typography & Global Styles, 2. Header & Navigation Refinement, 3. Home Page & Section Layouts, 5. Post Page Layout, 6. Iconography, Proposed Changes, Technical Details, UI Refinement Plan - Kalbela Style Alignment

### Community 42 - "Proposed Changes"
Cohesion: 0.22
Nodes (8): 1. Global Containers & Typography, 2. Header & Icons, 3. News Grid & Section Headings, 4. Special Widgets, 5. Division Map & Bottom Section, Kalbela Style Alignment - Icons, Design, and Layout Refinement, Proposed Changes, Technical Details

### Community 43 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, build:dev, deploy, dev, format, lint, postbuild (+1 more)

### Community 44 - "image-prompt.server.ts"
Cohesion: 1.00
Nodes (3): basicPrompt(), buildRelevantImagePrompt(), stripHtml()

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
Nodes (55): DialogContent, DialogDescription, DialogFooter(), DialogHeader(), DialogOverlay, DialogTitle, Input, Label (+47 more)

### Community 50 - "patch-worker-config.mjs"
Cohesion: 0.33
Nodes (4): candidates, config, flags, path

### Community 51 - "vitest"
Cohesion: 0.40
Nodes (3): vitest, { createClient }, Validate

### Community 52 - "অটো নিউজে উৎস URL দেখানো"
Cohesion: 0.40
Nodes (4): অটো নিউজে উৎস URL দেখানো, কী পরিবর্তন হবে, কারিগরি বিবরণ, যাচাই

### Community 53 - "router.tsx"
Cohesion: 0.40
Nodes (4): getRouter(), Register, routeTree, startInstance

### Community 54 - "rss[.]xml.ts"
Cohesion: 0.83
Nodes (3): escapeXml(), Route, stripHtml()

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
Nodes (17): react, AccordionContent, AccordionItem, AccordionTrigger, Checkbox, HoverCardContent, InputOTP, InputOTPGroup (+9 more)

### Community 63 - "server.ts"
Cohesion: 0.14
Nodes (14): attachSupabaseAuth, consumeLastCapturedError(), describeError(), describeStatus(), originalConsoleError, safeStringify(), renderErrorPage(), fetch() (+6 more)

### Community 65 - "SEO রিভিউ — provatbangla.com"
Cohesion: 0.50
Nodes (3): SEO রিভিউ — provatbangla.com, গুগলে র‍্যাঙ্ক সম্পর্কে, ব্যর্থ সমস্যাগুলোর অর্থ

### Community 68 - "navigation-menu.tsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 87 - "home-widgets.tsx"
Cohesion: 0.19
Nodes (8): ArchiveCalendar(), EpaperCard(), LatestPopularTabs(), VideoStrip(), Channel, ChannelBox(), CHANNELS, LiveTvPlayers()

## Knowledge Gaps
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `Button`, `cms.ts`, `sidebar.tsx`, `rich-text-editor.tsx`, `news-cards.tsx`, `routes/index.tsx`, `post.$slug.tsx`, `class-variance-authority`, `posts.tsx`, `news-data.ts`, `@tanstack/react-router`, `__root.tsx`, `form.tsx`, `chart.tsx`, `command.tsx`, `pagination.tsx`, `drawer.tsx`, `write.tsx`, `react`, `navigation-menu.tsx`, `home-widgets.tsx`?**
  _High betweenness centrality (0.203) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.06298701298701298 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Button`, `cn`, `cms.ts`, `dependencies`, `sidebar.tsx`, `users.tsx`, `package.json`, `rich-text-editor.tsx`, `news-cards.tsx`, `ai-providers.server.ts`, `routes/index.tsx`, `admin/epaper.tsx`, `post.$slug.tsx`, `class-variance-authority`, `posts.tsx`, `news-data.ts`, `import.tsx`, `@tanstack/react-router`, `__root.tsx`, `form.tsx`, `chart.tsx`, `command.tsx`, `pagination.tsx`, `drawer.tsx`, `write.tsx`, `navigation-menu.tsx`, `home-widgets.tsx`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.045068027210884355 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `@tanstack/react-router` to `cms.ts`, `dependencies`, `sidebar.tsx`, `category.$slug.tsx`, `users.tsx`, `package.json`, `news-cards.tsx`, `ai-providers.server.ts`, `routes/index.tsx`, `admin/epaper.tsx`, `FileRoutesByPath`, `post.$slug.tsx`, `posts.tsx`, `news-data.ts`, `import.tsx`, `__root.tsx`, `sitemap[.]xml.ts`, `write.tsx`, `router.tsx`, `rss[.]xml.ts`, `ads.tsx`, `breaking.tsx`, `cron-sync.ts`, `news-image.$.ts`, `home-widgets.tsx`, `r2.$.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.038461538461538464 - nodes in this community are weakly interconnected._
- **Should `cms.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09417249417249417 - nodes in this community are weakly interconnected._