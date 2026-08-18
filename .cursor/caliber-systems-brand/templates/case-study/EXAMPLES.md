# Case Study One-Pager — Worked Examples

Two filled case studies based on `case-onepager.html`. Both use the four-block structure: **Problem → Solution → Tech → Result**, plus an impact strip.

---

## Example 1 — Fintech SaaS dashboard rebuild

**Hero band**
- Client: SaaS · Fintech · US Series A
- Case ID: 12 / 2026
- Title: From 4.2s loads to a sub-second internal SaaS dashboard
- Lead: A 35-person ops team was losing hours every week to a slow internal admin. We rebuilt the data layer without touching the UI shell — and shipped to production in 9 weeks.

**Problem**
- Heading: The dashboard was the bottleneck before the team was.
- Para 1: After Series A, the ops team grew from 8 to 35 in six months. The admin built during the seed phase couldn't keep up — page loads averaged 4.2s, the user table timed out past 8,000 rows, and every internal hire spent their first week building Notion workarounds instead of using the tool.
- Para 2: The client had budget approved for a full rewrite. We argued the build wasn't the problem — the query layer was. They gave us six weeks to prove it.

**Solution**
- Heading: Audit, cache, virtualize — no rewrite.
- Para 1: We ran pgBadger across two weeks of production logs, found four missing indexes and one N+1 on the customer hydration query. That alone cut average page load to 2.3s.
- Para 2: We added a Redis layer with stale-while-revalidate, virtualized the three heaviest tables with TanStack, and instrumented every endpoint with OpenTelemetry. The UI shell stayed.

**Tech**
- Frontend — Next.js 14 (App Router), TanStack Table v8, SWR
- Backend — existing Node.js + Express, no rewrite
- Database — PostgreSQL 15, 4 new composite indexes, query plan locked
- Infra — Redis on Upstash, OpenTelemetry → Grafana Cloud
- Integrations — Stripe Sigma for revenue dashboard sync

**Result (metrics)**
- Page load (cold cache): 4.2s → 1.5s
- User table render (10k rows): 9.1s → 0.4s
- Ops team self-reported "minutes lost per day to slow tool": 38 → 4

**Business impact**
> The team closed Series B four months after launch. The investor memo specifically called out internal platform maturity as a sign of "operational rigour beyond company stage."

---

## Example 2 — HealthTech workflow consolidation

**Hero band**
- Client: Scale-up · HealthTech · EU
- Case ID: 09 / 2026
- Title: Four manual tools to one structured admin
- Lead: A clinical-operations team was running daily intake across email, two spreadsheets, and a no-code form builder. We replaced all four with a single internal admin — and gave them an audit trail for the first time.

**Problem**
- Heading: Compliance pressure with no system of record.
- Para 1: A growing EU HealthTech was passing audits by hand. Patient intake lived in four tools; reconciling them at end-of-month took two FTEs three full days. Worse, there was no audit trail — every "who changed what" question required someone to remember.
- Para 2: They had hired a CTO three months earlier. He needed something internal-facing, shippable in a quarter, that wouldn't lock them into a SaaS vendor.

**Solution**
- Heading: One admin, audited from day one.
- Para 1: We designed the schema around the audit trail — every mutation writes to an append-only event log before the canonical table is updated. The team can replay any record back to creation.
- Para 2: We mirrored the four manual flows in one structured form, with role-based access. The intake team kept the muscle memory of the spreadsheets but lost the reconciliation work.

**Tech**
- Frontend — Next.js 14, shadcn/ui, React Hook Form
- Backend — Nest.js with custom RBAC middleware
- Database — PostgreSQL 16, append-only event log, materialized views for reads
- Infra — Fly.io (EU region for data residency), Sentry
- Integrations — Outbound webhooks to existing EMR

**Result (metrics)**
- End-of-month reconciliation: 6 FTE-days → 0.5 FTE-days
- Manual intake errors caught in QA: 11/month → 0/month
- Audit prep time (per audit): 3 weeks → 4 days

**Business impact**
> The platform passed its first MDR-aligned audit two months after launch — the auditor noted "the strongest event-log discipline we've seen at this stage." The team moved on to building patient-facing features without rebuilding the back-office.

---

## Notes on filling the template

- **Lead line:** one sentence, plain language, what changed.
- **Problem block:** business pain first, technical pain second. Two short paragraphs.
- **Solution block:** the *engineering choices*, not the project plan. Two short paragraphs.
- **Tech block:** 5 lines max — frontend, backend, database, infra, integrations. No paragraphs.
- **Result block:** 3 metrics, all X → Y format with units. Always.
- **Business impact:** one sentence, **what the metric meant to the business**. End with a period.
