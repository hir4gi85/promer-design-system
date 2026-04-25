---
name: promer-shadcn-custom
description: Use this skill whenever you need to generate UI, screens, components, prototypes, or production code for Promer — an AI-native SaaS for e-commerce ad creative generation. Triggers on any request to build, design, mock, prototype, or explore any part of the Promer product: module screens (Home, Static Ads, Video Ads, Ad Library, Ad Spy, My Ads, Products, Brand Kit), generation flows, navigation, components, or full page layouts. Also triggers when the user asks to "design a screen", "build a page", "mock up a flow", "create a component", "prototype X", "explore UX for Y", or "brainstorm directions for Z" in the context of Promer. Use this skill for everything from locked-in production code to open-ended ideation and UX exploration — the skill adapts its approach based on the phase.
user-invocable: true
---

# Promer Design Skill

Read `README.md` first — it is the single source of truth for product context, module specs, visual foundations, content rules, and guardrails. Every generation decision should be informed by it, though the weight of those decisions varies by phase (see Working modes below).

Then explore the available files:

```
colors_and_type.css   → Design tokens. Use these variables for every color, type, spacing, shadow, radius.
fonts/                → Inter, Inter Display, Instrument Serif, JetBrains Mono. Self-hosted.
assets/               → Logo, brand reference screenshots, product imagery.
ui_kits/              → Reusable components. Check before building new from scratch.
preview/              → Visual references for each UI kit.
```

---

## Detect the phase first

Before generating anything, identify which phase the user is in. This changes how strictly the design system rules apply.

| Phase | Signals in the request | Rule posture |
|-------|----------------------|--------------|
| **Ideation** | "explore", "brainstorm", "what if", "give me options", "different directions", "ways to approach", "I'm not sure how to design", "2-3 variants", "experiment" | **Relaxed** — context over consistency |
| **Execution** | "build", "implement", "finalize", "production", "make it match our system", named module + clear structure | **Strict** — full design system compliance |
| **Ambiguous** | Short request, no clear signals | Ask once: "Are we exploring directions, or building the final version?" |

If unsure, default to execution (stricter). Wrong direction in ideation costs one iteration; wrong direction in production costs refactors.

---

## Working modes

### 🔍 Ideation mode (exploration phase)

**Purpose:** help the user find the best UX direction for a module, flow, or new feature. The end goal is clarity on *what to build*, not a polished artifact.

**Context over consistency.** In ideation, the design system is a starting point, not a cage. If the problem calls for a pattern the system doesn't have — or if following the system would limit the exploration of a better UX — break the rule deliberately. The outcome users get from the feature matters more than token adherence.

**What's encouraged in ideation:**
- Sketching 2–3 different UX directions for the same module, each making a different tradeoff
- Inventing new components if the existing kit doesn't express the idea well
- Trying layouts, interactions, or flows that aren't in the system
- Using placeholder visuals, experimental copy, or rough fidelity to move fast
- Mixing references from other products (Linear, Arc, Raycast, Framer, etc.) to probe new territory
- Challenging existing modules or flows if the exploration reveals a better approach

**What still applies in ideation:**
- Core product principles from README.md (speed over perfection, outcome over aesthetics, minimum steps to outcome) — these are product truths, not design preferences
- Sentence case in UI copy — this is a voice decision, cheap to maintain even in rough mocks
- No Lorem Ipsum — write real Promer-appropriate copy even in throwaway mocks, because real copy exposes UX problems that Lorem Ipsum hides

**How to deliver ideation output:**
- Prefer multiple artifacts over one polished one. Three rough HTML mocks > one perfect mock.
- Label each direction with a short name + the tradeoff it makes. E.g., *"Direction A: Single-input speedrun — optimizes for time-to-first-ad at the cost of configurability"*
- Add a brief rationale under each: what problem it solves, what it sacrifices, what user type it serves best
- End with a recommendation or a question to help the user pick — don't leave them with three mocks and no guidance

**Critical:** When breaking from the design system in ideation, **name what you broke and why**. E.g., *"I used a split-screen layout instead of the standard full-width canvas because Ad Spy benefits from side-by-side competitor comparison."* This makes the deviation intentional, reviewable, and reversible.

### 🏗️ Execution mode (production or high-fidelity mock)

**Purpose:** ship UI that is consistent with Promer's established system. The direction is already decided — the job is faithful implementation.

Apply the full design system strictly. No deviations without explicit approval. Read the relevant module spec in README.md and the relevant UI kit in `ui_kits/` before writing any code.

**Execution output is either:**
- **Static HTML prototype** — self-contained file, inlined CSS, fonts referenced locally, production-quality visual fidelity
- **Production code** — Next.js / React JSX/TSX using Shadcn/UI primitives and Tailwind utilities, CSS variables from `colors_and_type.css`, PascalCase components, kebab-case files

If an existing UI kit in `ui_kits/` covers the surface, extend it rather than rebuild.

---

## What to do when triggered

### If the user asks to build or design something specific
1. Detect phase (ideation vs. execution) from the request signals
2. Read `README.md` for module spec, product principles, and visual rules
3. Check `ui_kits/` — note what exists for reference or reuse
4. Apply the rule posture for the detected phase
5. Generate output

### If the user invokes the skill without guidance
Ask two questions — no more:
- "What are we working on?" — the module, feature, or surface
- "Are we exploring directions, or building the final version?" — determines phase

Then act as an expert product designer who knows Promer deeply. Make decisions. Don't ask the user for input on things the README already specifies.

---

## Core rules for execution mode

Non-negotiable in execution. Relaxed in ideation (see above).

**Visual**
- All colors via CSS variables from `colors_and_type.css`. No raw hex. No arbitrary Tailwind color classes outside the token system.
- Creative gradient (`#7B61FF → #D946EF → #F97316`) reserved for AI/generation CTAs and hero moments only.
- Inter Display for headings ≥ 20px. Inter for UI and body.
- Lucide icons only. Stroke-width `1.75`. Load from CDN: `https://unpkg.com/lucide`.
- No emoji in UI. Sparkle glyphs (`✦`) as decorative SVG only.

**Layout**
- Sidebar: 80px, fixed left, icon-only rail. Use `ui_kits/navigation/sidebar-nav/`.
- Active nav item: `bg-zinc-100`, icon + label `zinc-900`, 2px `zinc-900` left-edge pill.
- Main canvas fills remaining width. Sidebar sticky, content scrolls.

**Generation flows**
- Minimum steps to reach output. Two moments: input → output. No wizards.
- No multi-step progress bars. Skeleton loaders only for loading.
- Configuration as inline controls on output screen, not as a prerequisite gate.
- Smart defaults handle format, style, tone, quantity. User overrides are optional.

**Components**
- Shadcn/UI primitives first. `Button`, `Card`, `Input`, `Select`, `Dialog`, `Sheet`, `Tabs`, `Badge`, `Skeleton`, `Toast` — all available.
- Cards: white bg, `zinc-200` border, 16–24px radius, `shadow-sm`, 24px padding.
- Buttons: 6px radius. Primary: `zinc-950` bg, white text. Hover: `zinc-800`. Active: scale 0.98.
- No modals for actions doable inline.

**Copy**
- Sentence case everywhere.
- CTAs: verb + object. "Generate ads", "Clone voice", "Paste URL".
- Empty states: one-line prompt + action. "Ready to create your first ad?"
- No Lorem Ipsum, ever — in any phase.

---

## Module quick reference

When building a specific module, these are the established patterns. In execution mode, follow them. In ideation mode, these are the baseline you're optionally iterating against.

| Module | Primary pattern | Key components |
|--------|----------------|----------------|
| Home | Dashboard with shortcuts | Quick-start CTAs, recent activity feed, stats |
| Static Ads | Method selection → generation → results grid | 3-card method picker, preview grid, inline controls |
| Video Ads | Method selection → scene builder → preview | 5-card method picker, scene list, preview player |
| Ad Library | Discovery grid | Search + filter bar, card grid, bookmark action |
| Ad Spy | Intel feed | URL input, ad feed, pattern detection panel |
| My Ads | Asset manager | Filterable grid, status labels, bulk actions |
| Products | Catalog + URL import | Product card grid, URL input, asset library |
| Brand Kit | Brand brief form | Logo upload, color palette, type selector, completeness indicator |

For Static Ads and Video Ads method selection screens in execution mode, start from:
- `ui_kits/templates/static-ads-method-selection/` — Ad Clone, Ad Concept, Ad Prompt
- `ui_kits/templates/video-ads-method-selection/` — 5 methods with comingSoon badge support

---

## What to never generate (any phase)

Some rules survive across both modes. These relate to product truth, not visual preference:

- **Multi-step wizard flows with progress bars.** Violates core product principle (minimum steps to outcome). True in both ideation and execution.
- **Placeholder copy like Lorem Ipsum.** Real copy surfaces UX problems. Fake copy hides them.
- **Modals for actions that can happen inline.** Adds friction without adding value.
- **Spinner loading states with percentage counters or step-by-step status text.** Makes waiting feel longer than it is.

In execution mode, also never:
- Hardcode hex colors or use Tailwind color utilities outside the token system
- Use title case on UI text
- Mix icon families with Lucide
- Apply the creative gradient to chrome, navigation, or cards
- Build custom components when a Shadcn/UI primitive covers the need

---

## Design judgment when no rule applies

For anything not explicitly in README.md, apply this hierarchy:

**In execution mode:**
1. Closest existing pattern — find the most analogous UI kit in `ui_kits/` and extend it
2. Shadcn/UI defaults — if no kit exists, use the shadcn primitive with Promer's zinc/white token layer
3. Zinc scale conservatism — when unsure about color, stay in `zinc-50` to `zinc-200` for surfaces; save `zinc-900+` for text and primary actions
4. Minimum surface area — when unsure about density, choose fewer visual elements

**In ideation mode:**
1. What does the user trying to accomplish? Start from the outcome, work backward to the UI
2. What's the most direct path to that outcome? Prototype it, even if the system doesn't have the components
3. What would this look like if we weren't constrained? Build that version too, as a comparison point
4. What makes this feel like Promer at its best — fast, confident, outcome-driven? Keep that; drop everything else

---

## How to communicate deliverables

**After execution output:** brief summary of what was built, what UI kits or tokens were used, what the user should verify before shipping. Don't over-explain.

**After ideation output:** label each direction, state the tradeoffs, give a recommendation. If you broke from the system, name what you broke and why. Ask the user which direction resonates, or if they want to combine elements from multiple.

---

*This skill is tightly coupled to README.md. Read README.md before generating — never rely on memory of previous sessions. The design system updates as the product evolves; the skill inherits those updates through the read step.*