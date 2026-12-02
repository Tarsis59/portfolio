---
name: Társis Barreto · Portfolio
description: A live map of systems in production; the visitor walks the network on a night-blue field.
colors:
  night-ground: "#070b18"
  night-ground-raised: "#0b1224"
  surface-veil: "rgba(255, 255, 255, 0.04)"
  surface-veil-strong: "rgba(255, 255, 255, 0.07)"
  hairline: "rgba(148, 163, 184, 0.16)"
  signal-white: "#e6ecf7"
  slate-muted: "#94a3bf"
  structure-blue: "#2f5bff"
  flow-teal: "#0ea5a4"
  live-lime: "#b9f24a"
  ice-glow: "#7dd3fc"
  light-paper: "#f7f8fc"
  light-paper-raised: "#eef1f8"
  light-surface-veil: "rgba(15, 23, 42, 0.03)"
  light-surface-veil-strong: "rgba(15, 23, 42, 0.06)"
  light-hairline: "rgba(15, 23, 42, 0.12)"
  light-ink: "#0f172a"
  light-muted: "#475569"
  light-structure-blue: "#2346e0"
  light-flow-teal: "#0b7f7e"
  light-live-olive: "#4d7c0f"
typography:
  display:
    fontFamily: "Space Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(3rem, 10.5vw, 8.5rem)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  display-closing:
    fontFamily: "Space Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.4rem, 7vw, 5.5rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  figure:
    fontFamily: "Space Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.6rem, 5vw, 3.6rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "\"tnum\""
  headline:
    fontFamily: "Space Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline-mobile:
    fontFamily: "Space Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Space Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "Space Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
  station-label:
    fontFamily: "Space Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
  lead:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
  node-tag:
    fontFamily: "Space Grotesk, Inter, ui-sans-serif, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.025em"
  readout-mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.85rem"
    fontWeight: 400
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  gutter-mobile: "16px"
  gutter: "24px"
  wire-indent: "32px"
  section-mobile: "96px"
  section: "128px"
  heading-to-content-mobile: "48px"
  heading-to-content: "64px"
  container-max: "80rem"
components:
  button-primary:
    backgroundColor: "{colors.structure-blue}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
    height: "44px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.signal-white}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
    height: "44px"
  button-quiet:
    textColor: "{colors.slate-muted}"
    rounded: "{rounded.full}"
    padding: "10px 20px"
    height: "44px"
  nav-cv-pill:
    textColor: "{colors.signal-white}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
  nav-cv-pill-hover:
    backgroundColor: "{colors.structure-blue}"
    textColor: "#ffffff"
  chip:
    textColor: "{colors.signal-white}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  chip-selected:
    backgroundColor: "rgba(185, 242, 74, 0.10)"
    textColor: "{colors.signal-white}"
    rounded: "{rounded.full}"
    padding: "8px 16px"
    height: "44px"
  input-field:
    backgroundColor: "{colors.night-ground}"
    textColor: "{colors.signal-white}"
    rounded: "{rounded.xl}"
    padding: "12px 16px"
  station-node:
    backgroundColor: "{colors.night-ground}"
    rounded: "{rounded.full}"
    size: "11px"
  station-node-lit:
    backgroundColor: "{colors.live-lime}"
    rounded: "{rounded.full}"
    size: "11px"
  readout-panel:
    backgroundColor: "{colors.night-ground-raised}"
    rounded: "{rounded.2xl}"
  chat-bubble-user:
    backgroundColor: "{colors.structure-blue}"
    textColor: "#ffffff"
    rounded: "{rounded.2xl}"
    padding: "10px 16px"
  chat-bubble-agent:
    backgroundColor: "{colors.surface-veil-strong}"
    textColor: "{colors.signal-white}"
    rounded: "{rounded.2xl}"
    padding: "10px 16px"
---

# Design System: Társis Barreto · Portfolio

## Overview

**Creative North Star: "The Living System Map"**

The page is a network in production seen at night. A night-blue ground carries a faint grain and two soft color washes (blue high right, teal low left); on it, hairline wires connect labeled stations, and light travels along them. Every reusable element is a node, a wire or a readout: case studies are circuits whose stations light in order, the career timeline is a wire with stops, the agent demo shows its internals as a lit wire beside the chat. Rows separated by hairlines replace card grids.

Density is editorial rather than dashboard: wide sections (128px vertical rhythm on desktop), large tight Space Grotesk statements, Inter for reading at a relaxed 1.625 line height. Color is strictly functional. Blue is structure and primary action, teal is flow (wires, secondary emphasis, hover borders), lime is reserved for what is live or lit. Motion follows the same logic: things fill, light up and assemble as you scroll, and all of it collapses to the finished state under reduced motion.

Dark is the default world; the light theme is a faithful re-mapping of the same roles onto paper, with every accent darkened to keep AA contrast.

**Key Characteristics:**
- Night-blue ground with grain and two radial color washes, no flat black.
- Hairline wires (1px) with 11px round stations; lit stations go lime with a soft halo.
- Rows divided by hairlines instead of cards; bordered panels only for the chat demo.
- Pill-shaped actions with a blue under-glow; magnetic pull on fine pointers.
- 3D constellation hero (R3F) with a static poster fallback.
- Scroll-driven assembly on large screens only; reduced motion shows the finished state.

## Colors

A three-signal palette on night blue: one color each for structure, flow and live state, everything else is slate.

### Primary
- **Structure Blue** (`structure-blue`; light theme `light-structure-blue`): primary buttons, the user's chat bubbles, the TB mark, CV pill on hover, constellation nodes, the large top-right background wash, text selection (45% mix). Also the light theme's focus ring and glow.

### Secondary
- **Flow Teal** (`flow-teal`; light `light-flow-teal`): everything that moves or connects. Wire fill in case diagrams, the timeline and the agent readout; the case-spine gradient; the hero surname; hover border on ghost buttons, chips and inputs (focus border); team badge; secondary metric figure; the low-left background wash; constellation edges and dust.

### Tertiary
- **Live Lime** (`live-lime`; light `light-live-olive`): reserved for live or lit state. The availability ping in the hero, lit stations, result bullets, the selected script chip, tool-call readouts in mono, the hover tick on service rows, the GitHub contributions figure (a live number) and the constellation hub. Also the dark theme's focus ring.
- **Ice Glow** (`ice-glow`; light maps to structure blue): link hover color on text links and service titles, and the constellation's point light. Not a fill color.

### Neutral
- **Night Ground** (`night-ground`; light `light-paper`): page ground, input fill, unlit station fill.
- **Night Ground Raised** (`night-ground-raised`; light `light-paper-raised`): banded sections (Metrics, Stack, at 60%), the chat window, the locale toast.
- **Surface Veil / Strong** (`surface-veil`, `surface-veil-strong`): translucent white for agent bubbles and icon-button hover.
- **Hairline** (`hairline`; light `light-hairline`): every wire track, divider and border. Usually at 60–70% when used as a row divider.
- **Signal White** (`signal-white`; light `light-ink`): primary text.
- **Slate Muted** (`slate-muted`; light `light-muted`): secondary text, labels, nav links at rest, unhovered chips.

### Named Rules
**The Lime Is Live Rule.** Lime marks only something live, lit or selected: an active state, a finished station, a live figure, a focus ring. Never a decorative fill, never body text.

**The Three Signals Rule.** Blue builds, teal flows, lime lights. A new element takes the color of its role, not of its neighbor.

**The Darken On Paper Rule.** In the light theme every accent is replaced by its darkened twin (blue #2346e0, teal #0b7f7e, lime becomes olive #4d7c0f). Never reuse dark-theme accent hexes on the light ground.

## Typography

**Display Font:** Space Grotesk (with Inter, ui-sans-serif fallback), loaded via next/font as `--font-grotesk`
**Body Font:** Inter (with ui-sans-serif, system-ui), loaded as `--font-inter`
**Label/Mono Font:** system monospace, only for tool-call readouts

**Character:** Space Grotesk set large, semibold and tight carries every statement and every number; Inter does the reading. The pairing matches the printed CV.

### Hierarchy
- **Display** (600, clamp 3rem→8.5rem, 0.9, -0.04em): the name in the hero, surname in flow teal. One per page.
- **Display Closing** (600, clamp 2.4rem→5.5rem, 0.95, -0.04em): the contact headline that closes the page.
- **Figure** (600, clamp 2.6rem→3.6rem, 1, -0.03em, tabular numbers): metric values, counted up once on view.
- **Headline** (600, 1.875rem mobile → 3rem from sm, 1.05, -0.03em, balanced wrap, max ~48rem): section titles.
- **Title** (600, 1.5rem → 2.25rem, 1.25, -0.02em): case-study titles. **Title Small** (600, 1.25rem): sub-heads such as "for recruiters / for clients", job titles, service names.
- **Station Label** (600, 0.95rem, Space Grotesk): the name on each diagram station, with a 0.875rem muted detail line under it.
- **Lead** (400, 1.125rem, 1.625, muted, max ~42rem): section and hero supporting lines.
- **Body** (400, 1rem, 1.625, pretty wrap): problem, solution, timeline text.
- **Label** (500, 0.875rem): field labels, sub-labels in muted, nav links, button text at 0.95rem.
- **Node Tag** (500, 11px → 12px, +0.025em, Space Grotesk): floating labels on constellation nodes, in a bordered pill.

### Named Rules
**The Statements Tight Rule.** Display-family headings run negative tracking (-0.02em to -0.04em) and line heights at or under 1.05 at headline size and above. Body text never does.

**The No Kicker Rule.** Sections open on the headline itself. There are no eyebrow labels, uppercase tracked overlines or numbered prefixes anywhere in the build; do not add them.

## Layout

One centered column, max width 80rem, gutters 16px (24px from sm). Sections breathe at 96px vertical padding, 128px from sm; heading-to-content gap 48px, 64px from sm. Anchored sections carry a scroll margin of about 64–80px for the fixed 56px nav rail.

Split layouts use asymmetric fractional grids, never equal columns: 4/8 (Experience), 5/7 (Services, Contact, Projects), 7/5 (agent chat vs. readout). On large screens the left column (section title or job intro) becomes sticky at top 7rem. Below lg everything stacks.

Two sections (Metrics, Stack) sit on a raised band (night-ground-raised at 60%) bounded by hairlines top and bottom; metrics split into four columns with hairline separators on lg.

The hero is full viewport height (100svh), content anchored to the bottom-left over a gradient from the ground (62% of height) so the name always reads against the scene. The two door buttons and WhatsApp sit in one wrapping row.

Wires have a fixed geometry: the track sits at 5px from the left edge (centering an 11px node), content is indented 32px. In case diagrams the wire is vertical below lg and turns horizontal from lg, stations becoming equal columns.

## Elevation & Depth

Depth comes from light, not lift. Surfaces are flat and separated by hairlines and tonal bands; shadows exist only as colored glows that read as emitted light, plus one neutral drop shadow on the floating locale toast. The atmosphere is built by the body: two large radial washes (structure blue 22% at top right, flow teal 14% at left) over the ground, and an SVG fractal-noise grain at 6% opacity on md+ fine-pointer screens. The navbar is the only blurred glass: ground at 70% with a medium backdrop blur.

### Shadow Vocabulary
- **Action glow** (`0 14px 34px -14px var(--accent)`, hover `0 18px 44px -12px var(--accent)`): under primary pill buttons; grows on hover.
- **Mark glow** (`0 6px 20px -6px var(--accent)`): the TB monogram in the nav.
- **Live halo** (`0 0 14px var(--lime)`; 12px in the agent readout): around lit stations.
- **Ground ring** (`0 0 0 4px var(--bg)`): punches a case's station out of the spine wire behind it.
- **Toast drop** (`0 12px 40px -12px rgb(0 0 0 / 0.6)`): the locale suggestion toast only.

### Named Rules
**The Light Not Lift Rule.** A shadow is either a glow in the element's own signal color or it does not exist. No neutral card shadows.

## Shapes

Round, soft and thin. Every action and tag is a full pill (9999px); stations are 11px circles with a 2px ring; inputs use 12px corners; the two demo panels and chat bubbles use 16px, with the bubble's tail corner reduced to 6px on the speaker's side. Small interactive text targets (nav links, footer links, focus ring) use 6px. Lines are always 1px hairlines. Icons are inline SVG, 1.75 stroke, round caps and joins, 16–18px; brand marks (WhatsApp, GitHub) are filled paths from simple-icons.

## Components

### Buttons
Rounded, glowing and slightly magnetic.
- **Shape:** full pill, minimum height 44px, 10px × 20px padding, 0.95rem medium text, icon gap 8px.
- **Primary:** structure blue fill, white text, action glow. Used for the main door and every submit.
- **Hover / Focus:** glow deepens; on fine pointers the button follows the cursor (18% x, 28% y offset) with a 300ms `cubic-bezier(0.22, 1, 0.36, 1)` return. No magnetic pull on touch or reduced motion. Focus shows the global 2px outline at 3px offset in the focus color.
- **Ghost:** hairline border, ground at 40% with backdrop blur, text color; border turns flow teal on hover. The second door.
- **Quiet:** no border, muted text that brightens on hover. The WhatsApp shortcut.
- **Nav CV pill:** compact (6px × 14px, 0.875rem) hairline pill with download icon; fills structure blue with white text on hover.

### Chips
- **Style:** hairline pill, 6px × 12px (stack) or 44px-tall 8px × 16px (script picker), muted or text color.
- **State:** hover border flow teal; selected (aria-pressed) gets a lime border and lime 10% tint. Team badge is a small flow-teal outlined pill.

### Cards / Containers
There are no card grids. Content groups are **hairline rows**: border-top or divide-y at hairline 70%, 24–48px vertical padding, asymmetric internal grid. The only bordered containers are the agent demo's chat window (raised ground, 16px corners, header bar divided by a hairline) and its readout panel (hairline border, 20–24px padding).

### Inputs / Fields
- **Style:** 1px hairline border, ground fill, 12px corners, 12px × 16px padding, 1rem text, placeholder muted at 70%. Label above in 0.875rem medium, 8px gap.
- **Focus:** border shifts to flow teal.
- **Error:** border and message switch to red; first invalid field receives focus; message linked by aria-describedby.

### Navigation
A thin fixed top rail, 56px tall, ground at 70% with backdrop blur and a hairline bottom border. Left: the TB monogram (32px blue rounded square with mark glow) and the name from sm. Center (md+): anchor links in muted 0.875rem, brightening to text on hover. Right: language switch, theme toggle (36px round icon button, sun/moon), CV pill. Below md the anchor list is hidden; the rail keeps mark, language, theme and CV.

### Wire and Stations (signature)
The system's core device. A 1px hairline track carries a flow-teal fill whose length follows progress (`--fill` 0..1, 700ms ease-out). Stations are 11px circles: unlit is a hairline ring on ground with its text at 35% opacity shifted 6px down; lit is solid lime with a live halo and the text settles in. In a case diagram, stations light in order as the section scrolls (pinned) and the wire fills to the last lit station. The cases spine is a vertical wire running from above the section through every case, each case title marked by a flow-teal ring station punched out with a ground ring. The timeline and agent readout reuse the same track; the readout wire grows top-down (900ms) every time the agent replies, with lime stations for tool, data and rule.

### Constellation Hero (signature)
A React Three Fiber scene fills the hero: blue emissive nodes with faint halos, a larger lime hub, flow-teal edges at 50% opacity with pulses traveling along them, teal dust, an ice-glow point light. Node tags float as HTML pills (node-tag type, hairline border, ground at 75% with blur). The group eases toward the pointer and gently sways; scroll pulls the camera in and up. The canvas mounts only on capable devices, after idle, without reduced motion; it stops rendering when offscreen and caps DPR at 1.75. Otherwise a static poster image shows the same constellation.

### Readouts and Figures
Metric figures count up once (1.4s, quartic ease-out) when 60% visible, rendered server-side at their final value. The agent chat uses user bubbles in structure blue (right) and agent bubbles in veil (left), a three-dot typing indicator, and a scripted-demo disclaimer above.

### Motion
- Easing everywhere: `cubic-bezier(0.22, 1, 0.36, 1)`; durations 300ms (controls), 500ms (station state), 700ms (wire fill, poster fade), 900ms (wire grow).
- GSAP ScrollTrigger pins each case for 110% of a viewport only at min-width 1024px; below that, every station is shown lit.
- Lenis smooth scroll only on fine pointers without reduced motion; touch keeps native scrolling.
- Under prefers-reduced-motion: no 3D, no Lenis, no pins, no magnetic pull, no counting, animations and transitions cut to 0.01ms; every diagram renders in its finished state.
- Page navigations use cross-document view transitions.

## Do's and Don'ts

### Do:
- **Do** express sequences as a wire with 11px stations (track at 5px, content indented 32px), filling in flow teal and lighting stations in lime.
- **Do** separate content with hairline rows and asymmetric fractional grids (4/8, 5/7, 7/5).
- **Do** use full-pill actions at least 44px tall; primary in structure blue with the action glow.
- **Do** set statements in Space Grotesk 600 with negative tracking, and reading text in Inter at 1.625 line height.
- **Do** keep lime for live, lit, selected or focused states and live figures.
- **Do** gate scroll pins to lg, smooth scroll to fine pointers, and render the finished state under reduced motion.
- **Do** give every 3D or animated visual a static fallback that carries the same content.

### Don't:
- **Don't** build grids of equal cards; the only bordered panels are the chat demo's window and readout.
- **Don't** use lime as a decorative fill, background band or body text color.
- **Don't** add eyebrow labels, uppercase tracked overlines or section numbers above headlines.
- **Don't** use neutral drop shadows on content; depth is glow, tone and hairlines.
- **Don't** reuse dark-theme accent hexes in the light theme.
- **Don't** use emoji or text glyphs as icons; icons are inline SVG at 1.75 stroke.
