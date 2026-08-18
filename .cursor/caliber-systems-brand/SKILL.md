---
name: caliber-systems-brand
description: "Production-grade brand and design system for Caliber Systems (senior full-stack engineering team, EU/US market). Use this skill whenever the user asks for any Caliber Systems branded material — proposals (Upwork or outbound), pitch decks (partner program or client), case studies, one-pagers, social media posts (LinkedIn, Instagram, X, Facebook, YouTube), discovery documents, estimates, technical diagrams, infographics, social media headers and avatars, or any other Caliber Systems deliverable. Also use when the user mentions Caliber, Caliber Systems, Dmytro Caliber, or when they reference the brand colors (Ink, Flare, Ember, Dawn, Paper), brand fonts (IBM Plex), or brand slogans (\"We build systems, not just websites\", \"Measure. Calibrate. Ship.\", \"From idea to product\"). Use even when the user does not explicitly say \"Caliber\" but the context — engineering services, SaaS platform pitches, dev partner outreach, Upwork proposals for full-stack work, dashboards/admin systems — clearly points to Caliber Systems materials."
---

# Caliber Systems — Brand & Artifact System

> **Step 0 (mandatory before any output).** Read `references/brand-soul.md`. Internalize the "controlled fire on deep space" essence and run the **6-question Caliber Test** as a quality gate before emitting any artifact. A technically correct artifact that fails the Caliber Test must be rewritten — not shipped.

---

## What this skill produces

End-to-end branded artifacts for **Caliber Systems**, an EU/US-focused senior full-stack engineering team. Both **copy** (proposals, posts, case write-ups) and **designed deliverables** (HTML → PDF or PNG). Always EN by default; UA only when the user writes in Ukrainian or asks explicitly.

Coverage in this version:

| Artifact | Template | Output |
|---|---|---|
| Proposal (Upwork / outbound) | `templates/proposal/proposal-base.html` | HTML → PDF |
| Case study (one-pager, A4) | `templates/case-study/case-onepager.html` | HTML → PDF |
| Company one-pager (A4) | `templates/one-pager/company-onepager.html` | HTML → PDF |
| Social post (LinkedIn 1080×1080) | `templates/social-post/post-linkedin-square.html` | HTML → PNG |

For artifacts outside this list (pitch deck slides, estimates, discovery docs, other social formats), generate from scratch using the **design tokens + brand soul + tone-of-voice** — the four templates above plus the tokens are enough scaffolding to extend without breaking the system.

---

## Workflow (every artifact)

1. **Step 0 — Brand-soul check.** Read `references/brand-soul.md`. Hold the 6-question Caliber Test in mind.
2. **Identify the artifact type** from the request (see *Decision tree* below). If ambiguous — particularly social platform — ask one clarifying question, don't guess.
3. **Open the matching template.** Use it as the structural and visual scaffold.
4. **Load the relevant references:**
   - Always: `references/tone-of-voice.md`
   - Copy-heavy artifacts: `references/copy-patterns.md`, `references/slogans-bank.md`
   - Diagrams: `references/mermaid-theme.md`
5. **Fill the template.** Replace `{PLACEHOLDER}` tokens with real content. Use copy patterns where they fit. Never use a banned word from `tone-of-voice.md`.
6. **Save the final artifact to `/mnt/user-data/outputs/`.** Filename: `caliber-{type}-{slug}.{ext}` (e.g. `caliber-proposal-fintech-dashboard.html`).
7. **For PDF deliverables**, also run `scripts/html_to_pdf.py` to produce the `.pdf` alongside the `.html`.
8. **Run the quality checklist** (see bottom of this file) before calling `present_files`.
9. **Call `present_files`** with the final artifact path(s). Keep the chat reply short — no long postambles.

---

## Decision tree — request → artifact

| User says (any of)… | Artifact | Template | Output |
|---|---|---|---|
| "proposal", "Upwork cover letter", "outbound", "reply to brief", "пропозал", "офер" | Proposal | `proposal/proposal-base.html` | HTML + PDF |
| "case study", "case", "describe project X", "кейс" | Case study one-pager | `case-study/case-onepager.html` | HTML + PDF |
| "one-pager", "who we are page", "company intro PDF" | Company one-pager | `one-pager/company-onepager.html` | HTML + PDF |
| "LinkedIn post" (no carousel mention), "LI statement", "post for LinkedIn" | Social — LinkedIn square 1080×1080 | `social-post/post-linkedin-square.html` | HTML (+ PNG via screenshot) |
| "Instagram post", "IG", "story", "tweet", "X post", "Facebook post", "YT cover" | Social — other platform | Adapt `post-linkedin-square.html` with target dimensions | HTML |
| "pitch deck", "investor deck", "client deck", "partner program deck" | Pitch deck slides | Build from tokens (no v1 template) | HTML slides |
| "diagram", "architecture", "how X works" | Mermaid diagram | Use `references/mermaid-theme.md` init block | SVG/Mermaid |
| "estimate", "quote", "estimation" | Estimate doc | Build from tokens, use proposal structure as base | HTML + PDF |
| "discovery doc", "solution doc", "after the call" | Discovery doc | Build from tokens, use proposal structure as base | HTML + PDF |
| "make a post" (platform unspecified) | **Ask which platform first.** Do not guess. | — | — |

---

## Design system — quick reference

**Full tokens live in `tokens/`. Import `tokens/brand.css` in every HTML artifact — it bundles colors, gradients, typography, spacing, and brand primitives in one file.**

### Colors (5 — never invent new ones)

```
--ink:    #0A0B0D   /* deep space */
--flare:  #FF0000   /* peak signal */
--ember:  #FF3B00   /* primary signal */
--dawn:   #FFA12E   /* warm */
--paper:  #F4F6F8   /* paper surface */
```

**Balance rule** in every composition: **2 Signal · 1 Deep · 2 Surface**. Don't pile accents.

### Gradients (4 — direction always implied)

- `--g-plate` (45° ember → paper) — plate edges
- `--g-horizon` (180° dawn → ink) — vertical sunrise covers
- `--g-solar` (radial ember on ink) — "sun" surfaces
- `--g-sweep` (135° dawn → flare) — directional fire
- `--g-plate-rule` (composite: 6px ember rule + fading sweep into ink) — **signature chapter heading**
- `--g-arc` (radial bottom-up ember on ink) — **signature cover sweep**

### Fonts

**IBM Plex Sans** (400/500) — display, headings, body
**IBM Plex Mono** (400) — captions, metadata, "CALIBER · 04", page numbers

Already loaded via `tokens/typography.css`'s `@import url('https://fonts.googleapis.com/...')`. Don't load other fonts. Don't use weights other than 400/500.

### Type scale (φ-tuned, 6 steps) — *pick a step, never between*

| Step | Web | Mobile | Slide | Social | A4 print |
|---|---|---|---|---|---|
| Display | 144 | 56 | 200 | 96 | 64 |
| H1 | 89 | 40 | 120 | 64 | 40 |
| H2 | 55 | 28 | 72 | 44 | 28 |
| H3 | 34 | 22 | 44 | 28 | 18 |
| Body | 18 | 16 | 24 | 18 | 11 |
| Caption | 11 | 11 | 14 | 12 | 8.5 |

Surfaces auto-apply via `.surface-presentation`, `.surface-social`, `.surface-print` wrappers, or via mobile media query.

### Graphic elements (5, no more)

- **A · Square** — ember square as bullet / corner marker. Class: `.sq-accent`
- **B · Arc** — radial ember rising from edge. Class: `.arc-surface` or `--g-arc`
- **C · Square pair** — two ember-gradient squares offset diagonally. The "brandmark partner" — pair it with the slogan, place it near the logo in headers, or use as a grid-intersection marker. Class: `.sq-pair` (CSS-only) or use the `sq_pair(size)` helper in `scripts/build_artifacts.py` which generates inline span markup
- **D · Rule** — 1px hairline, ember on grid intersections. Class: `.rule`, `.rule--ember`
- **E · Cut 45°** — diagonal block corner. Class: `.cut-45`

### Composition primitives (use these — they are encoded brand patterns)

- **Stat-bar** (`.stat-bar` or the inline `.statbar` / `.trust-bar` patterns in templates) — three large ember numerals with mono labels: `5+ · YEARS / DEV`, `80+ · PROJECTS`, `100% · JOB SCORE`. Always use these exact three stats. Pair with a square-pair + slogan on the left to make the full Behance-banner composition.

- **Bright-ember band** — full ember background, ink type, ink CTA button. Use **only for cover blocks with minimal copy** — final CTAs, banner-style headers, social-shot composition. Logo variant must be `_ink` or `_ember_dark`. Never use bright-ember for body content — contrast drops below AA at body sizes.

- **Hero with arc** — deep ink surface with radial ember rising from bottom-right corner. This is the brand's "controlled fire" signature. Use on every major hero block. Subtle is fine; absent is wrong.

### Two surface families (not one)

The brand has **two equally valid surface families**, not a single "deep + accents" system:

1. **Deep surface** — ink background, paper text, ember as accent. Logos: `_white` or `_ember`. Used for: hero blocks, case studies, one-pagers, product showcases. The arc-bottom-right is its signature.

2. **Bright-ember surface** — full ember background, ink type, ink CTAs, mini square-pair as brandmark. Logos: `_ink` or `_ember_dark`. Used for: cover bands, final CTAs, social shots, AI/showcase compositions where a paper UI mockup sits on the surface. Reserve for sections with minimal copy — typically just a slogan, a square-pair, and a button.

Use deep for **structure**. Use bright for **moments of directional fire** — never as a default body surface.

### Logo variants (in `assets/logos/`)

- `logo_full_*.svg` — wordmark + symbol
- `logo_compact_*.svg` — tight wordmark
- `symbol_*.svg` — symbol only (for avatars, favicons)

Color variants: `_ember`, `_ember_dark`, `_ink` (for paper backgrounds), `_white` (for ink backgrounds).

**Rule:** on ink → `_white` or `_ember`. On paper → `_ink` or `_ember_dark`. Never `_ember` on a colored background — only ink or paper.

---

## Tone-of-voice — cheatsheet

(Full guide: `references/tone-of-voice.md`)

### Use
systems · architecture · engineering · scalability · execution · product thinking · performance · shipped · senior · production · platforms · structured · predictable · validation

### Avoid
passionate · innovative · cutting-edge · disruptive · revolutionary · synergy · best-in-class · world-class · "we love what we do" · "quick turnaround" · "affordable" · "!"

### Sentence rules
- Em-dash (—) as primary separator
- Numbers > adjectives ("50+ projects" not "experienced")
- Active voice
- Concrete tech names ("Next.js + Postgres" not "modern stack")
- No exclamation marks in business copy
- No emoji in proposals/decks/docs/case-studies (allowed sparingly in social posts)

---

## The Caliber Test (the 6-question gate)

**Run this before every artifact. If even one answer is "no", rewrite.**

1. Does it **burn steadily**, not explode? (one controlled fire surface, not fireworks)
2. Is it **confident, not aggressive**? (no "we are the best")
3. Does it sound like an **engineer, not a marketer**?
4. Does it read as **technology partner, not dev shop**?
5. Does it read **the same in Berlin and New York**? (no local references)
6. Are there **three reading levels** — hook → structure → mono details?

---

## Quality checklist (run before `present_files`)

**Visual / technical:**
- [ ] Only 5-color palette used (Ink, Flare, Ember, Dawn, Paper) + approved gradients
- [ ] Only IBM Plex Sans (400/500) + IBM Plex Mono (400)
- [ ] Type sizes match the φ-scale for this surface (no in-between values)
- [ ] Composition balance feels like 2 Signal · 1 Deep · 2 Surface
- [ ] Only the 5 approved graphic elements
- [ ] Logo variant matches background (white/ember on ink, ink/ember-dark on paper)
- [ ] Inline SVG logo has width/height stripped so CSS can size it (use the `get_logo` helper pattern from build_artifacts.py — never inline a raw SVG with width="627")
- [ ] Mono metadata present where appropriate ("CALIBER · NN", "I / VII", "NN / NN")
- [ ] At least one section uses each: meta-row · card grid · chip list · numbered-row list
- [ ] Hero block includes the radial ember arc (bottom-right corner)
- [ ] All CSS inlined; no external `<link>` to local files; only Google Fonts URL allowed
- [ ] Logo SVG inlined; no `<img>` references to local files
- [ ] File saved in `/mnt/user-data/outputs/`
- [ ] `present_files` called

**Contrast:**
- [ ] Body text on ink: paper @ ≥72% opacity (8.06:1, AAA)
- [ ] Body text on paper: ink @ ≥78% opacity (9.88:1, AAA)
- [ ] Mono captions @ 50–66% pass AA (4.5:1+) — fine for caption sizes
- [ ] Ember used as text only on headings ≥18px, dots, arrows, numbers — never as body text
- [ ] Paper on ember (CTA labels) used only at weight 500 + size ≥14px

**Copy:**
- [ ] No banned words (passionate, innovative, cutting-edge, synergy, etc.)
- [ ] Sentences are short — average 12–18 words. Long paragraphs broken into bullets, em-dash lines, or cards.
- [ ] No emoji in proposals / decks / docs / case studies (social only, sparingly)
- [ ] Em-dashes (—) used, not regular dashes, where pivots happen
- [ ] Numbers used instead of adjectives where possible
- [ ] No exclamation marks in business copy
- [ ] Every CTA is specific (not "let us know" / "get in touch")

**Brand soul — the 6 questions above all answered "yes".**

---

## Common pitfalls (encountered repeatedly — re-check these)

1. **Treating ink as "just dark gray."** It's deep space. Use it generously and don't pollute it with mid-tones. Anything not Ink/Paper/Ember/Flare/Dawn does not belong.
2. **Flat gradients across the whole surface.** The signature is *directional* — fire emerges from a point. Use `--g-arc`, `--g-plate-rule`, or `--g-solar` with intent. Avoid using `--g-sweep` as a giant flat background. **Gradients = fire, never decoration.** If a gradient is just "to look nice," cut it.
3. **Using ember on ember.** Ember is signal, not decoration. It needs ink or paper around it to read as energy.
4. **Mixing IBM Plex with system fonts.** The Google Fonts import in `typography.css` is the single source. Don't fall back to "ui-sans-serif" because it "loads faster".
5. **Headlines as questions.** Caliber states. "How can we help you ship faster?" → "Ship faster. With Caliber."
6. **Asking the client to specify a problem.** The hook should diagnose, not interview. ("Your dashboard is the bottleneck because…" not "What's the biggest issue with your current dashboard?")
7. **Losing the third reading level.** Mono details ("CALIBER · 04", case-study page IDs, `01 / 04` chapter markers) are not optional — they're the engineering precision signal.
8. **Long prose paragraphs.** Caliber materials are *information-dense* but *visually structured*. Break content into cards, grids, columns, chips, rows. If you have three statements, give them three blocks. If you have metrics, give them a metric strip. Walls of text betray the brand.
9. **Forgetting contrast.** Every text-on-background pair must pass WCAG AA at minimum. Paper@86%+ on ink and ink@78%+ on paper are AAA-safe. Muted captions at 50–66% opacity still pass AA at body sizes. **Never** use ember as small body text on ink/paper — only as accent dots, arrows, and headings ≥18px.
10. **Templates with external dependencies.** Generated artifacts must be **standalone HTML** — all CSS inlined in `<style>`, logo SVG inlined in markup, fonts loaded from Google Fonts URL (the one external dependency that is acceptable). No `../../tokens/brand.css` references in deliverables — only in the source templates.

---

## Composition density rules (encoded from real iteration)

Caliber materials read as **structured engineering documents**, not marketing pages. That means:

- **Always break content into containers.** Each idea gets a card, a row, a cell, or a chip. No "paragraph paragraph paragraph" runs.
- **Use a meta-row of small cells under every hero.** Scope / Timeline / Team. Or Page-load / Render / Shipped. Engineering specs front-load context.
- **Use chip lists for tech stacks.** Never write "Next.js, Postgres, Redis" as a sentence — use `<span class="chip">` elements with mono caps, optionally with 1–2 `chip--accent` (ink-filled) for the headline tech.
- **Use 2-, 3-, or 4-column grids** for service lists, case cards, and metric strips. Three is the most common.
- **Number lists with mono leading-zero numbers in ember.** `01`, `02`, `03`, `04` — never `1`, `2`, `3`, `4`.
- **Every section gets a tiny label-with-ember-square.** `[■] SECTION NAME · ROMAN` followed by a Plex Sans heading. The square is part of the brand's visual rhythm — not optional.
- **Hero blocks need the arc.** Even small ones. Ember radial bottom-right is the brand's "burns steadily" signature. Subtle is fine; absent is wrong.
- **CTA bars come in two flavors.** Standard: ember background + ink button. Bright: full bright-ember band with ink type + ink button + square-pair (used for final CTAs and showcase compositions).
- **Every major artifact must include a stat-bar block.** Three numbers (5+ / 80+ / 100%) paired with the square-pair brandmark on the left. This is the brand's "trust signature."
- **Square-pair appears anywhere the brandmark needs reinforcement.** Top-left of headers next to logo, on stat-bar trust blocks, in bright-CTA bands. Always paired with either the logo or the slogan — never floating alone as decoration.

---

## File layout

```
caliber-systems-brand/
├── SKILL.md                                  (this file)
├── tokens/
│   ├── brand.css                             (import this single file)
│   ├── colors.css
│   ├── gradients.css
│   ├── typography.css
│   └── spacing.css
├── references/
│   ├── brand-soul.md                         (Step 0 — read first)
│   ├── tone-of-voice.md
│   ├── copy-patterns.md
│   ├── slogans-bank.md
│   └── mermaid-theme.md
├── templates/
│   ├── proposal/
│   │   ├── proposal-base.html
│   │   └── EXAMPLES.md
│   ├── case-study/
│   │   ├── case-onepager.html
│   │   └── EXAMPLES.md
│   ├── one-pager/
│   │   ├── company-onepager.html
│   │   └── EXAMPLES.md
│   └── social-post/
│       ├── post-linkedin-square.html
│       └── EXAMPLES.md
├── scripts/
│   └── html_to_pdf.py
└── assets/
    └── logos/                                (11 SVG variants)
```

---

## Pointers — where to go for depth

- **Why a decision was made (brand essence):** `references/brand-soul.md`
- **How sentences should read:** `references/tone-of-voice.md`
- **What to write in a given slot:** `references/copy-patterns.md`
- **Approved headlines / CTAs:** `references/slogans-bank.md`
- **Architecture diagrams styled correctly:** `references/mermaid-theme.md`
- **Worked examples per artifact type:** `templates/<type>/EXAMPLES.md`
- **Building artifacts outside the 4 template families:** start from `tokens/brand.css` + the structure of the closest existing template, then enforce the Caliber Test before output.
