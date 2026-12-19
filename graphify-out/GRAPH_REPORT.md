# Graph Report - provatbangla  (2026-12-19)

## Corpus Check
- 245 files · ~95,534 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .toml 3, .lock 1)

## Summary
- 1339 nodes · 3437 edges · 89 communities (64 shown, 25 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 55 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `578df7ee`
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
- site-footer.tsx
- admin-cloud-client.server.ts
- package.json
- rich-text-editor.tsx
- react
- ai-providers.server.ts
- news-media.server.ts
- canonicalLinks
- admin/epaper.tsx
- compilerOptions
- @radix-ui/react-aspect-ratio
- news-generate.server.ts
- users.tsx
- photocard.tsx
- components.json
- generateTextWithFallback
- @tanstack/react-start
- news-data.ts
- class-variance-authority
- posts.tsx
- menubar.tsx
- import.tsx
- auth.tsx
- SiteHeader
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
- photocard-choice.ts
- Technical Details
- Plan: Fix News Detail Page Layout and Social Sharing
- news-metadata.server.ts
- drawer.tsx
- write.tsx
- patch-worker-config.mjs
- watermark.server.ts
- অটো নিউজে উৎস URL দেখানো
- news-image.server.ts
- sheet.tsx
- Plan
- অথর (Author) রোলের কার্যাবলী ও সক্ষমতা
- ফটোকার্ড জেনারেটর পুনরুদ্ধার
- বর্তমান ভাঙা অংশ ঠিক করার পরিকল্পনা
- News bd
- scroll-area.tsx
- ai@^7.0.47
- পথনির্দেশক তারা
- server.ts
- embla-carousel-react
- SEO রিভিউ — provatbangla.com
- Routes
- breadcrumb.tsx
- navigation-menu.tsx
- @radix-ui/react-collapsible
- clsx
- @radix-ui/react-alert-dialog
- @radix-ui/react-separator
- fast-png
- @radix-ui/react-accordion
- @radix-ui/react-avatar
- @radix-ui/react-checkbox
- @radix-ui/react-navigation-menu
- @radix-ui/react-progress
- @radix-ui/react-scroll-area
- tw-animate-css@^1.3.4
- react-day-picker
- @tailwindcss/vite@^4.2.1
- vaul
- roadmap.md
- seo.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 249 edges
2. `react` - 80 edges
3. `@tanstack/react-router` - 58 edges
4. `lucide-react` - 57 edges
5. `FileRoutesByPath` - 42 edges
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

## Communities (89 total, 25 thin omitted)

### Community 0 - "Button"
Cohesion: 0.16
Nodes (16): Button, Calendar(), CalendarDayButton(), Carousel, CarouselApi, CarouselContent, CarouselContext, CarouselContextProps (+8 more)

### Community 1 - "cn"
Cohesion: 0.05
Nodes (59): ArchiveCalendar(), LatestPopularTabs(), AccordionContent, AccordionItem, AccordionTrigger, AlertDialogAction, AlertDialogCancel, AlertDialogContent (+51 more)

### Community 2 - "devDependencies"
Cohesion: 0.05
Nodes (46): devDependencies, drizzle-kit@0.x, drizzle-orm@0.x, eslint@^9.32.0, eslint-config-prettier@^10.1.1, @eslint/js@^9.32.0, eslint-plugin-prettier@^5.2.6, eslint-plugin-react-hooks@^5.2.0 (+38 more)

### Community 3 - "routeTree.gen.ts"
Cohesion: 0.03
Nodes (66): @tanstack/react-router, getRouter(), Route, Route, Route, Route, Route, Route (+58 more)

### Community 4 - "cms.ts"
Cohesion: 0.10
Nodes (49): lucide-react, sonner, @tanstack/react-query, emptyForm(), FieldDef, FieldType, Props, ResourceManager() (+41 more)

### Community 5 - "dependencies"
Cohesion: 0.04
Nodes (48): dependencies, cmdk@^1.1.1, date-fns@^4.1.0, @hookform/resolvers@^5.2.2, lucide-react@0.414.0, pngjs@^7.0.0, @radix-ui/react-context-menu@^2.2.16, @radix-ui/react-label@^2.1.8 (+40 more)

### Community 6 - "sidebar.tsx"
Cohesion: 0.08
Nodes (36): AdminSidebar(), contentItems, engageItems, systemItems, Separator, SidebarContent, SidebarContext, SidebarContextProps (+28 more)

### Community 7 - "auto-news.server.ts"
Cohesion: 0.09
Nodes (37): previewSource, admin, AutoPreview, AutoRunResult, CATEGORIES, CATEGORY_ALIASES, detectLang(), isNonArticleUrl() (+29 more)

### Community 8 - "site-footer.tsx"
Cohesion: 0.24
Nodes (9): LatestPosts(), SectionHeading(), extraLinks, socials, buttonVariants, categories, MAX_CATEGORY_PAGE, ArchivePage() (+1 more)

### Community 9 - "admin-cloud-client.server.ts"
Cohesion: 0.09
Nodes (29): @supabase/supabase-js@^2.112.3, @supabase/supabase-js, createSupabaseFetch(), isNewSupabaseApiKey(), requireSupabaseAuth, createSupabaseClient(), createSupabaseFetch(), isNewSupabaseApiKey() (+21 more)

### Community 10 - "package.json"
Cohesion: 0.06
Nodes (34): @ai-sdk/openai-compatible@^3.0.20, aws4fetch@^1.0.20, input-otp@^1.4.2, jpeg-js@^0.4.4, @radix-ui/react-dialog@^1.1.15, @radix-ui/react-dropdown-menu@^2.1.16, @radix-ui/react-hover-card@^1.1.15, @radix-ui/react-menubar@^1.1.16 (+26 more)

### Community 11 - "rich-text-editor.tsx"
Cohesion: 0.08
Nodes (24): @tiptap/extension-color@^3.30.1, @tiptap/extension-image@^3.30.1, @tiptap/extension-link@^3.30.1, @tiptap/extension-placeholder@^3.30.1, @tiptap/extension-text-style@^3.30.1, @tiptap/extension-underline@^3.30.1, @tiptap/extension-youtube@^3.30.1, @tiptap/react@^3.30.1 (+16 more)

### Community 12 - "react"
Cohesion: 0.07
Nodes (55): 4. News Cards & Typography, react, AdBanner(), DemoAd, demoAds, BottomWidgets(), BreakingTicker(), DIVISION_DISTRICTS (+47 more)

### Community 13 - "ai-providers.server.ts"
Cohesion: 0.16
Nodes (20): vitest, createLovableAiGatewayProvider(), assertTextAiAdmin(), geminiApi(), getTextAiConfiguration(), requestJson(), RequestOptions, runTextProvider() (+12 more)

### Community 14 - "news-media.server.ts"
Cohesion: 0.24
Nodes (13): base64ToBytes(), bytesToBase64(), fetchBytes(), geminiEdit(), GeminiParts, processSourceImage(), processSourceImageDetailed(), resolveAssetUrl() (+5 more)

### Community 15 - "canonicalLinks"
Cohesion: 0.29
Nodes (15): canonicalLinks(), pageSeoMeta(), Route, Route, Route, Route, Route, Route (+7 more)

### Community 16 - "admin/epaper.tsx"
Cohesion: 0.19
Nodes (23): EpaperSection(), bnDate(), bnNum(), buildEpaperPages(), EPAPER_CATEGORIES, EpaperPageData, EpaperPost, EpaperSheet() (+15 more)

### Community 17 - "compilerOptions"
Cohesion: 0.08
Nodes (23): compilerOptions, allowImportingTsExtensions, exactOptionalPropertyTypes, jsx, lib, module, moduleResolution, noEmit (+15 more)

### Community 19 - "news-generate.server.ts"
Cohesion: 0.18
Nodes (12): test(), test(), basicPrompt(), buildRelevantImagePrompt(), stripHtml(), generateNews, Article, GenerateInput (+4 more)

### Community 20 - "users.tsx"
Cohesion: 0.21
Nodes (12): createAdminFetch(), getAdminCloudClient(), ADMIN_CLOUD_FALLBACK, assertAdmin(), createUserAccount, deleteUserAccount, listUsers, ManagedUser (+4 more)

### Community 21 - "photocard.tsx"
Cohesion: 0.19
Nodes (16): Textarea, createPhotocardBlob(), DEFAULT_TEMPLATE, downloadPhotocardBlob(), drawCover(), generateAndDownloadPhotocard(), PhotocardOptions, renderPhotocard() (+8 more)

### Community 22 - "components.json"
Cohesion: 0.11
Nodes (18): aliases, components, hooks, lib, ui, utils, iconLibrary, registries (+10 more)

### Community 23 - "generateTextWithFallback"
Cohesion: 0.14
Nodes (13): extractJsonBlock(), generateTextWithFallback(), rewriteNews, RewriteInput, RewriteResult, RewriteSchema, runRewrite(), toneHint (+5 more)

### Community 24 - "@tanstack/react-start"
Cohesion: 0.23
Nodes (12): @tanstack/react-start, zod, previewSchema, createBackendFetch(), requireCloudAuth, buildPrompt(), regeneratePostImage, importWpPosts (+4 more)

### Community 25 - "news-data.ts"
Cohesion: 0.18
Nodes (19): Meta(), kalbelaImages, kbImage(), articles, banglaDate, bodyOf(), byCategory(), Category (+11 more)

### Community 26 - "class-variance-authority"
Cohesion: 0.15
Nodes (14): class-variance-authority@^0.7.1, class-variance-authority, Alert, AlertDescription, AlertTitle, alertVariants, Badge(), BadgeProps (+6 more)

### Community 27 - "posts.tsx"
Cohesion: 0.20
Nodes (12): PopoverContent, SelectContent, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger (+4 more)

### Community 28 - "menubar.tsx"
Cohesion: 0.12
Nodes (11): Menubar, MenubarCheckboxItem, MenubarContent, MenubarItem, MenubarLabel, MenubarRadioItem, MenubarSeparator, MenubarShortcut() (+3 more)

### Community 29 - "import.tsx"
Cohesion: 0.28
Nodes (14): collectCategories(), firstImageInHtml(), guessCategory(), htmlToPlainText(), metaMap(), parseWxr(), pick(), text() (+6 more)

### Community 30 - "auth.tsx"
Cohesion: 0.24
Nodes (10): Input, Label, labelVariants, AppRole, useAuth(), supabase, ProfilePage(), Route (+2 more)

### Community 31 - "SiteHeader"
Cohesion: 0.21
Nodes (20): SiteFooter(), SiteHeader(), SocialGroup, socialGroups, SocialMegaMenu(), TranslateWindow, utility, Card (+12 more)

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
Cohesion: 0.12
Nodes (26): getCategoryPostsPage, getHomeSectionPosts, getPostForPreview, getPublishedPost, pickPostFields(), { createClient }, Validate, getRelatedPosts (+18 more)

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

### Community 44 - "photocard-choice.ts"
Cohesion: 0.38
Nodes (7): guessStoryKind(), parsePhotocardClassification(), PhotocardClassification, rotateTemplate(), StoryKind, TEMPLATES_BY_KIND, classifyPhotocardStory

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

### Community 49 - "write.tsx"
Cohesion: 0.21
Nodes (13): DialogContent, DialogDescription, DialogFooter(), DialogHeader(), DialogOverlay, DialogTitle, bylineName(), DEFAULT_BYLINE (+5 more)

### Community 50 - "patch-worker-config.mjs"
Cohesion: 0.33
Nodes (4): candidates, config, flags, path

### Community 51 - "watermark.server.ts"
Cohesion: 0.36
Nodes (7): removeLogoBackground(), composite(), decodeImage(), decodePngPure(), resizeRgba(), Rgba, stampWatermark()

### Community 52 - "অটো নিউজে উৎস URL দেখানো"
Cohesion: 0.40
Nodes (4): অটো নিউজে উৎস URL দেখানো, কী পরিবর্তন হবে, কারিগরি বিবরণ, যাচাই

### Community 53 - "news-image.server.ts"
Cohesion: 0.31
Nodes (7): adminCloud, base64ToBytes(), fromCloudflare(), fromPollinations(), generateNewsImage(), ImagesResponse, NEWS_IMAGE_BUCKET

### Community 54 - "sheet.tsx"
Cohesion: 0.31
Nodes (9): SheetContent, SheetContentProps, SheetDescription, SheetFooter(), SheetHeader(), SheetOverlay, SheetTitle, sheetVariants (+1 more)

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

### Community 63 - "server.ts"
Cohesion: 0.14
Nodes (14): attachSupabaseAuth, consumeLastCapturedError(), describeError(), describeStatus(), originalConsoleError, safeStringify(), renderErrorPage(), fetch() (+6 more)

### Community 65 - "SEO রিভিউ — provatbangla.com"
Cohesion: 0.50
Nodes (3): SEO রিভিউ — provatbangla.com, গুগলে র‍্যাঙ্ক সম্পর্কে, ব্যর্থ সমস্যাগুলোর অর্থ

### Community 67 - "breadcrumb.tsx"
Cohesion: 0.25
Nodes (7): Breadcrumb, BreadcrumbEllipsis(), BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator()

### Community 68 - "navigation-menu.tsx"
Cohesion: 0.32
Nodes (7): NavigationMenu, NavigationMenuContent, NavigationMenuIndicator, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle, NavigationMenuViewport

### Community 87 - "seo.ts"
Cohesion: 0.24
Nodes (7): VideoStrip(), DEFAULT_SHARE_IMAGE, PUBLISHER_LD, SITE_LOGO, SITE_NAME, article, LiveTVPage()

## Knowledge Gaps
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `Button`, `sidebar.tsx`, `rich-text-editor.tsx`, `react`, `photocard.tsx`, `class-variance-authority`, `posts.tsx`, `menubar.tsx`, `auth.tsx`, `SiteHeader`, `__root.tsx`, `form.tsx`, `chart.tsx`, `command.tsx`, `pagination.tsx`, `drawer.tsx`, `write.tsx`, `sheet.tsx`, `scroll-area.tsx`, `breadcrumb.tsx`, `navigation-menu.tsx`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **Should `cn` be split into smaller, more focused modules?**
  _Cohesion score 0.04701962236208811 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Button`, `cn`, `cms.ts`, `dependencies`, `sidebar.tsx`, `package.json`, `rich-text-editor.tsx`, `ai-providers.server.ts`, `admin/epaper.tsx`, `users.tsx`, `photocard.tsx`, `class-variance-authority`, `posts.tsx`, `menubar.tsx`, `import.tsx`, `auth.tsx`, `SiteHeader`, `__root.tsx`, `form.tsx`, `chart.tsx`, `command.tsx`, `pagination.tsx`, `drawer.tsx`, `write.tsx`, `sheet.tsx`, `scroll-area.tsx`, `breadcrumb.tsx`, `navigation-menu.tsx`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.045068027210884355 - nodes in this community are weakly interconnected._
- **Why does `@tanstack/react-router` connect `routeTree.gen.ts` to `cms.ts`, `dependencies`, `sidebar.tsx`, `site-footer.tsx`, `package.json`, `react`, `ai-providers.server.ts`, `canonicalLinks`, `admin/epaper.tsx`, `users.tsx`, `photocard.tsx`, `news-data.ts`, `posts.tsx`, `import.tsx`, `auth.tsx`, `SiteHeader`, `__root.tsx`, `public-posts.functions.ts`, `write.tsx`, `seo.ts`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `routeTree.gen.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.032595573440643864 - nodes in this community are weakly interconnected._
- **Should `cms.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09575012800819252 - nodes in this community are weakly interconnected._