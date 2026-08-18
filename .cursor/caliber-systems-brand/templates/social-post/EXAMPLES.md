# Social Post — Worked Examples

Single template right now: `post-linkedin-square.html` (1080×1080). For other platforms, copy the file and update the `.post` width/height. The composition rules carry across all platforms.

---

## Composition pattern (all platforms)

Three reading levels, always:

1. **Top** — logo + mono ID. Recognizable in a 60×60 thumbnail.
2. **Middle** — the statement. Big, tight, em-dash-broken. One line in ember if there's a punch line.
3. **Bottom** — small lead/expansion + sign-off.

The arc surface emerges from a corner — usually bottom-right. Never centered.

---

## Examples

### 1 — Statement (philosophy)

**Statement (line 1):** We don't build websites.
**Statement (line 2, accent):** We build systems.
**Lead:** Senior full-stack engineering for SaaS, dashboards, and AI. 50+ projects delivered.
**Sign-off:** CALIBER SYSTEMS — calibersystems.dev

Why it works: classic contrast pair, single ember accent, scan-readable in a feed.

---

### 2 — Counter-intuitive (LinkedIn opinion post cover)

**Statement (line 1):** Most "we need AI"
**Statement (line 2, accent):** is "we need a workflow."
**Lead:** We built an internal tool for a fintech ops team last month. They asked for an LLM. We gave them a structured form and a Postgres trigger. Same result. 1/10 the cost.
**Sign-off:** AI · OPINION — @dmytrocaliber

Why it works: hook is contrarian, lead delivers the proof with concrete numbers, signoff carries the personal voice.

---

### 3 — Case teaser

**Statement (line 1):** 4.2s → 1.5s
**Statement (line 2, accent):** Without rewriting a thing.
**Lead:** A Series A fintech rebuilt nothing. Four missing indexes + a Redis cache layer. Nine weeks, no UI rewrite.
**Sign-off:** CASE 12 / 2026 — calibersystems.dev/cases

Why it works: numbers do the headline work, lead names the boring technique, mono case ID is the third level.

---

### 4 — Hiring (rare — uses the same template)

**Statement (line 1):** We're hiring
**Statement (line 2, accent):** senior engineers only.
**Lead:** Next.js, Node, Postgres, AI. EU timezone. Production experience required — no juniors, no juniors-with-titles.
**Sign-off:** APPLY — info@calibersystems.io

Why it works: blunt, brand-consistent (Caliber doesn't soften), specific stack.

---

## Notes on filling

- **Statement length:** line 1 ≤ 5 words, line 2 ≤ 5 words. If you need more, you're writing a carousel, not a single post.
- **Accent (line 2 in ember):** use for the *resolution*, not the question. "We don't build websites" / **"We build systems."** — the *answer* is the accent.
- **Lead:** 1 sentence, max 24 words. If you need two sentences, kill the second.
- **Sign-off:** mono, 2 lines max. First line = label/handle, second line in ember = URL or @-handle.
- **No emoji** unless the post is intentionally lighter (rare). Even then, max one, never as decoration.
- **Don't put a CTA in social.** The feed isn't a landing page. The third reading level (the URL) is the CTA.

---

## To export PNG at native resolution

In a browser, open the HTML, then either:

- **Headless screenshot:** `npx playwright-cli screenshot --viewport-size=1080,1080 file.html out.png`
- **Manual:** open in Chrome at 100% zoom, DevTools → "Capture node screenshot" on the `.post` element.

Embedded JS is intentionally not used — the artifact must be inspectable as pure HTML/CSS.
