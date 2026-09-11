# Final integration — First-prototype-main

## Completed

- Integrated CONTENT.md into the final 00–09 one-page sequence.
- Added editorial Direction (Vision/Mission), four role-first Leadership records,
  and the validated project brief form. No names or commercial claims invented.
- Replaced the old simulated console with the canonical five connected system strata.
- Completed seven capabilities; keyboard/focus/pointer selection on desktop and
  a complete static editorial list on mobile. The old FULL SPECTRUM copy is gone.
- Selected Systems uses background media on desktop and content/media/focus ordering
  on mobile. Labs uses recognizable 16:9 film compositions rather than narrow crops.
- Preserved the hero asset, mask, blend, warmth and NEPTA/BOLT composition;
  integrated canonical copy and removed unsupported founding/location metadata.
- Added shared source-on-approach media lifecycle, hidden-tab/offscreen pause,
  reduced-motion posters, manual pause and playback-error fallback.
- Traced logo.png to real SVG paths; preserved the source PNG and existing nav wordmark.
- Added static prerendering and hydration. No-JavaScript output contains every section;
  direct contact replaces the enhanced form in that mode.
- Added metadata, centralized anchors and scoped GSAP cleanup/matchMedia behavior.
- Removed unused ExecutionRail, EngineeringStandardSection and execution.css;
  removed their orphan CSS and obsolete capability diagrams. Removed unused
  Framer Motion and React Router dependencies. No dependencies or CDN added.

## Files / implementation boundaries

- App.tsx, main.tsx, index.html: final order, navigation, hydration and document metadata.
- Section components: SystemArchitectureSection, DirectionSection, OwnershipSection,
  CapabilitiesSection, SelectedWorkSection, LabsSection, HowWeWorkSection,
  LeadershipSection, FinalCtaSection, SiteFooter.
- LabsMedia; hooks/useReducedMotion and usePageMotion; lib/navigation and motion.
- styles/integration.css; orphan-rule cleanup in phase3.css, phase5.css, ceo-polish.css.
- public/media/logo/logo.svg; original raster/video assets are unchanged.
- package.json / package-lock.json, README.md and scripts for prerendering and QA.

## Verification and limits

Browser checks use local Chromium with desktop/mobile viewport and touch emulation.
Viewports: 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 pixels.
Screenshots include all sections and all six Labs/Work media at desktop, tablet
and mobile. Interaction checks cover keyboard, touch navigation, form errors and
encoded email handoff, all six playback paths, offscreen pause, manual pause,
reduced motion, identical poster/video bounds and blocked-video fallback.
The logo was compared at 24, 48, 96 and 500px. No live email was sent.

Validation commands: npm run build, npm run typecheck, npm run lint, git diff --check.
Build output is a prerendered static dist directory, not a deployed website.
Browser QA output is stored in the OS temporary neptabolt-main-qa directory.
Removed original components remain recoverable through Git and the temporary baseline copy.

## Intentional limitations

- No backend was supplied. The form prepares an email and explicitly does not claim
  receipt. Sending requires the visitor's email application; direct contact remains visible.
- Several supplied Labs JPEGs show different geometry from their MP4s. Dimensions,
  grading and masks match, but identical imagery requires revised approved posters.
- A verified production origin is needed for canonical/absolute social URLs.
  No deployment target or credentials were supplied; no external deployment performed.
- Physical iOS/Android devices, Safari, Firefox and live email-client delivery were
  not tested. Local browser checks are not a field-performance or full WCAG certification.
- Existing fonts and optional GSAP use external hosts. Static content, fallback fonts,
  poster presentation and anchor navigation remain available without GSAP.
