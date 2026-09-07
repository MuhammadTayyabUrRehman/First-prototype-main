# AGENTS.md — NEPTABOLT Website

## 0. Operating Contract

This repository is an existing NEPTABOLT website, not a greenfield demo.

Codex is the **execution engine**. The user/brand-planning layer defines design intent, section architecture, motion direction, copy constraints, and acceptance criteria. Your job is to inspect the real repository, preserve approved work, implement the requested delta, verify it, and report accurately.

**Priority order when instructions conflict:**

1. Preserve approved working sections.
2. Preserve factual/content integrity.
3. Preserve accessibility and responsive usability.
4. Preserve the established NEPTABOLT visual system.
5. Preserve performance and maintainability.
6. Add spectacle only when it improves the experience.

Never redesign successful sections just because you prefer another implementation.

---

## 1. Project Identity

NEPTABOLT is presented as a premium enterprise engineering/technology brand.

Core brand idea:

> Powerful technology without dependency.

Primary strategic narrative:

- client ownership
- source-code handover
- infrastructure control
- technical documentation
- maintainable and transferable systems
- engineering depth from intelligence through infrastructure

The site must feel like a bespoke enterprise technology identity, not a generic software-agency or SaaS landing page.

---

## 2. Known Stack / Repository Baseline

Current implementation is based on:

- Vite
- React
- TypeScript
- CSS
- Tailwind CSS is imported in the global stylesheet, but the approved visual system is primarily expressed through custom semantic CSS
- Lucide React icons
- static assets in `public/`

Known entry files:

- `index.html`
- `src/main.tsx`
- `src/App.tsx`
- `src/index.css`
- `src/App.css` may be empty
- `public/obsidian-hero.png`

Before each substantial change, inspect the actual repository and `package.json`. Do not assume scripts or dependencies that are not present.

Use the repository's existing package manager and scripts.

---

## 3. Source-of-Truth Hierarchy

Use this order:

1. Current approved rendered UI.
2. Existing code and design tokens.
3. Latest explicit phase/refinement prompt.
4. This file.
5. Generic frontend conventions.

If a new prompt asks for a continuation, **inherit the existing visual grammar instead of restyling earlier work**.

Phase 1 hero direction is approved.

Phase 2 ownership/system-architecture direction is approved in principle and should be refined rather than replaced unless explicitly instructed.

---

## 4. Phase 1 — Protected Visual DNA

Do not materially redesign the approved hero/navbar unless explicitly asked.

Established hero elements include:

- NEPTABOLT wordmark
- minimal fixed navigation
- oversized `NEPTA` background typography
- oversized `BOLT` foreground typography
- obsidian geological hero artwork
- restrained ember energy
- technical metadata
- atmospheric grain
- subtle parallax / massive-object motion
- asymmetrical editorial composition
- warm off-white typography on deep obsidian

Approved hero asset:

`/obsidian-hero.png`

Important copy remains HTML and must never be baked into raster/video assets.

The hero media wrapper should remain capable of later swapping the still asset for optimized WebM/MP4 without redesigning the layout.

---

## 5. Brand Design Tokens

The repository's actual current values win, but the established family is:

### Core environment

- Obsidian base: approximately `#111110`
- Warm white: approximately `#EEECE6`
- Primary display white: approximately `#EFEDE7`
- Muted mineral text: approximately `#C6C4BF`
- Carbon / graphite: dark neutral family
- Ember: approximately `#DF5B23` / `#E05A22`

### Typography

- Display: **Space Grotesk**
- Body: **Manrope**
- Technical metadata: **DM Mono**

Do not introduce unrelated typefaces without explicit approval.

### Color semantics

Ember orange is **energy / activation / intelligence**, not a general decoration color.

Keep it restrained.

Never turn the site into an orange theme.

---

## 6. Visual Language

NEPTABOLT visual vocabulary:

- obsidian
- graphite
- warm mineral/platinum
- geological material
- editorial typography
- technical metadata
- fine architectural rules
- large negative space
- controlled asymmetry
- precision geometry
- subtle atmospheric texture
- premium physical motion
- engineered depth

Emotional anchors:

- PRECISION
- OWNERSHIP
- INTELLIGENCE
- PERMANENCE
- SCALE
- CONTROL

The site should feel expensive because of composition, typography, restraint, material, pacing, and detail — not because of excessive visual effects.

---

## 7. Forbidden Design Drift

Reject and redesign any new UI that resembles:

- generic Tailwind SaaS landing pages
- purple/blue AI startups
- crypto/Web3 interfaces
- giant Bento grids
- three identical feature cards
- giant rounded rectangles everywhere
- excessive glassmorphism
- floating dashboard mockups
- colourful icon grids
- generic robot/brain AI imagery
- neon HUDs
- gradient blobs
- random particles
- stock programmers
- gratuitous 3D
- template-agency portfolio layouts

Do not solve every section with cards.

Typography and layout are allowed to become the interface.

---

## 8. Motion System

Motion must obey physical hierarchy.

### Massive / cinematic objects
Slow, heavy, restrained.

### Interface responses
Fast, precise, controlled.

### Editorial reveals
Deliberate and minimal.

### Technical systems
Assemble with engineered logic.

Preferred mechanisms:

- transform
- opacity
- clip/mask
- subtle line growth
- small-depth parallax

Avoid:

- bounce
- cartoon springs
- large arbitrary rotations
- excessive stagger
- every-letter animation
- cursor chasing
- scroll hijacking
- hundreds-of-pixels motion without a reason

Respect `prefers-reduced-motion`.

Do not add a large motion dependency unless the current stack genuinely cannot implement the requested behavior.

---

## 9. Phase 2 Visual Continuity

Phase 2 establishes a deliberate rhythm:

### Ownership manifesto
Dark hero -> warm mineral editorial environment.

Key idea:

> Built to hand over.

Primary interactive concepts:

- CODE
- INFRASTRUCTURE
- DOCUMENTATION

These must remain architectural/editorial interactions, not feature cards.

### Engineering stack
Warm mineral -> deep obsidian technical environment.

Narrative:

> From intelligence to infrastructure.

Five system strata:

1. Intelligence
2. Experience
3. Application
4. Data
5. Infrastructure

The five layers must read as **one engineered system**, not five unrelated boxes.

Final ownership statement:

> AND YOU OWN ALL OF IT.

Preserve this visual/narrative continuity when extending later sections.

---

## 10. Navigation Behavior

The fixed navigation is part of the visual system.

Do not rebuild it casually.

When future sections use substantially different light/dark backgrounds, section-aware nav theming is permitted if explicitly required, but transitions must remain restrained and readable.

Never use a giant rounded nav pill.

---

## 11. Graphics / Video Asset Rules

Generated visual assets are art-directed outside Codex and then integrated by Codex.

Do not invent important CGI assets autonomously unless explicitly instructed.

When integrating supplied assets:

- preserve their approved composition
- do not bake essential text into media
- provide sensible responsive treatment
- reserve layout space to avoid CLS
- optimize loading appropriately
- use poster fallbacks for video
- do not block initial interaction on decorative media

For image-to-video hero work, the still composition is the visual source of truth.

---

## 12. Responsive Design Contract

Desktop can be cinematic and architectural.

Tablet should reduce depth/complexity while preserving hierarchy.

Mobile must be **recomposed**, not mechanically scaled down.

Requirements:

- no hover-only functionality
- no inaccessible oversized copy
- no accidental horizontal overflow from essential content
- large decorative typography may crop intentionally
- touch targets remain usable
- heavy pointer/parallax effects are disabled or reduced
- semantic content remains readable without animation

---

## 13. Accessibility

Every interactive element must work with:

- keyboard navigation
- visible focus states
- semantic HTML
- touch/mobile interaction

Hover behavior must have focus/click equivalents.

Maintain adequate contrast.

Decorative media should not add noisy screen-reader content.

Respect reduced-motion preferences.

Do not sacrifice accessibility for art direction.

---

## 14. Content Integrity

Never invent:

- client names
- client logos
- testimonials
- revenue
- ROI
- employee counts
- awards
- certifications
- partnerships
- office locations
- founding dates
- performance metrics

If a factual claim is not provided or verified, omit it or mark it for confirmation.

Treat unexplained coordinates, dates, “since ####” claims, and similar decorative metadata as factual claims unless explicitly declared fictional.

---

## 15. Code / Architecture Rules

### Before editing

Inspect:

- `package.json`
- relevant components
- relevant styles
- existing dependencies
- existing responsive rules
- current browser behavior

### During editing

- make scoped diffs
- preserve approved class names where practical
- do not refactor unrelated working code
- avoid monolithic `App.tsx` growth
- create section components when a section has its own state/behavior
- keep state local unless shared state is truly required
- do not add global state libraries for page interactions
- prefer semantic class names over utility soup when matching the current design system
- reuse existing primitives/tokens before introducing new ones

### Dependencies

Before adding a dependency:

1. confirm it is not already installed
2. confirm native React/CSS/browser APIs are insufficient
3. justify the dependency
4. avoid large packages for one micro-interaction

---

## 16. Vibe-Code Discipline

Move fast without becoming careless.

Preferred workflow:

1. Inspect the current implementation.
2. Understand the exact visual/behavioral invariant.
3. Implement the smallest coherent slice.
4. Run it.
5. Compare against the approved section.
6. Fix visual and behavioral regressions immediately.
7. Only then continue.

Do not perform speculative architectural rewrites during design iteration.

Do not abstract code before the repeated pattern is real.

Do not “clean up” approved weirdness if that weirdness is what makes the design distinctive.

The target is **high-fidelity intentionality with production-grade fundamentals**.

---

## 17. Export / Tooling Hygiene

If Design Arena / Agon preview instrumentation still exists in production `index.html`, remove preview-only code such as:

- arena recorder
- rrweb recording loader
- arena page-view telemetry
- element picker/editor injection

Keep the normal Vite document shell, metadata, root mount, favicon, and module entry.

Do not reintroduce editor-only instrumentation later.

---

## 18. Performance

Luxury does not justify a slow site.

Prefer:

- transform/opacity animations
- lazy-loaded below-fold media
- optimized raster formats
- responsive images
- poster frames
- compressed WebM/MP4
- progressive enhancement
- clean listener/observer teardown

Avoid:

- several simultaneously preloaded heavy videos
- decorative JavaScript on the critical path
- unnecessary main-thread animation
- CLS from media
- expensive always-on pointer work on mobile

---

## 19. Verification Contract

After each requested implementation:

1. run the repository's available production build
2. run typecheck/lint if configured
3. fix errors introduced by the change
4. inspect console warnings when practical
5. verify desktop behavior
6. verify mobile behavior
7. verify keyboard interaction
8. verify reduced-motion behavior for animated sections
9. inspect the diff for accidental changes to approved sections

Never claim a command passed unless it actually ran.

---

## 20. Phase Boundary Discipline

Only implement the phase/refinement explicitly requested.

Do not pre-build later homepage sections because they seem obvious.

Do not add placeholder content for future phases unless requested.

Do not redesign earlier sections while implementing later ones unless the prompt explicitly calls for a cross-section correction.

---

## 21. Completion Report

After implementation, report only:

- files changed
- components/behaviors added
- dependencies added (or `none`)
- validation commands and results
- intentional deviations
- remaining known issues

Do not replace implementation with a tutorial or long explanation.
