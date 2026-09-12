# Company integration handoff

All work is in First-prototype-main. Existing 00–09 chapters remain numbered as approved.
Careers and FAQ are unnumbered editorial interludes before 09.

## Content gates

- Products: src/data/portfolio.ts is shared by Labs, portfolio and Built & Running.
  No live URLs found; no View Live links or homepage live ledger published.
  Existing AI/DevOps LIVE labels were withheld until reachable destinations are supplied.
  The supplied SaaS PRIVATE BETA label is retained.
- Jobs: src/data/careers.ts has no verified openings. Internship applications are available;
  no general job application or fabricated vacancy is published.
- Legal: src/data/legal.ts contains unapproved empty document structures.
  Contact-only routes are noindex. Add approved text and date, then set approved: true;
  update prerender indexing after company approval. No legal policy was invented.
- Portraits are mapped by filename only. cfo.png and executive-director.png are identical
  source files. Shared portrait accepted by the user for now; replacement deferred.

## Routes and hosting

Build emits index.html, portfolio/index.html, privacy/index.html, cookies/index.html,
terms/index.html, matching slashless .html files, and 404.html. Use static directory-index hosting, not a blanket
homepage rewrite. Example nginx location:

```nginx
location / { try_files $uri $uri/ =404; }
error_page 404 /404.html;
```

The host must return HTTP 404 for missing routes. Vite preview is only a local preview
and may return 200 for its SPA fallback; production HTTP status depends on hosting.
Normal document links intentionally provide native refresh/back/forward without a router.
Utility documents omit GSAP script tags in production. Their content is prerendered.
No deployment host, production origin or credentials were supplied.

## Delivery and privacy

Project and career forms share src/lib/contact.ts validation/serialization.
They prepare mailto drafts; nothing is uploaded or sent by the website. The visitor
must use an email client, attach a CV for applications, and send manually.
No tracking, analytics, cookie writes or non-essential persisted storage found.
No consent banner added. Existing Google Fonts and optional pinned GSAP CDN remain
external requests and must be covered by company-reviewed privacy wording.

## Media

Original portraits preserved. scripts/optimize-portraits.py uses existing Pillow to
produce responsive WebP derivatives (320px plus up to 640px); no runtime dependency.
Hero remains atmospheric; mobile AI Labs has a small controlled title/media overlap.
Dense DevOps, SaaS and Selected Work retain full 16:9 assigned media fields on mobile.
All existing lazy-video, offscreen pause, manual pause and reduced-motion logic is unchanged.
Known source mismatch: several supplied posters differ from their videos internally;
CSS cannot make different approved source compositions identical.

## Reproducible browser checks

scripts/company-qa.mjs uses an isolated Chrome debugging session on localhost:9232
and production preview on localhost:5180. It writes screenshots/results to the OS
temporary nepta-company-qa directory, not to production.
Run npm run build, npm run typecheck, npm run lint, git diff --check.
Physical device and live email-client delivery remain outside local browser verification.

## Validation performed

- Production build, TypeScript, ESLint and git diff --check passed.
- Chromium: homepage, portfolio, three utility routes and unknown route checked at
  320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920px; no horizontal overflow.
- Desktop/mobile screenshots reviewed for portraits, Careers, FAQ, portfolio and Labs.
- Mobile menu destinations, application focus/validation/Escape restoration, FAQ Enter
  activation, reduced-motion stills, no-JavaScript content and email draft serialization checked.
- All six Labs/Work videos played; offscreen pause checked. All 20 portrait/media asset
  URLs returned 200. Original media-loading component untouched.
- Portfolio direct navigation, refresh and browser back/forward passed.
- Initial slashless-route hydration warnings corrected with matching static HTML output
  and route-aware hydration; no application exceptions in the rerun.
- Headless Chromium blocked scripted external mailto launch without a user gesture.
  Draft links were generated correctly; actual email-client sending was not tested.
- No real product destinations were supplied, so external product verification is blocked.
