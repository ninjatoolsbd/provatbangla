# Graph Report - provatbangla  (2026-12-17)

## Corpus Check
- 238 files · ~91,769 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .toml 3, .lock 1)

## Summary
- 1296 nodes · 3251 edges · 92 communities (52 shown, 40 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c9b64313`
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
- resizable-image.tsx
- post.$slug.tsx
- ai-providers.server.ts
- news-media.server.ts
- FileRoutesByPath
- zod
- compilerOptions
- @radix-ui/react-aspect-ratio
- news-generate.server.ts
- react
- @ai-sdk/openai-compatible@^3.0.20
- components.json
- generateTextWithFallback
- @tanstack/react-start
- embla-carousel-react
- class-variance-authority
- input-otp
- server.ts
- import.tsx
- @radix-ui/react-accordion
- carousel.tsx
- __root.tsx
- Plan: Auto-Generate and Download News Photocard
- Plan - Integrate Rich Text Editor in Admin Panel
- form.tsx
- Component Refinements
- chart.tsx
- command.tsx
- public-posts.functions.ts
- button.tsx
- @radix-ui/react-dialog
- Proposed Changes
- scripts
- @radix-ui/react-hover-card
- Technical Details
- Plan: Fix News Detail Page Layout and Social Sharing
- @radix-ui/react-menubar
- drawer.tsx
- navigation-menu.tsx
- patch-worker-config.mjs
- @radix-ui/react-navigation-menu
- অটো নিউজে উৎস URL দেখানো
- @radix-ui/react-progress
- router.tsx
- Plan
- অথর (Author) রোলের কার্যাবলী ও সক্ষমতা
- ফটোকার্ড জেনারেটর পুনরুদ্ধার
- বর্তমান ভাঙা অংশ ঠিক করার পরিকল্পনা
- News bd
- image-prompt.server.ts
- createPublicServerClient
- পথনির্দেশক তারা
- @radix-ui/react-collapsible
- ads.tsx
- breaking.tsx
- Routes
- @radix-ui/react-tabs
- clsx
- cmdk
- date-fns
- react-intersection-observer
- react-pageflip
- react-resizable-panels
- @tanstack/router-plugin@1.168.42
- @radix-ui/react-label
- @radix-ui/react-popover
- @tiptap/extension-color
- @radix-ui/react-slider
- @tiptap/extension-placeholder
- @radix-ui/react-toggle
- @tiptap/extension-text-style
- @radix-ui/react-tooltip
- tw-animate-css@^1.3.4
- @tiptap/extension-font-family@^3.30.1
- vite-tsconfig-paths@^6.0.2
- roadmap.md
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
10. `NewsImage()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `3. Ticker & Widgets (`src/components/breaking-ticker.tsx`, `src/components/bottom-widgets.tsx`)` --references--> `BottomWidgets()`  [INFERRED]
  .lovable/plan/responsive-design-overhaul-plan-2026-08-17.md → src/components/bottom-widgets.tsx
- `3. Home Page & Section Layouts` --references--> `LatestPosts()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/latest-posts.tsx
- `4. News Cards & Typography` --references--> `GridCard()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/news-cards.tsx
- `4. News Cards & Typography` --references--> `LeadCard()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/news-cards.tsx
- `4. News Cards & Typography` --references--> `ThumbRow()`  [INFERRED]
  .lovable/plan/ui-refinement-plan-kalbela-style-alignment-2026-08-16.md → src/components/news-cards.tsx

## Import Cycles
- None detected.

## Communities (92 total, 40 thin omitted)

### Community 0 - "react"
Cohesion: 0.06
Nodes (50): MenuBar(), RichTextEditor(), RichTextEditorProps, Button, DialogContent, DialogDescription, DialogHeader(), DialogOverlay (+42 more)

### Community 1 - "cn"
Cohesion: 0.04
Nodes (65): ArchiveCalendar(), LatestPopularTabs(), AccordionContent, AccordionItem, AccordionTrigger, Avatar, AvatarFallback, AvatarImage (+57 more)

### Community 2 - "devDependencies"
Cohesion: 0.05
Nodes (45): devDependencies, drizzle-kit@0.x, drizzle-orm@0.x, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0 (+37 more)

### Community 3 - "routeTree.gen.ts"
Cohesion: 0.04
Nodes (50): Route, Route, AboutUsRoute, AdminAdsRoute, AdminAutomationRoute, AdminBreakingRoute, AdminCategoriesRoute, AdminCommentsRoute (+42 more)

### Community 4 - "cms.ts"
Cohesion: 0.13
Nodes (37): sonner, @tanstack/react-query, emptyForm(), FieldDef, FieldType, Props, ResourceManager(), CategoryRow (+29 more)

### Community 5 - "dependencies"
Cohesion: 0.05
Nodes (42): dependencies, ai@^7.0.47, aws4fetch@^1.0.20, fast-png@^8.0.0, @hookform/resolvers@^5.2.2, jpeg-js@^0.4.4, lucide-react@0.414.0, pngjs@^7.0.0 (+34 more)

### Community 6 - "sidebar.tsx"
Cohesion: 0.07
Nodes (45): AdminSidebar(), contentItems, engageItems, systemItems, Separator, SheetContent, SheetContentProps, SheetDescription (+37 more)

### Community 7 - "auto-news.server.ts"
Cohesion: 0.10
Nodes (40): assertAdmin(), previewSchema, previewSource, publishAutoPreview, runAutoImport, admin, AutoPreview, AutoRunResult (+32 more)

### Community 8 - "@tanstack/react-router"
Cohesion: 0.10
Nodes (44): lucide-react, @tanstack/react-router, EpaperSection(), bnDate(), bnNum(), buildEpaperPages(), EPAPER_CATEGORIES, EpaperPageData (+36 more)

### Community 9 - "admin-cloud-client.server.ts"
Cohesion: 0.07
Nodes (39): @supabase/supabase-js@^2.112.3, @supabase/supabase-js, createSupabaseFetch(), isNewSupabaseApiKey(), requireSupabaseAuth, createSupabaseClient(), createSupabaseFetch(), isNewSupabaseApiKey() (+31 more)

### Community 10 - "package.json"
Cohesion: 0.07
Nodes (28): @radix-ui/react-avatar@^1.1.11, @radix-ui/react-context-menu@^2.2.16, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-scroll-area@^1.2.10, @radix-ui/react-slot@^1.2.4, @radix-ui/react-switch@^1.2.6, react-day-picker@^9.14.0, tailwindcss@^4.2.1 (+20 more)

### Community 11 - "resizable-image.tsx"
Cohesion: 0.29
Nodes (5): @tiptap/extension-image@^3.30.1, @tiptap/react@^3.30.1, @tiptap/extension-image, @tiptap/react, ResizableImage

### Community 12 - "post.$slug.tsx"
Cohesion: 0.05
Nodes (81): 1. Typography & Global Styles, 2. Header & Navigation Refinement, 3. Home Page & Section Layouts, 4. News Cards & Typography, 5. Post Page Layout, 6. Iconography, Proposed Changes, Technical Details (+73 more)

### Community 13 - "ai-providers.server.ts"
Cohesion: 0.15
Nodes (22): vitest@^5.1.0, vitest, createLovableAiGatewayProvider(), assertTextAiAdmin(), geminiApi(), getTextAiConfiguration(), requestJson(), RequestOptions (+14 more)

### Community 14 - "news-media.server.ts"
Cohesion: 0.14
Nodes (20): base64ToBytes(), bytesToBase64(), fetchBytes(), geminiEdit(), GeminiParts, processSourceImage(), processSourceImageDetailed(), resolveAssetUrl() (+12 more)

### Community 15 - "FileRoutesByPath"
Cohesion: 0.08
Nodes (25): Route, Route, Route, Route, Route, Route, Route, meta() (+17 more)

### Community 16 - "zod"
Cohesion: 0.22
Nodes (9): zod@^3.24.2, zod, generateNews, rewriteNews, RewriteInput, RewriteResult, RewriteSchema, runRewrite() (+1 more)

### Community 17 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, jsx, lib, module, moduleResolution, noEmit (+15 more)

### Community 19 - "news-generate.server.ts"
Cohesion: 0.15
Nodes (14): test(), test(), adminCloud, Article, GenerateInput, GenerateInputType, runGenerate(), toneHint (+6 more)

### Community 20 - "react"
Cohesion: 0.11
Nodes (20): react, BreakingTicker(), Checkbox, HoverCardContent, Input, Label, labelVariants, Progress (+12 more)

### Community 22 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 23 - "generateTextWithFallback"
Cohesion: 0.16
Nodes (12): extractJsonBlock(), generateTextWithFallback(), generateMetadata, MetadataResult, MetadataSchema, plain(), runGenerateMetadata(), suggestCategory (+4 more)

### Community 24 - "@tanstack/react-start"
Cohesion: 0.18
Nodes (12): @tanstack/react-start@1.168.60, @tanstack/react-start, attachSupabaseAuth, createBackendFetch(), requireCloudAuth, importWpPosts, itemSchema, mirrorImage() (+4 more)

### Community 26 - "class-variance-authority"
Cohesion: 0.15
Nodes (14): class-variance-authority@^0.7.1, class-variance-authority, Alert, AlertDescription, AlertTitle, alertVariants, Badge(), BadgeProps (+6 more)

### Community 28 - "server.ts"
Cohesion: 0.19
Nodes (11): consumeLastCapturedError(), describeError(), describeStatus(), originalConsoleError, safeStringify(), renderErrorPage(), fetch(), getServerEntry() (+3 more)

### Community 29 - "import.tsx"
Cohesion: 0.28
Nodes (14): collectCategories(), firstImageInHtml(), guessCategory(), htmlToPlainText(), metaMap(), parseWxr(), pick(), text() (+6 more)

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

### Community 38 - "command.tsx"
Cohesion: 0.20
Nodes (9): Command, CommandDialog(), CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator (+1 more)

### Community 39 - "public-posts.functions.ts"
Cohesion: 0.27
Nodes (8): VideoStrip(), getHomeSectionPosts, getPostForPreview, getPublishedPost, pickPostFields(), { createClient }, LiveTVPage(), Route

### Community 40 - "button.tsx"
Cohesion: 0.13
Nodes (20): AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay, AlertDialogTitle (+12 more)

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

### Community 49 - "navigation-menu.tsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 50 - "patch-worker-config.mjs"
Cohesion: 0.33
Nodes (4): candidates, config, flags, path

### Community 52 - "অটো নিউজে উৎস URL দেখানো"
Cohesion: 0.40
Nodes (4): অটো নিউজে উৎস URL দেখানো, কী পরিবর্তন হবে, কারিগরি বিবরণ, যাচাই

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
Cohesion: 0.52
Nodes (5): basicPrompt(), buildRelevantImagePrompt(), stripHtml(), buildPrompt(), regeneratePostImage

### Community 61 - "createPublicServerClient"
Cohesion: 0.32
Nodes (8): getRelatedPosts, createPublicServerClient(), isOpaqueKey(), supabaseFetch(), Route, escapeXml(), Route, stripHtml()

## Knowledge Gaps
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `__root.tsx`, `react`, `form.tsx`, `chart.tsx`, `command.tsx`, `sidebar.tsx`, `button.tsx`, `@tanstack/react-router`, `post.$slug.tsx`, `drawer.tsx`, `navigation-menu.tsx`, `react`, `class-variance-authority`, `carousel.tsx`?**
  _High betweenness centrality (0.189) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06416275430359937 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `react`, `cn`, `cms.ts`, `dependencies`, `sidebar.tsx`, `@tanstack/react-router`, `package.json`, `resizable-image.tsx`, `post.$slug.tsx`, `ai-providers.server.ts`, `class-variance-authority`, `import.tsx`, `carousel.tsx`, `__root.tsx`, `form.tsx`, `chart.tsx`, `command.tsx`, `button.tsx`, `drawer.tsx`, `navigation-menu.tsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.04240506329113924 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-start` connect `@tanstack/react-start` to `react`, `auto-news.server.ts`, `public-posts.functions.ts`, `admin-cloud-client.server.ts`, `package.json`, `post.$slug.tsx`, `ai-providers.server.ts`, `news-media.server.ts`, `server.ts`, `zod`, `import.tsx`, `image-prompt.server.ts`, `createPublicServerClient`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.04609929078014184 - nodes in this community are weakly interconnected._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03918722786647315 - nodes in this community are weakly interconnected._