# NEPTABOLT

One-page enterprise engineering website. This working project is **First-prototype-main**.
Read AGENTS.md for implementation constraints and CONTENT.md for canonical copy.

## Local development

Node 22.12+ (verified with Node 24), npm.

- `npm ci`
- `npm run dev`
- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `npm run preview`

The build runs TypeScript, Vite, then prerenders the actual React tree into
`dist/index.html`. Deploy the contents of `dist/` to a static host at its root.
No application server or additional routes are required. The production page
contains full HTML without JavaScript; hydration enables the interactions.
Development uses Vite's normal client rendering.

## Architecture

00 Hero → 01 System → 02 Direction → 03 Ownership → 04 Capabilities →
05 Selected Systems → 06 Labs → 07 Delivery → 08 Leadership → 09 Contact → Footer.

Custom CSS retains Space Grotesk, Manrope and DM Mono with obsidian/mineral surfaces.
`integration.css` contains the final responsive composition layer.
The existing version-pinned GSAP/ScrollTrigger CDN is optional progressive enhancement;
content and navigation do not depend on it. Access and cleanup are centralized.
No WebGL, new UI framework or runtime server was added.

## Media and logo

`LabsMedia` shares poster-first rendering, near-viewport source attachment,
offscreen/background-tab pause, error fallback and reduced-motion stills.
The footer also offers a manual video-pause control.
Original CGI files are preserved. Some supplied Labs JPEGs depict a different
composition from their MP4s: wrapper dimensions/grade match, but the imagery itself
cannot be identical without revised approved posters.

`public/media/logo/logo.svg` is a genuine two-color contour trace, not a bitmap
wrapper. The original PNG is retained. The tracing helper requires Python/OpenCV
only if regenerating the SVG; it is not part of install, build or runtime.
The existing navigation wordmark and hero masks are preserved.

## Contact / deployment configuration

No submission backend or email service was present. The validated project form
opens an encoded email draft to info@neptabolt.com. It explicitly reports
**prepared, not sent**, retains the brief, and offers a retry link and direct contact.
An installed email application is required. With JavaScript disabled, direct
email/telephone links remain available. No personal information is posted to a server
or stored by the application.

Set a verified deployment origin before adding a canonical URL, og:url and an
absolute og:image URL. No domain, endpoint, deployment account or credentials
were invented. Existing web fonts and the GSAP CDN need network access; the
page retains readable font fallbacks and a static composition without them.

## Browser checks

`scripts/qa.mjs` and `scripts/browser-check.mjs` use Chrome DevTools on localhost
port 9232. They require a locally running preview on 5179 (or QA_URL).
Screenshots and reports go to the OS temporary directory, not the build.
Checks cover 320–1920px viewports. See INTEGRATION-NOTES.md for findings and limits.
