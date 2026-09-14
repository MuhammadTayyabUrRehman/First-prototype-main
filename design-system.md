NEPTABOLT — Website Design System
1. Design thesis

Aesthetic:
Luxury Industrial × Editorial × Enterprise Engineering

The site should feel like a combination of:

premium engineering consultancy
industrial product campaign
architectural editorial
technical control system
restrained cinematic experience

The key contrast is:

Raw material + precise engineering

Obsidian, mineral surfaces, grain and cinematic imagery provide the raw/material side. Grids, mono typography, rules, system diagrams and exact alignment provide engineering precision.

Avoid conventional SaaS aesthetics entirely.

2. Core color system
Obsidian environment
--obsidian: #111110;
--obsidian-soft: #171715;
--carbon: #242422;
--graphite: #343431;

Primary dark background:

background: #111110;

Never use absolute #000000 as the main background.

Warm mineral environment
--mineral-100: #EEECE6;
--mineral-200: #E7E4DD;
--mineral-300: #D8D4CB;
--mineral-muted: #A6A49E;

The light environment should feel like warm architectural paper/stone, not pure white.

Ember
--ember: #DF5B23;
--ember-bright: #E05A22;

Ember is the only meaningful accent.

Use it for:

active execution paths
micro-indicators
small rules
CTA details
status markers
occasional energy/light contamination

Never flood entire sections with orange.

Target roughly:

90–95% neutrals / 5–10% accent at most.

Dark-mode typography
--text-primary: #EEECE6;
--text-secondary: #BBB9B3;
--text-muted: #898781;
3. Typography

Three-family system.

Space Grotesk — architectural voice

Use for:

H1
section statements
product names
case-study titles
giant background typography
CTA statement
font-family: "Space Grotesk", sans-serif;
font-weight: 500 / 600;
letter-spacing: -0.04em to -0.08em;

Large typography should be tight, geometric and unapologetically oversized.

Example:

font-size: clamp(56px, 7vw, 120px);
line-height: .88;
letter-spacing: -.065em;

Do not use generic 48px/1.2 SaaS headings.

Manrope — human/readable layer

Use for:

descriptions
paragraphs
explanatory content
font-family: "Manrope", sans-serif;
font-weight: 400 / 500;
line-height: 1.6–1.8;
letter-spacing: -0.01em;

Typical desktop body:

font-size: 14px–17px;
DM Mono — engineering layer

Use for:

03 / SYSTEM ARCHITECTURE
status
coordinates
indices
technical labels
metadata
product states
navigation
font-family: "DM Mono", monospace;
font-size: 9px–11px;
font-weight: 500;
letter-spacing: .06em–.11em;
text-transform: uppercase;

This is what gives the site its technical instrumentation character.

4. Hierarchy

Every section follows the same conceptual hierarchy:

L0 — ENVIRONMENT
     material / image / video / grain

L1 — SECTION INDEX
     05 / NEPTABOLT LABS

L2 — EDITORIAL STATEMENT
     STOP REBUILDING
     THE FOUNDATION.

L3 — PRIMARY SUBJECT
     DEVOPS ACCELERATOR

L4 — EXPLANATION
     readable Manrope copy

L5 — TECHNICAL METADATA
     LIVE / TERRAFORM / KUBERNETES / CI/CD

L6 — DECORATIVE SYSTEM
     rules / grids / grain / coordinates

L6 must never compete with L2–L4.

That rule prevents the site from becoming generic sci-fi UI.

5. Layout system

Use asymmetric editorial compositions rather than centered SaaS containers.

Desktop content:

padding-inline: clamp(24px, 8.3vw, 142px);

Utility/nav boundaries:

padding-inline: clamp(22px, 4.2vw, 72px);

Use:

oversized whitespace
strong left alignment
intentional off-center imagery
overlapping layers
cropped typography
occasional full-bleed media

Avoid repetitive:

[ CARD ][ CARD ][ CARD ]
[ CARD ][ CARD ][ CARD ]

Each major section should have its own composition while sharing the same typography/material system.

6. Section rhythm

The site intentionally alternates environments:

01 HERO
OBSIDIAN / CINEMATIC
        ↓
02 OWNERSHIP
MINERAL / EDITORIAL
        ↓
03 SYSTEM ARCHITECTURE
OBSIDIAN / TECHNICAL
        ↓
04 CAPABILITIES
MINERAL / ANALYTICAL
        ↓
05 LABS
OBSIDIAN / CINEMATIC
        ↓
06 SELECTED WORK
MINERAL / EDITORIAL
        ↓
07 HOW WE WORK
OBSIDIAN / STRUCTURAL
        ↓
08 ENGINEERING STANDARD
MINERAL / MANIFESTO
        ↓
09 START
OBSIDIAN / MONUMENTAL

This creates the site's fundamental rhythm:

dark → light → dark → light

without every section needing another visual gimmick.

7. Cinematic media

Generated imagery should share one art direction:

machined graphite + obsidian + smoked glass + mineral surfaces + ember energy

Avoid:

blue AI imagery
purple neon
cyberpunk
holographic brains
stock people
generic server racks
excessive particles
floating dashboards

Media should look like physical manifestations of software architecture.

8. Section 05 signature treatment

Labs gets its own special treatment:

Cinematic Media Bleed + Translucent Editorial Scrim

Architecture:

OBSIDIAN ENVIRONMENT

       CINEMATIC VIDEO
    ╱                  ╲
soft environmental edge bleed

      GIANT GHOST TYPE

   translucent local scrim

 PRODUCT NAME
 Description
 Technical metadata

The video should feel like it emerges from the background, rather than sitting inside a rectangle.

Use environmental edge masks:

mask-image:
  radial-gradient(
    ellipse at center,
    #000 55%,
    rgba(0,0,0,.85) 70%,
    transparent 100%
  );

Tune based on the asset.

Scrim

Use only behind areas requiring contrast:

background: rgba(17,17,16,.35);
backdrop-filter: blur(8px);

Prefer gradient-shaped/asymmetric scrims over obvious glass rectangles.

Main text stays readable.

Decorative typography can use:

color: rgba(238,236,230,.12);
9. Grain and material

The website should never feel digitally sterile.

Use extremely subtle monochromatic grain across cinematic environments:

opacity: .03–.08;
mix-blend-mode: soft-light;
pointer-events: none;

Grain should be almost subconscious.

Combine with faint:

atmospheric haze
mineral gradients
edge falloff
1px architectural rules

Never add animated TV noise.

10. Borders and geometry

Border language:

1px solid rgba(238,236,230,.08);

Light sections:

1px solid rgba(17,17,16,.12);

Geometry should generally be:

square / architectural / precise.

Avoid ubiquitous:

border-radius: 24px;

Most major elements should use:

border-radius: 0–4px;

Rounded elements should be exceptional, not the default.

11. Buttons

Primary CTA:

START A PROJECT ↗

Style:

warm mineral background
obsidian text
DM Mono
compact
almost square
precise padding

Example:

background: #E7E4DD;
color: #161615;

font: 500 10px/1 "DM Mono";
letter-spacing: .09em;
text-transform: uppercase;

padding: 15px 17px;

Secondary CTAs should often be text + rule, rather than another button.

12. Motion language

Motion should communicate one of three things:

Physical

Hero rock / cinematic material.

Slow, heavy, subtle.

System

Architecture/execution traces.

Precise, directional, controlled.

Editorial

Text/section transitions.

Quiet opacity + translation.

Recommended easing character:

cubic-bezier(.22, 1, .36, 1)

Typical durations:

UI interaction       200–400ms
Editorial reveal     500–900ms
System execution     700–1600ms
Ambient CGI          5–15s

Never use:

bounce
elastic motion
excessive springs
random parallax
every-element-on-scroll animation
13. Navigation

Fixed navigation.

Three conceptual regions:

NEPTABOLT.       SOLUTIONS  PRODUCTS  WORK  ABOUT       START A PROJECT ↗

Navigation typography:

DM Mono / ~10px / uppercase / tracking

Transparent over initial hero.

After scroll:

background: rgba(23,23,21,.78);
backdrop-filter: blur(14px) saturate(80%);
border-bottom: 1px solid rgba(227,222,211,.12);

Navbar theme responds to light/dark sections.

14. Responsive philosophy

Do not shrink desktop.

Recompose it.

Desktop:

editorial asymmetry
overlaps
horizontal architecture
cinematic media

Mobile:

strong vertical hierarchy
full-width media
vertical system traces
natural content height
reduced overlaps

Large heading example:

font-size: clamp(48px, 6.25vw, 106px);

System diagrams that are horizontal on desktop should become vertical processes on mobile.

Avoid giant sticky sections on mobile.

15. Brand imagery formula

For future generated visuals, keep this formula consistent:

SUBJECT
precision-engineered representation of the software concept

MATERIAL
obsidian + graphite + smoked glass + machined metal

LIGHT
soft architectural lighting

ACCENT
restrained molten ember

CAMERA
premium industrial product photography

BACKGROUND
deep architectural darkness

COMPOSITION
large subject + intentional negative space

MOOD
controlled / expensive / engineered / private

This is the visual DNA.

16. Things that immediately break the design

Never introduce:

generic SaaS cards
excessive rounded corners
purple/blue AI gradients
glassmorphism everywhere
generic stock imagery
huge glowing blobs
floating dashboard screenshots
icon grids
pill overload
fake metrics
random terminal code
excessive orange
pure white backgrounds
pure black backgrounds
generic Inter-only typography
meaningless technical diagrams
animation without semantic purpose