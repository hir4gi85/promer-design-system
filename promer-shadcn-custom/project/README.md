# Promer — AI Ad Creatives

> Turn any product URL into winning static and video ad creatives at scale.

**Status:** Live with active users
**Stack:** Next.js / React · Shadcn/UI · Tailwind CSS · AI/LLM (OpenAI / Anthropic)

---

## Product context

Promer is an AI-native SaaS application for e-commerce merchants and performance marketers. A user pastes a product page URL — Promer extracts the product data, analyzes the market, and generates ready-to-publish static and video ads aligned with the brand's identity and proven ad formats.

The design language is a shadcn/ui-based creative workspace that blends utility-first clarity (ElevenLabs-style sidebar + playground structure) with vibrant, product-forward energy (gradient accents on AI/generation moments, floating product cards, sparkle decor).

### Target users

| User type | Primary goal |
|-----------|-------------|
| Shopify merchants | Launch product ads quickly without a designer |
| E-commerce sellers | Scale ad production across multiple products |
| Performance marketers | Maximize ROAS through rapid creative iteration |
| Non-designers | Produce professional-grade creatives without design skills |

### Core principles

These govern every design and product decision. Claude must apply them when generating UI for any module.

**1. Speed over perfection.** Users prioritize launching fast. Every flow should minimize steps, reduce friction, and default to sensible choices. No unnecessary configuration screens.

**2. Outcome over aesthetics.** The product exists to produce winning ads — not beautiful interfaces. UI should serve clarity and action, not visual expression.

**3. Reusability.** Assets, brand settings, and past creatives should be discoverable and reusable. Never make the user start from zero if they've done the work before.

**4. Data-informed creativity.** Every creative decision should be grounded in what works — competitor ads, proven formats, real performance signals. The product surfaces insight, not just generation.

---

## Sources

- **Figma file** — `Shadcn_Thutest.fig` (mounted as VFS). 87 pages covering a full shadcn/ui kit: Typography, Theming, Spacing, Responsive, Icons, Images, Buttons, Forms, Selection, Navigation, Data-Display, Charts, Feedback.
- **Uploads** (see `assets/`)
  - `logo-promer.png` — Promer brand mark (P + sparkle)
  - `promer-homepage.png` — hero / ads landing reference
  - `promer-creation-method.png` — Ad Clone / Concept / Prompt creation flow
  - `elevenlabs-reference.png` — sidebar + workspace layout reference

---

## Files in this system

| File | Purpose |
|---|---|
| `colors_and_type.css` | All CSS variables — zinc scale, semantic tokens, gradients, type scale, shadows, radii. **Start here.** |
| `assets/` | Logos, brand reference screenshots, product imagery |
| `fonts/` | Inter, Inter Display, Instrument Serif, JetBrains Mono — all weights |
| `preview/` | Small HTML cards previewed in the Design System tab |
| `ui_kits/navigation/sidebar-nav/` | **SidebarNav** — reusable 80px icon-only left rail |
| `ui_kits/templates/static-ads-method-selection/` | **StaticAdsMethodSelection** — 3-card method picker page |
| `ui_kits/templates/video-ads-method-selection/` | **VideoAdsMethodSelection** — 5-card method picker page |
| `SKILL.md` | Agent-Skills-compatible entry point |
| `README.md` | This file — product spec + visual spec for Claude |

---

## Product modules

### 🏠 Home

**Purpose:** Central hub. Surfaces key actions and quick entry points into ad creation.

The Home screen is a dashboard — not a landing page. It should immediately answer: *"What should I do next?"*

Design intent: High scannability. Users should orient and act within 5 seconds.

---

### 🖼️ Static Ads

**Purpose:** Generate high-converting image-based ad creatives at scale.

Core revenue module. Users generate multiple ad variations optimized for paid media channels (Meta, TikTok, Google Display).

Design intent: Emphasize throughput. The user should feel like a creative machine, not an editor.

**Existing UI kit:** `ui_kits/templates/static-ads-method-selection/` — 3-card method picker (Ad Clone, Ad Concept, Ad Prompt). Cards are data-driven via `STATIC_AD_METHODS` array. Sparkle decorations and bg texture included. Built from `creation page.fig → Static-ad`.

---

### 🎬 Video Ads

**Purpose:** Generate UGC-style and performance-driven video ads ready for publishing.

Supports scene-based composition, script generation, and format variants based on proven ad structures (hook → problem → solution → CTA).

Design intent: Make video feel as fast as static. Abstract technical complexity behind clean, opinionated defaults.

**Existing UI kit:** `ui_kits/templates/video-ads-method-selection/` — 5-card method picker (9:16 thumbnails, no-wrap), `comingSoon` badge support, data-driven. Built from `creation page.fig → Video-ads`.

---

### 📚 Ad Library

**Purpose:** Discovery engine for ad inspiration tailored to the user's product.

Key UI patterns: search and filter (by product, industry, format, platform, style, objective, seasonal...), card grid with ad preview and performance signals, "Clone ad" CTA that pre-fills generation settings, save/bookmark for later reference.

Design intent: Feel like a performance marketer's swipe file — not a generic stock media library.

---

### 🔍 Ad Spy

**Purpose:** Competitive intelligence tool. Analyze competitor ads and extract market insights.

Design intent: Feel like professional intel, not a scraper. Present data with editorial framing — "what's working."

---

### 📁 My Ads

**Purpose:** Management layer for all generated creatives.

Design intent: Users should be able to find any ad they've made in under 10 seconds.

---

### 📦 Products

**Purpose:** Product catalog and asset management. The foundational input layer for ad generation.

Design intent: Minimize manual entry. URL import should do 90% of the work.

---

### 🎨 Brand Kit

**Purpose:** Brand identity and guideline storage. Ensures consistency across all generated creatives.

Design intent: Lightweight brand brief, not a full guidelines tool. A user should complete setup in under 3 minutes.

---

## Navigation structure

```
Sidebar (persistent, 80px icon-only left rail)
├── Home
├── Static Ads
├── Video Ads
├── Ad Library
├── Ad Spy
├── My Ads
├── Products
└── Brand Kit
──────────────
Bottom section:
├── Notifications (bell)
├── Credits
└── User avatar
```

Sidebar is always visible on desktop. On mobile, collapses to bottom navigation or hamburger menu. Active module is highlighted with a 2px `zinc-900` pill on the left edge. No nested sub-navigation — keep it flat and fast.

**Existing UI kit:** `ui_kits/navigation/sidebar-nav/` — accepts `activeItem`, `items`, `credits`, `notificationCount`, `user`, and `on*` callbacks. Add a feature by appending one `{id, label, icon}` object to `DEFAULT_NAV_ITEMS`.

---

## Generation flow (core UX pattern)
 
### Philosophy: minimum steps, maximum outcome
 
The generation flow is the heart of Promer. The UX goal is **fewest possible interactions to reach a usable result**. Every additional step, screen, or input field is a barrier between the user and their winning ad. Claude must design generation flows that feel effortless — the user should arrive at output before they feel like they've started a process.
 
**The golden rule:** If the system can decide something intelligently, don't ask the user. Smart defaults beat explicit configuration. A user who pastes a URL and gets ads 10 seconds later has a better experience than a user who carefully configures 8 options and waits 30 seconds — even if the second output is marginally better.
 
### Flow structure
 
The ideal generation flow is **2 moments**, not 4 steps:
 
```
MOMENT 1 — INPUT (the only required action)
   User provides a product URL or selects from catalog.
   Everything else auto-populates: brand kit applies, format defaults
   to the most common sizes, style inferred from product category.
 
MOMENT 2 — OUTPUT (instant gratification)
   Results appear. User reviews, selects, exports.
   Optional: refine and regenerate from here — not before.
```
 
Configuration (format, style, tone, quantity) exists as **inline controls on the output screen** — not as a prerequisite step. The user can tweak and regenerate after seeing results, rather than guessing settings before seeing anything.
 
### UX rules for generation flows
 
**No multi-step progress bars.** A progress indicator that shows "Step 1 of 5" signals to the user that this will take time and effort. It creates psychological weight before they've even started. If steps are needed, collapse them into a single view with progressive disclosure — sections that expand as the user engages, not pages that gate progress.
 
**No wizard patterns.** Never require the user to complete Step N before accessing Step N+1. If the system has enough information to generate (which it usually does after a URL paste), generate immediately. Let the user add specificity after the fact.
 
**Loading states should feel fast, not ceremonial.** Use skeleton loaders that reveal content progressively. Avoid spinners with percentage counters or step-by-step status messages ("Analyzing product… Generating copy… Rendering visuals…") — these make 10 seconds feel like 60. A simple skeleton-to-content transition makes the same 10 seconds feel like 3.
 
**Defaults do the heavy lifting.** Format: default to the 3 most common ad sizes for the user's platform. Style: infer from product category and brand kit. Tone: match brand kit voice setting. Quantity: generate 4–6 variants by default. The user overrides only when they want to — not because they have to.
 
**Refine, don't restart.** After generation, the user should be able to adjust any parameter and regenerate without losing context. "More like this", "Try bolder", "Different format" — all inline on the results screen. Never send the user back to Step 1.
---

## Visual foundations

### Color

Zinc scale is the spine: `zinc-950` text on `white` surfaces, `zinc-100` panels, `zinc-200` borders. Red/blue/green/violet are semantic accents used with intent.

The **creative gradient** (`#7B61FF → #D946EF → #F97316`) is the one expressive move — it marks AI generation, hero words, and creative output. Never used for chrome.

### Typography

Two Inter families: **Inter Display** for headings (h1–h4, ≥20px, optimized for display sizes) and **Inter** for UI text and body. Weights 100–900 available; in practice 400/500/600/700 for UI and 600/700/800 for display. Tight tracking (`−0.02em`) on 3xl and above; normal elsewhere.

Instrument Serif and JetBrains Mono remain available for code/kbd and rare editorial accents.

### Spacing

Tailwind 4px grid. Most UI gap is `space-2` (8), `space-3` (12), `space-4` (16), `space-6` (24). Card padding is 24px. Section padding on large frames is 24–48px.

### Backgrounds

Primarily solid white or zinc-100. The hero/landing surface uses a soft violet→peach radial gradient (`--grad-sparkle`) with faint `+` cross sparkle decor — never a full bleed gradient. Product images appear in card collages (floating product shots) but the canvas behind them is plain.

### Animation

Calm. `180ms` default with `cubic-bezier(0.16, 1, 0.3, 1)` (out-expo). Hover is opacity/background shift; press is a 2% scale-down on buttons. No bounces. Generation moments may use a longer `320ms` with a subtle gradient sweep on the CTA.

### Hover / press states

| Element | Hover | Active/press |
|---------|-------|-------------|
| Primary button | `zinc-900 → zinc-800` | scale 0.98 |
| Secondary/outline | `zinc-100 → zinc-200`, border stays | — |
| Ghost | `transparent → zinc-100` | — |
| Link | underline on hover, color unchanged | — |
| Inputs | border `zinc-200 → zinc-400` on focus, plus 3px zinc-400/20 ring | — |

### Borders

1px hairline `zinc-200` at rest (2px on group/section container cards in Figma). Inputs and most components share the same hairline — corners and density differentiate, not border weight.

### Shadows

| Token | Usage |
|-------|-------|
| `--shadow-xs` | Inputs, toggles |
| `--shadow-sm` | Cards, menu items |
| `--shadow-md` | Floating popovers, tooltips, hovered product cards |
| Focus ring (destructive) | `0 0 0 3px rgba(239,68,68,0.3)` |

No inner shadows.

### Corner radii

6–8px on controls, 12–16px on cards, 24px on section containers, full-round on avatars and pills. Buttons are 6px.

### Cards

White background, `zinc-200` 1–2px border, 16–24px radius, `shadow-sm`, 24px padding, 8–16px internal gap. "Floating product" cards in the hero are 12px radius with `shadow-md` and slight rotation for collage energy.

### Transparency / blur

Rarely. Only on: destructive focus ring (`0.3`), dark-mode borders (`rgba(250,250,250,0.1)`), and the decorative sparkle gradients (`0.12–0.18`). No frosted glass.

### Imagery vibe

Product photography is warm, neutral, studio-lit — on plain grounds. No grain filter. No duotone. The mood is "catalog-clean with a creative flourish."

---

## Iconography

**Lucide Icons** is the official set — clean, consistent stroke-based icons from CDN (`https://unpkg.com/lucide`). Default stroke-width `1.75`.

| Size | Usage |
|------|-------|
| 16px | Inline in text, dense rows |
| 20px | Default in buttons and list items |
| 24px | Nav, section headers |
| 32–48px | Empty states, feature cards |

No emoji in UI. Unicode glyphs (`✦`, `→`, `←`) appear occasionally as decorative punctuation in hero copy but never as functional icons. The Promer logo and brand mark are kept as PNG/SVG in `assets/`.

---

## Content fundamentals

**Voice.** Plainspoken, action-first, second-person. "Turn any product URL into winning ads." Verbs lead; no filler adjectives.

**Casing.** Sentence case everywhere — headings, buttons, menu items. Never title case on UI. ALL CAPS only for rare group labels (e.g. `FOUNDATION`, `ACTIONS` section dividers).

**Pronouns.** "You" and "your" for the reader. "We" appears sparingly in marketing. Never "I".

**Tone.** Confident, not hypey. Describe what happens, let the output be the wow. Good: "Generate and compare different ad ideas to find the best direction." Bad: "Unleash limitless creative magic."

**Microcopy patterns:**

| Pattern | Convention | Example |
|---------|-----------|---------|
| CTA buttons | verb + object | "Generate ad", "Clone voice", "Paste" |
| Empty states | one-line prompt + button | "Ready to create your first ad?" |
| Stats | big number + tiny label | "1M+ / Ads generated" |
| Helper text | zinc-500, 12–14px, under inputs | — |
| Labels | under 5 words where possible | — |
| Outcome framing | what the user gets, not what the system does | "Find winning formats" not "Browse ad library" |

---

## UI patterns Claude should apply

| Pattern | Where to use |
|---------|-------------|
| Card grid | Ad Library, My Ads, Products listing |
| Step-by-step flow | Static Ads and Video Ads generation |
| Split panel | Preview on right, controls on left |
| Empty state with CTA | First-time experience in every module |
| Skeleton loaders | All AI generation loading states |
| Toast notifications | Success / error feedback on async actions |
| Command palette | Quick navigation across modules |

---

## Reusable components (ui_kits)

Named entries any feature page can drop in without modification:

**SidebarNav** (`ui_kits/navigation/sidebar-nav/`) — 80px fixed-left vertical rail. State colors mapped to zinc scale: default icon `zinc-700` / label `zinc-500`; hover and active `bg-zinc-100`, icon+label `zinc-900`, with a 2px `zinc-900` pill on the left edge distinguishing active from hover. Data-driven via `DEFAULT_NAV_ITEMS` array.

**StaticAdsMethodSelection** (`ui_kits/templates/static-ads-method-selection/`) — Full page: sidebar (`activeItem="static-ads"`) + 3-card method picker (Ad Clone, Ad Concept, Ad Prompt). Cards data-driven via `STATIC_AD_METHODS` array. Thumbnails from Figma source; sparkle decorations and bg texture included.

**VideoAdsMethodSelection** (`ui_kits/templates/video-ads-method-selection/`) — Full page: sidebar + 5-card method picker (9:16 thumbnails, no-wrap), `comingSoon` badge support, data-driven.

---

## Font substitutions

| Used | Replaces | Reason |
|------|----------|--------|
| Inter + Inter Display | — | Brand TTFs in `fonts/`, all weights (100–900) with italics |
| Instrument Serif | Times New Roman (Figma) | Closer to modern editorial tone |
| JetBrains Mono | Space Mono / SF Pro Text (Figma) | Cleaner monospace for code/kbd |
| Lucide Icons (CDN) | Phosphor (Figma) | Simpler, stroke-based, widely adopted |

If you have the original TTFs or a custom Phosphor build, drop them into `fonts/` / `assets/icons/` and update `colors_and_type.css`.

---

## What Claude should never do

- Add unnecessary configuration steps to generation flows
- Use decorative UI that doesn't serve a functional purpose
- Break from Shadcn/UI primitives without a clear reason
- Use color outside of semantic/status purposes (error, success, warning, info) and the creative gradient for AI moments
- Create navigation patterns that don't match the sidebar structure above
- Generate modals for actions that can be done inline
- Use placeholder text like "Lorem ipsum" — always write real, product-appropriate copy
- Use emoji in UI — sparkle glyphs (`✦`, `✨`) appear as decorative SVG only
- Apply title case to headings, buttons, or menu items
- Use fonts outside the defined type system (no Arial, Roboto, or system defaults)
- Invent new CSS variables — reference `colors_and_type.css` tokens only

---

## How to iterate

Ask for specific variations, screens, or token tweaks. The system is intentionally restrained so any one accent (a gradient, a bold weight, a larger radius) reads as a choice, not noise.

---

*This README is the primary context document Claude reads before generating any UI for Promer. It combines product specs (modules, flows, copy guidelines) with visual specs (tokens, spacing, animation). Keep it accurate — outdated context produces misaligned output.*