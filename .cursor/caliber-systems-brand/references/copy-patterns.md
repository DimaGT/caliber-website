# Copy Patterns — Reusable Building Blocks

> Verified, on-brand copy fragments. Drop these into artifacts
> and adapt the variables in `{curly_braces}`. Anything outside
> the braces is the proven structure — change it only if you
> have a reason.

---

## Hooks (proposal openers)

### Diagnosis hook
> Your {system_name} is the bottleneck — not because of {symptom}, but because {root_cause}. We've shipped {n} similar {system_type} on {stack}. Reply if you want a {duration} technical breakdown.

**Example variables:**
- system_name = "checkout flow"
- symptom = "the UI"
- root_cause = "every page hits the DB without caching"
- n = "12"
- system_type = "admin systems"
- stack = "Next.js + Redis"
- duration = "30-min"

### Architectural-choice hook
> I read your brief on {project} — the {architectural_decision} is the one that will lock you in either way. We've made that call on {n} similar builds and can walk you through what we'd choose for your stage.

### "Wrong-tool" hook (LinkedIn-style, also works in proposals)
> Most "{trendy_request}" requests are actually "{actual_request}". We {action} for a {client_type} {timeframe}. They asked for {trendy}. We gave them {pragmatic}. Same result. 1/10 the cost. Zero {downside}.

---

## Why-us one-liners

Pick one. Never list multiple — that's how dev shops sound.

- We've shipped {n}+ {system_type} on this exact stack.
- Top Rated Plus on Upwork. 5+ years per developer. Senior-only team.
- We work as a product partner, not a task agency — engagements average {n} months.
- {Domain} is in our top 3 verticals — we know the regulatory and integration shape of these builds.

---

## Case bullets (relevant cases section)

Single-line format, always Problem → Result:

> {Industry} {client_type}: {problem_summary} → {result_metric}. Stack: {stack}.

**Examples:**
- Fintech SaaS, Series A: dashboard load 4.2s → 1.5s. Stack: Next.js + Redis + Postgres.
- HealthTech scale-up: replaced 4-tool manual workflow with one structured admin. Stack: Nest.js + Postgres + custom RBAC.
- E-commerce migration: legacy WooCommerce → headless Next.js + Shopify Storefront, page load -65%.

---

## Technical approach (4-bullet structure)

> 1. **{decision_area}** — {concrete_choice + 1 reason}.
> 2. **{decision_area}** — {concrete_choice + 1 reason}.
> 3. **{decision_area}** — {concrete_choice + 1 reason}.
> 4. **{decision_area}** — {concrete_choice + 1 reason}.

**Filled example for a SaaS MVP:**
> 1. **Auth + tenancy** — Auth.js with workspace-scoped sessions. Avoids the multi-tenant rewrite later.
> 2. **DB schema** — Postgres + Prisma, row-level workspace_id. Audit-ready from day one.
> 3. **Billing** — Stripe Customer Portal, not custom. You'll outgrow custom on first edge case.
> 4. **Background jobs** — Inngest or BullMQ. Saves a 2-week ops detour at scale.

---

## Result-metric formats

Always X → Y with units. Never adjectives.

- **Speed:** "Page load 4.2s → 1.5s on cold cache."
- **Operational:** "Onboarding time 12 min → 7 min."
- **Growth:** "MAU 800 → 4,500 in 6 months post-launch."
- **Cost:** "Manual ops time -40% across the team."
- **Conversion:** "Checkout drop-off 38% → 19%."

End with a business-impact line:

> The team closed Series A two months after launch — investors specifically called out platform speed as a signal of operational maturity.

---

## Service-card descriptions

One-line definitions, no marketing prose:

- **SaaS Platforms** — Multi-user platforms with authentication, billing, dashboards, and scalable architecture.
- **Dashboards & Admin Panels** — Internal tools, analytics systems, reporting platforms, and operational interfaces.
- **Custom CRM / CMS** — Tailored systems built around real business workflows.
- **AI-Powered Applications** — OpenAI & Claude integrations, AI workflows, automation, and smart product features.
- **Marketplace Platforms** — Vendor systems, transactions, listings, messaging, and multi-role architecture.
- **Motion & 3D Websites** — High-performance experiences using GSAP, Framer Motion, and Three.js.

---

## Closers / CTAs

### Soft (discovery)
- Reply for a tech brief.
- Book 20 min.
- Send the scope doc.
- Send a project brief.

### Action (action-oriented)
- Become a Partner.
- Let's talk.

### Bold (closing line of a page)
- Take on bigger opportunities — without growing your internal dev team.
- Built for businesses that need real technical execution.
- We don't take low-impact projects. We work with teams building real products.

---

## Trust block

Use as-is. These are the numbers; don't paraphrase them.

> — 50+ projects delivered
> — Top Rated Plus on Upwork
> — 5+ years experience per developer
> — Senior-only engineering team
> — Modern stack: Next.js · Node.js · PostgreSQL · AI

---

## "What we build" pitch line

Use one of these as a positioning line in proposals and deck intro slides:

> We don't build websites. We build systems that generate revenue, automate operations, and scale with your business.

> We work as a product-focused engineering partner — not a task-based agency.

> From idea to product. Senior engineering, structured delivery, measurable outcomes.

---

## What we DON'T do (qualifier block)

When you need to make scope crisp, drop this in:

> Not a fit: WordPress sites · Webflow-only projects · Shopify storefronts · basic landing pages · single bug-fix gigs.
