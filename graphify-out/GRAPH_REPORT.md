# Graph Report - provatbangla  (2026-12-17)

## Corpus Check
- 238 files · ~91,961 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .toml 3, .lock 1)

## Summary
- 1297 nodes · 3248 edges · 93 communities (61 shown, 32 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c94001db`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- cn
- devDependencies
- routeTree.gen.ts
- cms.ts
- dependencies
- sidebar.tsx
- auto-news.server.ts
- @tanstack/react-router
- admin-cloud-client.server.ts
- package.json
- rich-text-editor.tsx
- news-cards.tsx
- ai-providers.server.ts
- news-media.server.ts
- FileRoutesByPath
- admin/epaper.tsx
- compilerOptions
- @radix-ui/react-aspect-ratio
- news-generate.server.ts
- scroll-area.tsx
- @ai-sdk/openai-compatible@^3.0.20
- components.json
- generateTextWithFallback
- @tanstack/react-start
- news-data.ts
- class-variance-authority
- routes/index.tsx
- post.$slug.tsx
- import.tsx
- context-menu.tsx
- carousel.tsx
- __root.tsx
- Plan: Auto-Generate and Download News Photocard
- Plan - Integrate Rich Text Editor in Admin Panel
- form.tsx
- Component Refinements
- chart.tsx
- command.tsx
- public-posts.functions.ts
- pagination.tsx
- Proposed Changes
- Proposed Changes
- scripts
- breadcrumb.tsx
- Technical Details
- Plan: Fix News Detail Page Layout and Social Sharing
- news-metadata.server.ts
- drawer.tsx
- navigation-menu.tsx
- patch-worker-config.mjs
- live-tv-players.tsx
- অটো নিউজে উৎস URL দেখানো
- input-otp.tsx
- router.tsx
- Plan
- অথর (Author) রোলের কার্যাবলী ও সক্ষমতা
- ফটোকার্ড জেনারেটর পুনরুদ্ধার
- বর্তমান ভাঙা অংশ ঠিক করার পরিকল্পনা
- News bd
- image-prompt.server.ts
- rss[.]xml.ts
- পথনির্দেশক তারা
- start.ts
- ads.tsx
- breaking.tsx
- Routes
- accordion.tsx
- ai@^7.0.47
- cmdk
- aws4fetch
- jpeg-js
- @radix-ui/react-avatar
- @radix-ui/react-context-menu
- @radix-ui/react-dropdown-menu
- @radix-ui/react-radio-group
- @radix-ui/react-slot
- react-dom@^19.2.0
- @radix-ui/react-slider
- recharts
- @tailwindcss/vite@^4.2.1
- vaul
- Route
- tw-animate-css@^1.3.4
- news-image.$.ts
- r2.$.ts
- roadmap.md
- related-posts.ts
- cron-sync.ts
- Route

## God Nodes (most connected - your core abstractions)
1. `cn()` - 249 edges
2. `react` - 80 edges
3. `lucide-react` - 57 edges
4. `@tanstack/react-router` - 55 edges
5. `FileRoutesByPath` - 41 edges
6. `SiteHeader()` - 33 edges
7. `SiteFooter()` - 31 edges
8. `@tanstack/react-query` - 30 edges
9. `WritePage()` - 27 edges
10. `Button` - 27 edges

## Surprising Connections (you probably didn't know these)
- `3. Ticker & Widgets (`src/components/breaking-ticker.tsx`, `src/components/bottom-widgets.tsx`)` --references--> `BottomWidgets()`  [INFERRED]
  .lovable/plan/responsive-design-overhaul-plan-2026-08-17.md → src/components/bottom-widgets.tsx
- `3. Home Page & Section Layouts` --references--> `LatestPosts()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/latest-posts.tsx
- `3. Home Page & Section Layouts` --references--> `BarHeading()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/home-widgets.tsx
- `4. News Cards & Typography` --references--> `GridCard()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/news-cards.tsx
- `4. News Cards & Typography` --references--> `LeadCard()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/news-cards.tsx

## Import Cycles
- None detected.

## Communities (93 total, 32 thin omitted)

### Community 0 - "react"
Cohesion: 0.05
Nodes (70): react, Button, buttonVariants, Calendar(), CalendarDayButton(), DialogContent, DialogDescription, DialogHeader() (+62 more)

### Community 1 - "cn"
Cohesion: 0.04
Nodes (57): ArchiveCalendar(), LatestPopularTabs(), AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader() (+49 more)

### Community 2 - "devDependencies"
Cohesion: 0.05
Nodes (46): devDependencies, drizzle-kit@0.x, drizzle-orm@0.x, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0 (+38 more)

### Community 3 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (48): AboutUsRoute, AdminAdsRoute, AdminAutomationRoute, AdminBreakingRoute, AdminCategoriesRoute, AdminCommentsRoute, AdminEpaperRoute, AdminImportRoute (+40 more)

### Community 4 - "cms.ts"
Cohesion: 0.12
Nodes (38): sonner, @tanstack/react-query, emptyForm(), FieldDef, FieldType, Props, ResourceManager(), CategoryRow (+30 more)

### Community 5 - "dependencies"
Cohesion: 0.04
Nodes (46): dependencies, date-fns@^4.1.0, embla-carousel-react@^8.6.0, lucide-react@0.414.0, pngjs@^7.0.0, @radix-ui/react-accordion@^1.2.12, @radix-ui/react-collapsible@^1.1.12, @radix-ui/react-dialog@^1.1.15 (+38 more)

### Community 6 - "sidebar.tsx"
Cohesion: 0.07
Nodes (41): AdminSidebar(), contentItems, engageItems, systemItems, Separator, SheetContent, SheetContentProps, SheetDescription (+33 more)

### Community 7 - "auto-news.server.ts"
Cohesion: 0.10
Nodes (40): assertAdmin(), previewSchema, previewSource, publishAutoPreview, runAutoImport, admin, AutoPreview, AutoRunResult (+32 more)

### Community 8 - "@tanstack/react-router"
Cohesion: 0.17
Nodes (26): lucide-react, @tanstack/react-router, extraLinks, SiteFooter(), socials, SiteHeader(), SocialGroup, socialGroups (+18 more)

### Community 9 - "admin-cloud-client.server.ts"
Cohesion: 0.08
Nodes (31): @supabase/supabase-js@^2.112.3, @supabase/supabase-js, createSupabaseFetch(), isNewSupabaseApiKey(), requireSupabaseAuth, createSupabaseAdminClient(), createSupabaseFetch(), isNewSupabaseApiKey() (+23 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (34): clsx@^2.1.1, fast-png@^8.0.0, @hookform/resolvers@^5.2.2, input-otp@^1.4.2, @radix-ui/react-alert-dialog@^1.1.15, @radix-ui/react-checkbox@^1.3.3, @radix-ui/react-navigation-menu@^1.2.14, @radix-ui/react-popover@^1.1.15 (+26 more)

### Community 11 - "rich-text-editor.tsx"
Cohesion: 0.08
Nodes (24): @tiptap/extension-color@^3.30.1, @tiptap/extension-image@^3.30.1, @tiptap/extension-link@^3.30.1, @tiptap/extension-placeholder@^3.30.1, @tiptap/extension-text-style@^3.30.1, @tiptap/extension-underline@^3.30.1, @tiptap/extension-youtube@^3.30.1, @tiptap/react@^3.30.1 (+16 more)

### Community 12 - "news-cards.tsx"
Cohesion: 0.15
Nodes (25): 3. Home Page & Section Layouts, 4. News Cards & Typography, HomeSection(), HomeSectionProps, BarHeading(), EpaperCard(), OpinionColumn(), PollWidget() (+17 more)

### Community 13 - "ai-providers.server.ts"
Cohesion: 0.17
Nodes (19): vitest, createLovableAiGatewayProvider(), assertTextAiAdmin(), geminiApi(), getTextAiConfiguration(), requestJson(), RequestOptions, runTextProvider() (+11 more)

### Community 14 - "news-media.server.ts"
Cohesion: 0.08
Nodes (31): consumeLastCapturedError(), describeError(), describeStatus(), originalConsoleError, safeStringify(), renderErrorPage(), base64ToBytes(), bytesToBase64() (+23 more)

### Community 15 - "FileRoutesByPath"
Cohesion: 0.08
Nodes (25): Route, Route, Route, Route, Route, Route, Route, Route (+17 more)

### Community 16 - "admin/epaper.tsx"
Cohesion: 0.22
Nodes (19): EpaperSection(), bnDate(), bnNum(), buildEpaperPages(), EPAPER_CATEGORIES, EpaperPageData, EpaperPost, EpaperSheet() (+11 more)

### Community 17 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, jsx, lib, module, moduleResolution, noEmit (+15 more)

### Community 19 - "news-generate.server.ts"
Cohesion: 0.13
Nodes (16): test(), test(), adminCloud, generateNews, Article, GenerateInput, GenerateInputType, runGenerate() (+8 more)

### Community 22 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 23 - "generateTextWithFallback"
Cohesion: 0.14
Nodes (13): extractJsonBlock(), generateTextWithFallback(), rewriteNews, RewriteInput, RewriteResult, RewriteSchema, runRewrite(), toneHint (+5 more)

### Community 24 - "@tanstack/react-start"
Cohesion: 0.21
Nodes (13): @tanstack/react-start@1.168.60, zod@^3.24.2, @tanstack/react-start, zod, createBackendFetch(), requireCloudAuth, buildPrompt(), regeneratePostImage (+5 more)

### Community 25 - "news-data.ts"
Cohesion: 0.18
Nodes (18): LatestPosts(), Meta(), SectionHeading(), kalbelaImages, kbImage(), articles, banglaDate, bodyOf() (+10 more)

### Community 26 - "class-variance-authority"
Cohesion: 0.13
Nodes (16): class-variance-authority@^0.7.1, @radix-ui/react-toggle@^1.1.10, class-variance-authority, @radix-ui/react-toggle, Alert, AlertDescription, AlertTitle, alertVariants (+8 more)

### Community 27 - "routes/index.tsx"
Cohesion: 0.16
Nodes (17): AdBanner(), DemoAd, demoAds, BottomWidgets(), DIVISION_DISTRICTS, DIVISION_NAMES, DivisionMap(), haystack() (+9 more)

### Community 28 - "post.$slug.tsx"
Cohesion: 0.23
Nodes (11): BreakingTicker(), MoreNewsSection(), banglaDateTime(), fetchPublishedPosts(), paragraphs(), absolutePublicUrl(), PostPage(), PostSearch (+3 more)

### Community 29 - "import.tsx"
Cohesion: 0.28
Nodes (14): collectCategories(), firstImageInHtml(), guessCategory(), htmlToPlainText(), metaMap(), parseWxr(), pick(), text() (+6 more)

### Community 30 - "context-menu.tsx"
Cohesion: 0.20
Nodes (9): ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut(), ContextMenuSubContent (+1 more)

### Community 31 - "carousel.tsx"
Cohesion: 0.19
Nodes (13): Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext, CarouselOptions (+5 more)

### Community 32 - "__root.tsx"
Cohesion: 0.18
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

### Community 39 - "public-posts.functions.ts"
Cohesion: 0.25
Nodes (10): VideoStrip(), getCategoryPostsPage, getHomeSectionPosts, getPostForPreview, getPublishedPost, pickPostFields(), { createClient }, getRelatedPosts (+2 more)

### Community 40 - "pagination.tsx"
Cohesion: 0.24
Nodes (9): ButtonProps, Pagination(), PaginationContent, PaginationEllipsis(), PaginationItem, PaginationLink(), PaginationLinkProps, PaginationNext() (+1 more)

### Community 41 - "Proposed Changes"
Cohesion: 0.25
Nodes (7): 1. Typography & Global Styles, 2. Header & Navigation Refinement, 5. Post Page Layout, 6. Iconography, Proposed Changes, Technical Details, UI Refinement Plan - Kalbela Style Alignment

### Community 42 - "Proposed Changes"
Cohesion: 0.22
Nodes (8): 1. Global Containers & Typography, 2. Header & Icons, 3. News Grid & Section Headings, 4. Special Widgets, 5. Division Map & Bottom Section, Kalbela Style Alignment - Icons, Design, and Layout Refinement, Proposed Changes, Technical Details

### Community 43 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, build:dev, deploy, dev, format, lint, postbuild (+1 more)

### Community 44 - "breadcrumb.tsx"
Cohesion: 0.25
Nodes (7): Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 45 - "Technical Details"
Cohesion: 0.25
Nodes (7): 1. New Server Function, 2. UI Integration in `src/routes/admin/write.tsx`, 3. AI Prompting, 4. Logic Safeguards, Plan - Auto-generation of Excerpt, SEO details, and Category, Technical Details, User Review Required

### Community 46 - "Plan: Fix News Detail Page Layout and Social Sharing"
Cohesion: 0.25
Nodes (7): 1. Update Layout in `src/routes/news.$id.tsx`, 2. Implement Social Sharing Functionality, 3. Sidebar Refinement, Plan: Fix News Detail Page Layout and Social Sharing, Proposed Changes, Technical Details, User Preferences

### Community 47 - "news-metadata.server.ts"
Cohesion: 0.40
Nodes (5): generateMetadata, MetadataResult, MetadataSchema, plain(), runGenerateMetadata()

### Community 48 - "drawer.tsx"
Cohesion: 0.29
Nodes (6): DrawerContent, DrawerDescription, DrawerFooter(), DrawerHeader(), DrawerOverlay, DrawerTitle

### Community 49 - "navigation-menu.tsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 50 - "patch-worker-config.mjs"
Cohesion: 0.33
Nodes (4): candidates, config, flags, path

### Community 51 - "live-tv-players.tsx"
Cohesion: 0.50
Nodes (4): Channel, ChannelBox(), CHANNELS, LiveTvPlayers()

### Community 52 - "অটো নিউজে উৎস URL দেখানো"
Cohesion: 0.40
Nodes (4): অটো নিউজে উৎস URL দেখানো, কী পরিবর্তন হবে, কারিগরি বিবরণ, যাচাই

### Community 53 - "input-otp.tsx"
Cohesion: 0.40
Nodes (4): InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot

### Community 54 - "router.tsx"
Cohesion: 0.40
Nodes (4): getRouter(), Register, routeTree, startInstance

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

### Community 60 - "image-prompt.server.ts"
Cohesion: 1.00
Nodes (3): basicPrompt(), buildRelevantImagePrompt(), stripHtml()

### Community 61 - "rss[.]xml.ts"
Cohesion: 0.83
Nodes (3): escapeXml(), Route, stripHtml()

### Community 63 - "start.ts"
Cohesion: 0.50
Nodes (3): attachSupabaseAuth, csrfMiddleware, errorMiddleware

### Community 67 - "accordion.tsx"
Cohesion: 0.50
Nodes (3): AccordionContent, AccordionItem, AccordionTrigger

## Knowledge Gaps
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `react`, `sidebar.tsx`, `@tanstack/react-router`, `rich-text-editor.tsx`, `news-cards.tsx`, `scroll-area.tsx`, `class-variance-authority`, `routes/index.tsx`, `post.$slug.tsx`, `context-menu.tsx`, `carousel.tsx`, `__root.tsx`, `form.tsx`, `chart.tsx`, `command.tsx`, `pagination.tsx`, `breadcrumb.tsx`, `drawer.tsx`, `navigation-menu.tsx`, `input-otp.tsx`, `accordion.tsx`?**
  _High betweenness centrality (0.203) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.0548258138206739 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `cn`, `cms.ts`, `dependencies`, `sidebar.tsx`, `@tanstack/react-router`, `package.json`, `rich-text-editor.tsx`, `news-cards.tsx`, `ai-providers.server.ts`, `admin/epaper.tsx`, `scroll-area.tsx`, `class-variance-authority`, `routes/index.tsx`, `post.$slug.tsx`, `import.tsx`, `context-menu.tsx`, `carousel.tsx`, `__root.tsx`, `form.tsx`, `chart.tsx`, `command.tsx`, `pagination.tsx`, `breadcrumb.tsx`, `drawer.tsx`, `navigation-menu.tsx`, `live-tv-players.tsx`, `input-otp.tsx`, `accordion.tsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.044684684684684686 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `@tanstack/react-router` to `react`, `cn`, `cms.ts`, `dependencies`, `sidebar.tsx`, `package.json`, `rich-text-editor.tsx`, `news-cards.tsx`, `ai-providers.server.ts`, `admin/epaper.tsx`, `news-data.ts`, `post.$slug.tsx`, `import.tsx`, `context-menu.tsx`, `carousel.tsx`, `command.tsx`, `pagination.tsx`, `breadcrumb.tsx`, `navigation-menu.tsx`, `live-tv-players.tsx`, `input-otp.tsx`, `accordion.tsx`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.045068027210884355 - nodes in this community are weakly interconnected._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04081632653061224 - nodes in this community are weakly interconnected._