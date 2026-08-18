# Proposal — Worked Examples

Three filled proposals based on `proposal-base.html`. Each demonstrates a different brief type. Use these as references; don't reuse copy verbatim across clients.

---

## Example 1 — SaaS dashboard rebuild (fintech)

**Brief context:** Upwork posting from a US fintech Series A. Their internal ops dashboard has degraded; 4s+ page loads, no caching, growing data volume.

### Hook
> Your dashboard is the bottleneck — not because of the UI, but because every page hits the DB without caching. We've shipped 12 similar admin systems on Next.js + Redis. Reply if you want a 30-min technical breakdown.

### Why-us one-liner
> Top Rated Plus on Upwork. 5+ years per developer. Last three engagements in your shape (SaaS admin, 50k+ records, multi-tenant).

### Cases
- **FINTECH · SERIES A** — Dashboard load 4.2s → 1.5s on cold cache. Stack: Next.js + Redis + Postgres.
- **HEALTHTECH · SCALE-UP** — 4-tool manual workflow → single structured admin. Stack: Nest.js + Postgres + custom RBAC.
- **OPS PLATFORM · US** — 12k rows/page table virtualized + cached. Time-to-first-paint cut by 64%.

### Approach
1. **Caching layer** — Redis with stale-while-revalidate. Hit rates of 85%+ on the heavy endpoints within a week.
2. **Query audit** — pgBadger + index review. Most "slow dashboards" have 3-5 missing indexes, not architectural debt.
3. **Frontend virtualization** — TanStack Table + windowed rendering for the 10k+ row views.
4. **Observability first** — OpenTelemetry hooked into Vercel + Grafana so you see regressions before users do.

### CTA
> **Reply for a tech brief** — I'll send back a one-page architecture sketch within 24h.

---

## Example 2 — AI integration (B2B SaaS)

**Brief context:** Outbound. Existing B2B SaaS with manual customer-support workflow; founder wants to layer LLM-powered triage.

### Hook
> Most "we need AI" briefs are actually "we need a better workflow." We've built 7 LLM integrations in the last 12 months — half ended up as Postgres triggers and a structured form. Worth a 20-min call to figure out which yours is.

### Why-us one-liner
> Senior team, OpenAI + Claude in production across 7 SaaS builds. We say no to AI-for-AI's-sake.

### Cases
- **B2B SUPPORT TOOL** — LLM-routed tickets, fallback to rules. Mean time to first response 4h → 22min.
- **LEGAL TECH · EU** — Claude-powered contract summarization. 70% of clauses categorized without human review.
- **OPS AUTOMATION** — replaced a "GPT pipeline" with a 3-rule Postgres trigger. Same accuracy, 1/10 the cost.

### Approach
1. **Diagnose first** — half-day workshop to identify which problem actually needs an LLM vs. a structured form.
2. **Smallest viable model** — Claude Haiku or GPT-4o-mini for triage; reserve premium models for genuinely ambiguous cases.
3. **Eval set on day one** — 50 hand-labeled tickets, automated scoring, no shipping without a baseline.
4. **Fallback path** — every LLM call has a deterministic fallback. No "GPT is down → support is down".

### CTA
> **Book 20 min** — I'll come with 3 sketches of how this could be scoped.

---

## Example 3 — E-commerce platform migration

**Brief context:** US DTC brand on WooCommerce, performance is poor, owner wants to migrate.

### Hook
> Migrating off WooCommerce usually isn't a re-platform — it's a content + checkout split. We've done 4 of these on Next.js + Shopify Storefront API. Page load -60% is typical. Whether yours can do better depends on the catalog shape.

### Why-us one-liner
> Headless commerce on Next.js + Shopify Storefront, 4 launches in the last 18 months. Two of them are still scaling on our stack today.

### Cases
- **DTC APPAREL · US** — WooCommerce → Next.js + Shopify Storefront. Page load 5.1s → 1.8s.
- **HOME GOODS · EU** — Magento → headless Next.js. Mobile checkout completion 41% → 58%.
- **WELLNESS BRAND** — full SEO-safe migration, 0% organic traffic drop over 90 days.

### Approach
1. **Content audit + URL map** — every existing URL gets a 301 plan before a line of code is written. SEO is the migration risk.
2. **Shopify Storefront API** — checkout stays on Shopify (PCI-easy), catalog and content move to Next.js.
3. **Edge caching** — Vercel ISR for product pages, ~200ms TTFB globally.
4. **Phased cutover** — staging on subdomain → soft launch on 10% of traffic → full DNS swap. No big-bang.

### CTA
> **Send the catalog size + current Lighthouse score** — I'll send back a phased plan within 2 working days.

---

## Reusable patterns referenced

- **Hook structures:** diagnosis-first, "trendy request vs. actual request", architectural-choice. See `references/copy-patterns.md` → "Hooks".
- **Case bullets:** always `{INDUSTRY · STAGE} — {problem summary} → {result metric}. Stack: …`.
- **Approach numbering:** four max. Each starts with a **bolded area** + em-dash + one-sentence rationale.
- **CTA:** soft (Reply / Book 20 min) — never "Hire me".
