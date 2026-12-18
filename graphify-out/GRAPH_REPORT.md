# Graph Report - provatbangla  (2026-12-18)

## Corpus Check
- 244 files · ~94,760 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .toml 3, .lock 1)

## Summary
- 1336 nodes · 3412 edges · 92 communities (62 shown, 30 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a4bfbd31`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- write.tsx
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
- react
- sitemap[.]xml.ts
- components.json
- generateTextWithFallback
- @tanstack/react-start
- news-data.ts
- class-variance-authority
- routes/index.tsx
- vitest
- import.tsx
- menubar.tsx
- carousel.tsx
- __root.tsx
- Plan: Auto-Generate and Download News Photocard
- Plan - Integrate Rich Text Editor in Admin Panel
- form.tsx
- Component Refinements
- chart.tsx
- client.ts
- post.$slug.tsx
- button.tsx
- Proposed Changes
- Proposed Changes
- scripts
- dropdown-menu.tsx
- Technical Details
- Plan: Fix News Detail Page Layout and Social Sharing
- news-metadata.server.ts
- drawer.tsx
- site-header.tsx
- patch-worker-config.mjs
- live-tv-players.tsx
- অটো নিউজে উৎস URL দেখানো
- news-image.server.ts
- router.tsx
- Plan
- অথর (Author) রোলের কার্যাবলী ও সক্ষমতা
- ফটোকার্ড জেনারেটর পুনরুদ্ধার
- বর্তমান ভাঙা অংশ ঠিক করার পরিকল্পনা
- News bd
- ads.tsx
- rss[.]xml.ts
- পথনির্দেশক তারা
- server.ts
- breaking.tsx
- SEO রিভিউ — provatbangla.com
- Routes
- aws4fetch
- cmdk
- @radix-ui/react-collapsible
- clsx
- date-fns
- @radix-ui/react-avatar
- fast-png
- @radix-ui/react-accordion
- @radix-ui/react-context-menu
- @radix-ui/react-checkbox
- @radix-ui/react-dialog
- @radix-ui/react-popover
- @radix-ui/react-select
- @radix-ui/react-slot
- @radix-ui/react-tabs
- @radix-ui/react-tooltip
- react-intersection-observer
- recharts
- r2.$.ts
- roadmap.md
- @tanstack/router-plugin@1.168.42
- Route

## God Nodes (most connected - your core abstractions)
1. `cn()` - 249 edges
2. `react` - 80 edges
3. `lucide-react` - 57 edges
4. `@tanstack/react-router` - 57 edges
5. `FileRoutesByPath` - 42 edges
6. `SiteHeader()` - 33 edges
7. `SiteFooter()` - 31 edges
8. `@tanstack/react-query` - 30 edges
9. `canonicalLinks()` - 28 edges
10. `@tanstack/react-start` - 28 edges

## Surprising Connections (you probably didn't know these)
- `3. Ticker & Widgets (`src/components/breaking-ticker.tsx`, `src/components/bottom-widgets.tsx`)` --references--> `BottomWidgets()`  [INFERRED]
  .lovable/plan/responsive-design-overhaul-plan-2026-08-17.md → src/components/bottom-widgets.tsx
- `3. Home Page & Section Layouts` --references--> `BarHeading()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/home-widgets.tsx
- `4. News Cards & Typography` --references--> `GridCard()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/news-cards.tsx
- `4. News Cards & Typography` --references--> `LeadCard()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/news-cards.tsx
- `4. News Cards & Typography` --references--> `ThumbRow()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/news-cards.tsx

## Import Cycles
- None detected.

## Communities (92 total, 30 thin omitted)

### Community 0 - "write.tsx"
Cohesion: 0.07
Nodes (49): RichTextEditor(), DialogContent, DialogDescription, DialogFooter(), DialogHeader(), DialogOverlay, DialogTitle, SelectContent (+41 more)

### Community 1 - "cn"
Cohesion: 0.05
Nodes (60): ArchiveCalendar(), LatestPopularTabs(), AccordionContent, AccordionItem, AccordionTrigger, Avatar, AvatarFallback, AvatarImage (+52 more)

### Community 2 - "devDependencies"
Cohesion: 0.05
Nodes (46): devDependencies, drizzle-kit@0.x, drizzle-orm@0.x, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0 (+38 more)

### Community 3 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (49): AboutUsRoute, AdminAdsRoute, AdminAutomationRoute, AdminBreakingRoute, AdminCategoriesRoute, AdminCommentsRoute, AdminEpaperRoute, AdminImportRoute (+41 more)

### Community 4 - "cms.ts"
Cohesion: 0.10
Nodes (45): lucide-react, sonner, @tanstack/react-query, emptyForm(), FieldDef, FieldType, Props, ResourceManager() (+37 more)

### Community 5 - "dependencies"
Cohesion: 0.04
Nodes (45): dependencies, ai@^7.0.47, @ai-sdk/openai-compatible@^3.0.20, class-variance-authority@^0.7.1, embla-carousel-react@^8.6.0, @hookform/resolvers@^5.2.2, input-otp@^1.4.2, lucide-react@0.414.0 (+37 more)

### Community 6 - "sidebar.tsx"
Cohesion: 0.07
Nodes (41): AdminSidebar(), contentItems, engageItems, systemItems, Separator, SheetContent, SheetContentProps, SheetDescription (+33 more)

### Community 7 - "auto-news.server.ts"
Cohesion: 0.10
Nodes (36): admin, AutoPreview, AutoRunResult, CATEGORIES, CATEGORY_ALIASES, detectLang(), isNonArticleUrl(), normalizeCategory() (+28 more)

### Community 8 - "@tanstack/react-router"
Cohesion: 0.15
Nodes (34): @tanstack/react-router, VideoStrip(), extraLinks, SiteFooter(), socials, SiteHeader(), Card, CardContent (+26 more)

### Community 9 - "admin-cloud-client.server.ts"
Cohesion: 0.12
Nodes (19): @supabase/supabase-js@^2.112.3, @supabase/supabase-js, createSupabaseFetch(), isNewSupabaseApiKey(), requireSupabaseAuth, createSupabaseAdminClient(), createSupabaseFetch(), isNewSupabaseApiKey() (+11 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (32): jpeg-js@^0.4.4, pngjs@^7.0.0, @radix-ui/react-hover-card@^1.1.15, @radix-ui/react-navigation-menu@^1.2.14, @radix-ui/react-progress@^1.1.8, @radix-ui/react-separator@^1.1.8, @radix-ui/react-slider@^1.3.6, @radix-ui/react-toggle-group@^1.1.11 (+24 more)

### Community 11 - "rich-text-editor.tsx"
Cohesion: 0.09
Nodes (20): @tiptap/extension-color@^3.30.1, @tiptap/extension-image@^3.30.1, @tiptap/extension-link@^3.30.1, @tiptap/extension-placeholder@^3.30.1, @tiptap/extension-text-style@^3.30.1, @tiptap/extension-underline@^3.30.1, @tiptap/extension-youtube@^3.30.1, @tiptap/react@^3.30.1 (+12 more)

### Community 12 - "news-cards.tsx"
Cohesion: 0.13
Nodes (29): 3. Home Page & Section Layouts, 4. News Cards & Typography, HomeSection(), HomeSectionProps, BarHeading(), EpaperCard(), OpinionColumn(), PollWidget() (+21 more)

### Community 13 - "ai-providers.server.ts"
Cohesion: 0.18
Nodes (18): createLovableAiGatewayProvider(), assertTextAiAdmin(), geminiApi(), getTextAiConfiguration(), requestJson(), RequestOptions, runTextProvider(), testAiKey() (+10 more)

### Community 14 - "news-media.server.ts"
Cohesion: 0.14
Nodes (20): base64ToBytes(), bytesToBase64(), fetchBytes(), geminiEdit(), GeminiParts, processSourceImage(), processSourceImageDetailed(), resolveAssetUrl() (+12 more)

### Community 15 - "FileRoutesByPath"
Cohesion: 0.10
Nodes (19): Route, Route, Route, Route, Route, Route, meta(), Route (+11 more)

### Community 16 - "admin/epaper.tsx"
Cohesion: 0.20
Nodes (21): EpaperSection(), bnDate(), bnNum(), buildEpaperPages(), EPAPER_CATEGORIES, EpaperPageData, EpaperPost, EpaperSheet() (+13 more)

### Community 17 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, jsx, lib, module, moduleResolution, noEmit (+15 more)

### Community 19 - "news-generate.server.ts"
Cohesion: 0.18
Nodes (12): test(), test(), basicPrompt(), buildRelevantImagePrompt(), stripHtml(), generateNews, Article, GenerateInput (+4 more)

### Community 20 - "react"
Cohesion: 0.17
Nodes (18): react, Button, Input, Label, labelVariants, PopoverContent, SidebarProvider, SidebarTrigger (+10 more)

### Community 21 - "sitemap[.]xml.ts"
Cohesion: 0.33
Nodes (11): isSafeSitemapPath(), isSitemapRouteIncluded(), RouteMatch, SitemapEntry, sitemapPathForLocation(), sitemapRouteInventoryVersion, sitemapStaticPaths(), sitemapXML() (+3 more)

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
Nodes (18): Meta(), SectionHeading(), kalbelaImages, kbImage(), articles, banglaDate, bodyOf(), byCategory() (+10 more)

### Community 26 - "class-variance-authority"
Cohesion: 0.11
Nodes (20): class-variance-authority, Alert, AlertDescription, AlertTitle, alertVariants, Badge(), BadgeProps, badgeVariants (+12 more)

### Community 27 - "routes/index.tsx"
Cohesion: 0.14
Nodes (20): AdBanner(), DemoAd, demoAds, BottomWidgets(), BreakingTicker(), DIVISION_DISTRICTS, DIVISION_NAMES, DivisionMap() (+12 more)

### Community 28 - "vitest"
Cohesion: 0.24
Nodes (6): vitest, bylineName(), DEFAULT_BYLINE, { createClient }, Validate, resetForm()

### Community 29 - "import.tsx"
Cohesion: 0.28
Nodes (14): collectCategories(), firstImageInHtml(), guessCategory(), htmlToPlainText(), metaMap(), parseWxr(), pick(), text() (+6 more)

### Community 30 - "menubar.tsx"
Cohesion: 0.12
Nodes (11): Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarRadioItem, MenubarSeparator, MenubarShortcut() (+3 more)

### Community 31 - "carousel.tsx"
Cohesion: 0.19
Nodes (13): Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps, CarouselItem, CarouselNext, CarouselOptions (+5 more)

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

### Community 38 - "client.ts"
Cohesion: 0.26
Nodes (10): createSupabaseClient(), createSupabaseFetch(), isNewSupabaseApiKey(), brokeredPreviewStorage(), BrokerReply, BrokerRequest, BrokerRequestType, PreviewAuthStorage (+2 more)

### Community 39 - "post.$slug.tsx"
Cohesion: 0.12
Nodes (25): paragraphs(), getCategoryPostsPage, getHomeSectionPosts, getPostForPreview, getPublishedPost, pickPostFields(), getRelatedPosts, DEFAULT_SHARE_IMAGE (+17 more)

### Community 40 - "button.tsx"
Cohesion: 0.13
Nodes (20): AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay, AlertDialogTitle (+12 more)

### Community 41 - "Proposed Changes"
Cohesion: 0.25
Nodes (7): 1. Typography & Global Styles, 2. Header & Navigation Refinement, 5. Post Page Layout, 6. Iconography, Proposed Changes, Technical Details, UI Refinement Plan - Kalbela Style Alignment

### Community 42 - "Proposed Changes"
Cohesion: 0.22
Nodes (8): 1. Global Containers & Typography, 2. Header & Icons, 3. News Grid & Section Headings, 4. Special Widgets, 5. Division Map & Bottom Section, Kalbela Style Alignment - Icons, Design, and Layout Refinement, Proposed Changes, Technical Details

### Community 43 - "scripts"
Cohesion: 0.22
Nodes (9): scripts, build, build:dev, deploy, dev, format, lint, postbuild (+1 more)

### Community 44 - "dropdown-menu.tsx"
Cohesion: 0.20
Nodes (10): MenuBar(), DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut() (+2 more)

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

### Community 49 - "site-header.tsx"
Cohesion: 0.22
Nodes (6): SocialGroup, socialGroups, SocialMegaMenu(), TranslateWindow, utility, getCurrentBanglaDate()

### Community 50 - "patch-worker-config.mjs"
Cohesion: 0.33
Nodes (4): candidates, config, flags, path

### Community 51 - "live-tv-players.tsx"
Cohesion: 0.40
Nodes (4): Channel, ChannelBox(), CHANNELS, LiveTvPlayers()

### Community 52 - "অটো নিউজে উৎস URL দেখানো"
Cohesion: 0.40
Nodes (4): অটো নিউজে উৎস URL দেখানো, কী পরিবর্তন হবে, কারিগরি বিবরণ, যাচাই

### Community 53 - "news-image.server.ts"
Cohesion: 0.31
Nodes (7): adminCloud, base64ToBytes(), fromCloudflare(), fromPollinations(), generateNewsImage(), ImagesResponse, NEWS_IMAGE_BUCKET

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

### Community 61 - "rss[.]xml.ts"
Cohesion: 0.83
Nodes (3): escapeXml(), Route, stripHtml()

### Community 63 - "server.ts"
Cohesion: 0.14
Nodes (14): attachSupabaseAuth, consumeLastCapturedError(), describeError(), describeStatus(), originalConsoleError, safeStringify(), renderErrorPage(), fetch() (+6 more)

### Community 65 - "SEO রিভিউ — provatbangla.com"
Cohesion: 0.50
Nodes (3): SEO রিভিউ — provatbangla.com, গুগলে র‍্যাঙ্ক সম্পর্কে, ব্যর্থ সমস্যাগুলোর অর্থ

## Knowledge Gaps
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `__root.tsx`, `write.tsx`, `form.tsx`, `chart.tsx`, `sidebar.tsx`, `post.$slug.tsx`, `button.tsx`, `@tanstack/react-router`, `rich-text-editor.tsx`, `news-cards.tsx`, `dropdown-menu.tsx`, `drawer.tsx`, `react`, `class-variance-authority`, `routes/index.tsx`, `menubar.tsx`, `carousel.tsx`?**
  _High betweenness centrality (0.182) - this node is a cross-community bridge._
- **Should `write.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06597222222222222 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `write.tsx`, `cn`, `cms.ts`, `dependencies`, `sidebar.tsx`, `@tanstack/react-router`, `package.json`, `rich-text-editor.tsx`, `news-cards.tsx`, `ai-providers.server.ts`, `admin/epaper.tsx`, `class-variance-authority`, `routes/index.tsx`, `import.tsx`, `menubar.tsx`, `carousel.tsx`, `__root.tsx`, `form.tsx`, `chart.tsx`, `post.$slug.tsx`, `button.tsx`, `dropdown-menu.tsx`, `drawer.tsx`, `site-header.tsx`, `live-tv-players.tsx`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.04928404928404929 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-start` connect `@tanstack/react-start` to `write.tsx`, `cms.ts`, `post.$slug.tsx`, `admin-cloud-client.server.ts`, `package.json`, `news-cards.tsx`, `ai-providers.server.ts`, `news-media.server.ts`, `admin/epaper.tsx`, `sitemap[.]xml.ts`, `generateTextWithFallback`, `import.tsx`, `server.ts`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.045068027210884355 - nodes in this community are weakly interconnected._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04 - nodes in this community are weakly interconnected._