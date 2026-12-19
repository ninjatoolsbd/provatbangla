<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->
- Server code that needs privileged DB access uses `adminCloud`/`getAdminCloudClient` from `src/lib/admin-cloud-client.server.ts`, not `supabaseAdmin` — the self-hosted Cloudflare Worker has no SUPABASE_SERVICE_ROLE_KEY env, so `supabaseAdmin` throws there.
- Daily auto-news schedules call the stable published project URL with one source and one article per request, and check the persisted automation-enabled setting before dispatch; this avoids domain drift and limits per-invocation work.
- Text generation uses one fixed external queue defined in `text-ai-config.ts`, reading replacement keys only from server secrets and ignoring legacy provider overrides; this keeps manual and scheduled generation consistent. The legacy Lovable gateway adapter fails closed.
- Text AI settings expose only configured/not-configured states and admin-only tests of saved secrets, never credential values; this prevents keys from leaking through site settings or diagnostics.
- Photocard and server watermark renderers share logo alpha cleanup before resizing/compositing so legacy opaque logos cannot add white backing.
- Public homepage news lists return an empty section on backend failure, and gallery callers catch RPC transport failures; an optional section must never blank the entire homepage.
- Photocards have no fixed default: AI classifies the story (quote/breaking/general, keyword fallback) and templates rotate within that kind without repeating; keeps cards relevant and varied.
- Every route sets `staticData.sitemap` (true/false, `"exclude-subtree"` on `/admin`); `/sitemap.xml` derives static pages from the router and adds categories plus all published posts, paginated; a new route without a decision fails typecheck so nothing private leaks in.
- Public pages build canonical, og:url, the default share image and JSON-LD through `src/lib/seo.ts`; one helper keeps every page self-referencing the public domain.
- Route `validateSearch` must return no key for a default value (e.g. no `preview: false`); a defaulted key redirects the canonical URL to a query-string variant.
- News XML endpoints share public-only paginated reads and XML serialization in news-feeds modules; no-store responses keep each request fresh and query failures must never produce partial XML.
