#!/usr/bin/env python3
"""
Build v3 — standalone artifacts with square-pair, stat-bar,
and bright-surface accents from V1-V4 + Behance references.

Key additions vs v2:
- square-pair primitive used as brandmark partner
- stat-bar block (5+ YEARS · 80+ PROJECTS · 100%) on every artifact
- bright-ember CTA bands on top of base composition
- grid-intersection square markers on paper banners
"""
import re
import sys
from pathlib import Path

SKILL_DIR = Path('/home/claude/caliber-systems-brand')
ASSETS_DIR = Path('/mnt/user-data/uploads')
OUT_DIR = Path('/home/claude/test-artifacts')
OUT_DIR.mkdir(exist_ok=True)


def get_brand_css() -> str:
    """Inline all of tokens/brand.css + its @imports as a single CSS string."""
    bundle = []
    bundle.append("/* === GOOGLE FONTS === */")
    bundle.append("@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400&family=IBM+Plex+Sans:wght@400;500&display=swap');")
    for name in ['colors', 'gradients', 'typography', 'spacing']:
        css = (SKILL_DIR / 'tokens' / f'{name}.css').read_text()
        css = re.sub(r"@import\s+url\([^)]+\);\s*\n?", "", css)
        bundle.append(f"/* === tokens/{name}.css === */")
        bundle.append(css)
    brand = (SKILL_DIR / 'tokens' / 'brand.css').read_text()
    brand = re.sub(r"@import\s+url\([^)]+\);\s*\n?", "", brand)
    bundle.append("/* === tokens/brand.css (primitives) === */")
    bundle.append(brand)
    return "\n".join(bundle)


def get_logo(variant: str) -> str:
    """Return inline SVG logo with width/height stripped and class added."""
    svg = (ASSETS_DIR / f'{variant}.svg').read_text().strip()
    svg = re.sub(r'(<svg[^>]*?)\s+width="[^"]*"', r'\1', svg, count=1)
    svg = re.sub(r'(<svg[^>]*?)\s+height="[^"]*"', r'\1', svg, count=1)
    svg = svg.replace('<svg', '<svg class="brandmark"', 1)
    return svg


# Single ember square with the gradient + glow from Rectangle_2927.svg.
# Inlined so artifacts stay standalone.
SQ_GLOW_SVG = '''<svg viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg" fill="none">
<g filter="url(#sqf)">
<rect x="4" y="4" width="20" height="20" rx="4" fill="url(#sqg1)"/>
<rect x="4.5" y="4.5" width="19" height="19" rx="3.5" stroke="url(#sqg2)"/>
</g>
<defs>
<filter id="sqf" x="0" y="0" width="28" height="28" filterUnits="userSpaceOnUse">
<feFlood flood-opacity="0" result="bg"/>
<feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="a"/>
<feMorphology radius="2" operator="dilate" in="SourceAlpha"/>
<feOffset/><feGaussianBlur stdDeviation="0.5"/>
<feComposite in2="a" operator="out"/>
<feColorMatrix values="0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"/>
<feBlend in2="bg" result="d1"/>
<feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="a2"/>
<feMorphology radius="3" operator="dilate" in="SourceAlpha"/>
<feOffset/><feGaussianBlur stdDeviation="0.5"/>
<feComposite in2="a2" operator="out"/>
<feColorMatrix values="0 0 0 0 1 0 0 0 0 0.43 0 0 0 0 0 0 0 0 0.15 0"/>
<feBlend in2="d1" result="d2"/>
<feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="a3"/>
<feMorphology radius="1" operator="dilate" in="SourceAlpha"/>
<feOffset/><feGaussianBlur stdDeviation="0.5"/>
<feComposite in2="a3" operator="out"/>
<feColorMatrix values="0 0 0 0 1 0 0 0 0 0.81 0 0 0 0 0.28 0 0 0 0.19 0"/>
<feBlend mode="normal" in2="d2"/>
</filter>
<linearGradient id="sqg1" x1="1" y1="0" x2="26" y2="25" gradientUnits="userSpaceOnUse">
<stop stop-color="#FF3700"/><stop offset="0.93" stop-color="#F81F01"/>
</linearGradient>
<linearGradient id="sqg2" x1="22" y1="21" x2="4" y2="2" gradientUnits="userSpaceOnUse">
<stop stop-color="#FF3C00"/><stop offset="1" stop-color="#FFA200"/>
</linearGradient>
</defs></svg>'''


def sq_pair(size: int = 28) -> str:
    """Square-pair — two ember gradient squares offset diagonally.
    Pure CSS, no SVG. Yields a strong, visible mark on any surface.
    `size` is the bounding box width/height in px."""
    # each square is ~46% of box, positioned in opposite corners
    s = size
    sq = round(s * 0.46)
    return f'''<span style="display:inline-block;position:relative;width:{s}px;height:{s}px;flex-shrink:0;vertical-align:middle;">
<span style="position:absolute;top:0;left:0;width:{sq}px;height:{sq}px;background:linear-gradient(135deg,#FF3700 0%,#F81F01 100%);border-radius:2px;box-shadow:0 0 0 0.5px rgba(255,162,0,0.7) inset, 0 0 4px rgba(255,59,0,0.45);"></span>
<span style="position:absolute;bottom:0;right:0;width:{sq}px;height:{sq}px;background:linear-gradient(135deg,#FF3700 0%,#F81F01 100%);border-radius:2px;box-shadow:0 0 0 0.5px rgba(255,162,0,0.7) inset, 0 0 4px rgba(255,59,0,0.45);"></span>
</span>'''


def build(out_name: str, html: str):
    out_path = OUT_DIR / out_name
    out_path.write_text(html)
    print(f"OK: {out_path} ({len(html):,} bytes)")
    return out_path


def head(title: str, extra_css: str = "") -> str:
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{title}</title>
<style>
{get_brand_css()}

/* === Artifact-specific === */
{extra_css}
</style>
</head>
<body>
"""


FOOT = """
</body>
</html>
"""


# ============================================================
# ARTIFACT 1 — PROPOSAL
# ============================================================
def build_proposal():
    extra = """
    body { background: var(--paper); color: var(--ink); font-family: var(--font-sans); }

    .brandmark { height: 26px; width: auto; display: block; }
    .topbar .brandmark { height: 22px; }
    .hero .brandmark { height: 22px; }

    .page {
      max-width: 880px;
      margin: 0 auto;
      padding: 48px 56px 56px;
      position: relative;
    }

    /* Topbar */
    .topbar {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: var(--s-5);
      padding-bottom: var(--s-4);
      border-bottom: 1px solid var(--rule-on-paper);
      margin-bottom: var(--s-6);
    }
    .topbar .brandmark-row {
      display: flex; align-items: center; gap: 14px;
    }
    .topbar .center { font-family: var(--font-mono); font-size: 11px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--ink); opacity: 0.55; text-align: center; }
    .topbar .right { font-family: var(--font-mono); font-size: 11px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--ink); }
    .topbar .right .dot { color: var(--ember); }

    /* Hero (ink) */
    .hero {
      background: var(--ink);
      color: var(--paper);
      padding: 32px 36px 36px;
      position: relative;
      overflow: hidden;
      margin-bottom: var(--s-6);
      min-height: 220px;
    }
    .hero::after {
      content: "";
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse 55% 85% at 100% 130%,
        #FFA12E 0%,
        #FF3B00 18%,
        #FF0000 32%,
        rgba(255, 0, 0, 0.20) 50%,
        rgba(10, 11, 13, 0) 70%);
      pointer-events: none;
    }
    .hero__top {
      position: relative; z-index: 2;
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: var(--s-5);
    }
    .hero__label {
      font-family: var(--font-mono); font-size: 11px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--paper); opacity: 0.66;
    }
    .hero__label .dot { color: var(--ember); opacity: 1; }
    .hero__h {
      font-family: var(--font-sans); font-weight: 500;
      font-size: 32px; line-height: 1.15; letter-spacing: -0.015em;
      margin: 0; color: var(--paper);
      position: relative; z-index: 2;
      max-width: 90%;
    }
    .hero__h em { font-style: normal; color: var(--ember); }

    /* Meta row */
    .meta-row {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 1px;
      background: var(--rule-on-paper);
      border: 1px solid var(--rule-on-paper);
      margin-bottom: var(--s-6);
    }
    .meta-cell { background: var(--paper); padding: 16px 18px; }
    .meta-cell__label {
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--ink); opacity: 0.55; margin-bottom: 6px;
    }
    .meta-cell__value {
      font-family: var(--font-sans); font-size: 14px; font-weight: 500;
      color: var(--ink); line-height: 1.30;
    }

    /* Section labels */
    .sec-label {
      display: inline-flex; align-items: center; gap: 10px;
      margin: var(--s-6) 0 var(--s-4);
    }
    .sec-label .sq {
      width: 10px; height: 10px; background: var(--ember);
      display: inline-block;
    }
    .sec-label .txt {
      font-family: var(--font-mono); font-size: 11px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--ink); opacity: 0.66;
    }
    .sec-label .dot { color: var(--ember); opacity: 1; }

    /* Why-us card */
    .why-us {
      background: #FFFFFF;
      border: 1px solid var(--rule-on-paper);
      border-left: 4px solid var(--ember);
      padding: 18px 22px;
      margin-bottom: var(--s-6);
      font-size: 14px; line-height: 1.55;
      color: var(--ink);
    }
    .why-us strong { font-weight: 500; }

    /* Cases grid */
    .cases {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: var(--s-6);
    }
    .case {
      background: #FFFFFF;
      border: 1px solid var(--rule-on-paper);
      padding: 18px 18px 20px;
      display: flex; flex-direction: column; gap: 10px;
    }
    .case__tag {
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--ink); opacity: 0.55;
    }
    .case__tag .dot { color: var(--ember); opacity: 1; }
    .case__metric {
      font-family: var(--font-sans); font-weight: 500;
      font-size: 22px; line-height: 1.10; letter-spacing: -0.01em;
      color: var(--ink); margin: 0;
    }
    .case__metric .arrow { color: var(--ember); margin: 0 4px; }
    .case__desc {
      font-size: 12.5px; line-height: 1.50;
      color: var(--ink); opacity: 0.78; margin: 0;
    }
    .case__stack {
      margin-top: auto; padding-top: 8px;
      border-top: 1px solid var(--rule-on-paper);
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: 0.04em;
      color: var(--ink); opacity: 0.60;
    }

    /* Approach */
    .approach {
      list-style: none; padding: 0; margin: 0 0 var(--s-6) 0;
      counter-reset: step;
    }
    .approach > li {
      counter-increment: step;
      display: grid;
      grid-template-columns: 48px 1fr;
      gap: 16px;
      padding: 16px 0;
      border-bottom: 1px solid var(--rule-on-paper);
      align-items: baseline;
    }
    .approach > li:first-child { border-top: 1px solid var(--rule-on-paper); }
    .approach > li::before {
      content: counter(step, decimal-leading-zero);
      font-family: var(--font-mono); font-size: 18px;
      color: var(--ember); letter-spacing: 0.04em;
    }
    .approach__row { display: flex; flex-direction: column; gap: 4px; }
    .approach__h {
      font-family: var(--font-sans); font-weight: 500;
      font-size: 15px; line-height: 1.30; color: var(--ink); margin: 0;
    }
    .approach__p {
      font-size: 13.5px; line-height: 1.55;
      color: var(--ink); opacity: 0.78; margin: 0;
    }

    /* TRUST BAR (new) — stat-bar with grid frame */
    .trust-bar {
      position: relative;
      padding: 24px 36px;
      margin-bottom: var(--s-6);
      background: #FFFFFF;
      border: 1px solid var(--rule-on-paper);
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 36px;
      align-items: center;
    }
    .trust-bar__sqp {
      display: flex; align-items: center; gap: 14px;
    }
    .trust-bar__slogan {
      font-family: var(--font-sans);
      font-size: 13px;
      line-height: 1.35;
      color: var(--ink);
    }
    .trust-bar__nums {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
    }
    .trust-num__val {
      font-family: var(--font-sans);
      font-weight: 500;
      font-size: 36px;
      line-height: 1.0;
      letter-spacing: -0.02em;
      color: var(--ember);
    }
    .trust-num__label {
      font-family: var(--font-mono);
      font-size: 10px;
      letter-spacing: var(--tracking-mono);
      text-transform: uppercase;
      color: var(--ink);
      opacity: 0.55;
      margin-top: 4px;
    }

    /* CTA bar (bright ember) */
    .ctabar {
      background: var(--ember);
      color: var(--paper);
      padding: 22px 28px;
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 16px; align-items: center;
    }
    .ctabar__line {
      font-family: var(--font-sans); font-weight: 500;
      font-size: 16px; line-height: 1.30; color: var(--paper); margin: 0;
    }
    .ctabar .btn {
      background: var(--ink); color: var(--paper);
      font-family: var(--font-sans); font-weight: 500; font-size: 13px;
      padding: 12px 20px; text-decoration: none;
      border: 1px solid var(--ink); white-space: nowrap;
    }

    /* Foot */
    .foot {
      display: flex; justify-content: space-between; margin-top: var(--s-5);
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--ink); opacity: 0.5;
    }
    .foot .dot { color: var(--ember); opacity: 1; }
    """

    body = f"""
<article class="page">

  <!-- Topbar with brandmark + square-pair -->
  <header class="topbar">
    <div class="brandmark-row">
      {get_logo('logo_full_ink')}
      {sq_pair(28)}
    </div>
    <span class="center">PROPOSAL <span class="dot">·</span> 30 MIN READ <span class="dot">·</span> CONFIDENTIAL</span>
    <span class="right">2026 <span class="dot">/</span> 014</span>
  </header>

  <!-- Hero -->
  <section class="hero">
    <div class="hero__top">
      <div class="hero__label">DIAGNOSIS <span class="dot">·</span> BRIEF <span class="dot">·</span> 014</div>
    </div>
    <h1 class="hero__h">
      Your dashboard isn't slow because of charts.<br/>
      It's slow because <em>every page reloads the full event history</em>.
    </h1>
  </section>

  <!-- Meta row -->
  <div class="meta-row">
    <div class="meta-cell">
      <div class="meta-cell__label">SCOPE</div>
      <div class="meta-cell__value">Analytics rebuild</div>
    </div>
    <div class="meta-cell">
      <div class="meta-cell__label">TIMELINE</div>
      <div class="meta-cell__value">8 weeks · phased</div>
    </div>
    <div class="meta-cell">
      <div class="meta-cell__label">TEAM</div>
      <div class="meta-cell__value">2 senior engineers</div>
    </div>
  </div>

  <!-- Trust bar with square-pair + stat-bar -->
  <section class="trust-bar">
    <div class="trust-bar__sqp">
      {sq_pair(32)}
      <span class="trust-bar__slogan">We build systems,<br/>not just websites.</span>
    </div>
    <div class="trust-bar__nums">
      <div>
        <div class="trust-num__val">5+</div>
        <div class="trust-num__label">YEARS / DEV</div>
      </div>
      <div>
        <div class="trust-num__val">80+</div>
        <div class="trust-num__label">PROJECTS</div>
      </div>
      <div>
        <div class="trust-num__val">100%</div>
        <div class="trust-num__label">JOB SCORE</div>
      </div>
    </div>
  </section>

  <!-- Why us -->
  <div class="sec-label">
    <span class="sq"></span>
    <span class="txt">WHY US <span class="dot">·</span> ONE LINE</span>
  </div>
  <p class="why-us">
    Top Rated Plus on Upwork. <strong>5+ years per developer.</strong> Last three engagements: B2B SaaS, customer analytics, six-figure row counts.
  </p>

  <!-- Cases -->
  <div class="sec-label">
    <span class="sq"></span>
    <span class="txt">RELEVANT WORK <span class="dot">·</span> 3 CASES</span>
  </div>
  <div class="cases">
    <div class="case">
      <div class="case__tag">FINTECH <span class="dot">·</span> SERIES A</div>
      <p class="case__metric">4.2s <span class="arrow">→</span> 0.9s</p>
      <p class="case__desc">Aggregations moved to materialized views. Hourly refresh.</p>
      <div class="case__stack">NEXT.JS · POSTGRES · PG_CRON</div>
    </div>
    <div class="case">
      <div class="case__tag">B2B SAAS <span class="dot">·</span> US</div>
      <p class="case__metric">12k rows</p>
      <p class="case__desc">Per-customer event timeline. Windowed scroll, zero virtualization tax.</p>
      <div class="case__stack">TANSTACK · DRIZZLE · NEON</div>
    </div>
    <div class="case">
      <div class="case__tag">OPS PLATFORM <span class="dot">·</span> EU</div>
      <p class="case__metric">1.8s <span class="arrow">→</span> 180ms</p>
      <p class="case__desc">ClickHouse mirror, change-data-capture from Postgres.</p>
      <div class="case__stack">CLICKHOUSE · DEBEZIUM</div>
    </div>
  </div>

  <!-- Approach -->
  <div class="sec-label">
    <span class="sq"></span>
    <span class="txt">APPROACH <span class="dot">·</span> 4 STEPS</span>
  </div>
  <ol class="approach">
    <li><div class="approach__row">
      <h3 class="approach__h">Diagnose before designing</h3>
      <p class="approach__p">Half a day with pg_stat_statements and EXPLAIN ANALYZE on top 10 slow queries.</p>
    </div></li>
    <li><div class="approach__row">
      <h3 class="approach__h">Materialized rollups</h3>
      <p class="approach__p">Pre-aggregate per-customer metrics. Dashboards query the rollup, not raw events.</p>
    </div></li>
    <li><div class="approach__row">
      <h3 class="approach__h">Frontend windowing</h3>
      <p class="approach__p">TanStack Table with row virtualization. UI shell stays. DOM stays small.</p>
    </div></li>
    <li><div class="approach__row">
      <h3 class="approach__h">Observability before launch</h3>
      <p class="approach__p">OpenTelemetry on every query. P95 dashboard in Grafana from day one.</p>
    </div></li>
  </ol>

  <!-- CTA bar -->
  <div class="ctabar">
    <p class="ctabar__line">Want a 30-minute teardown of your query plan?</p>
    <a class="btn" href="mailto:info@calibersystems.io">Reply for tech brief →</a>
  </div>

  <!-- Foot -->
  <div class="foot">
    <span>CALIBER SYSTEMS <span class="dot">·</span> calibersystems.dev</span>
    <span>PROPOSAL 014 <span class="dot">·</span> 01 / 01</span>
  </div>

</article>
"""
    html = head("Proposal · Caliber Systems", extra) + body + FOOT
    return build('01-proposal.html', html)


# ============================================================
# ARTIFACT 2 — CASE STUDY
# ============================================================
def build_case():
    extra = """
    body { background: #d4d4d4; color: var(--ink); font-family: var(--font-sans); padding: 24px 0; }

    .brandmark { height: 22px; width: auto; display: block; }

    .doc {
      width: 794px;
      min-height: 1123px;
      margin: 0 auto;
      background: var(--paper);
      box-shadow: 0 2px 18px rgba(0,0,0,0.10);
      display: flex; flex-direction: column;
      overflow: hidden;
    }

    /* HERO */
    .hero {
      background: var(--ink);
      color: var(--paper);
      padding: 36px 48px 44px;
      position: relative;
      overflow: hidden;
      min-height: 280px;
    }
    .hero::after {
      content: "";
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse 60% 85% at 100% 120%,
        #FFA12E 0%, #FF3B00 18%, #FF0000 32%,
        rgba(255, 0, 0, 0.25) 50%, rgba(10, 11, 13, 0) 70%);
      pointer-events: none;
    }
    .hero__top {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 28px;
      position: relative; z-index: 2;
    }
    .hero__top .left { display: flex; align-items: center; gap: 14px; }
    .hero__top .id {
      font-family: var(--font-mono); font-size: 10.5px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--paper); opacity: 0.66;
    }
    .hero__top .id .dot { color: var(--ember); opacity: 1; }
    .hero__tags {
      display: inline-flex; gap: 8px;
      margin-bottom: 14px;
      position: relative; z-index: 2;
    }
    .hero__tag {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.16);
      padding: 5px 10px;
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--paper);
    }
    .hero__tag--ember {
      background: var(--ember); border-color: var(--ember); color: var(--paper);
    }
    .hero__h {
      font-weight: 500; font-size: 40px; line-height: 1.05;
      letter-spacing: -0.02em; margin: 0 0 14px 0;
      color: var(--paper); position: relative; z-index: 2; max-width: 96%;
    }
    .hero__lead {
      font-size: 14px; line-height: 1.55;
      color: var(--paper); opacity: 0.86;
      margin: 0; max-width: 80%;
      position: relative; z-index: 2;
    }

    /* Top metrics strip */
    .topmetrics {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1px;
      background: var(--rule-on-paper);
      border-bottom: 1px solid var(--rule-on-paper);
    }
    .topmetric { background: var(--paper); padding: 22px 24px; }
    .topmetric__label {
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--ink); opacity: 0.55; margin-bottom: 8px;
    }
    .topmetric__val {
      font-weight: 500; font-size: 26px; line-height: 1.05;
      letter-spacing: -0.015em; color: var(--ink);
    }
    .topmetric__val .arrow { color: var(--ember); margin: 0 6px; }

    /* Body grid */
    .body {
      padding: 32px 48px 0;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 28px 32px;
    }
    .block { display: flex; flex-direction: column; gap: 10px; }
    .block__label {
      display: inline-flex; align-items: center; gap: 8px;
    }
    .block__label .sq {
      display: inline-block; width: 9px; height: 9px; background: var(--ember);
    }
    .block__label .txt {
      font-family: var(--font-mono); font-size: 10.5px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--ink); opacity: 0.66;
    }
    .block__label .txt .dot { color: var(--ember); opacity: 1; }
    .block__h {
      font-weight: 500; font-size: 16px; line-height: 1.25;
      color: var(--ink); margin: 0;
    }
    .block__p {
      font-size: 13px; line-height: 1.55; color: var(--ink); margin: 0;
    }

    /* Tech chip list */
    .tech { display: flex; flex-wrap: wrap; gap: 6px; }
    .chip {
      background: #FFFFFF; border: 1px solid var(--rule-on-paper);
      padding: 6px 10px;
      font-family: var(--font-mono); font-size: 11px;
      letter-spacing: 0.04em; text-transform: uppercase; color: var(--ink);
    }
    .chip--accent {
      background: var(--ink); border-color: var(--ink); color: var(--paper);
    }

    /* PROOF BAR (new) — stat-bar on paper between body and impact */
    .proof-bar {
      margin: 28px 48px 0;
      padding: 22px 0;
      border-top: 1px solid var(--rule-on-paper);
      border-bottom: 1px solid var(--rule-on-paper);
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 40px;
      align-items: center;
    }
    .proof-bar__brand {
      display: flex; align-items: center; gap: 14px;
    }
    .proof-bar__brand .sqp-wrap { transform: scale(0.85); transform-origin: left center; }
    .proof-bar__slogan {
      font-size: 12px; line-height: 1.4;
      color: var(--ink);
    }
    .proof-bar__nums {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
    }
    .proof-num__val {
      font-weight: 500; font-size: 30px; line-height: 1.0;
      letter-spacing: -0.02em; color: var(--ember);
    }
    .proof-num__label {
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--ink); opacity: 0.55; margin-top: 4px;
    }

    /* Impact strip */
    .impact {
      margin: 28px 48px 0;
      padding: 22px 26px;
      background: var(--ink);
      border-left: 6px solid var(--ember);
      color: var(--paper);
      position: relative; overflow: hidden;
    }
    .impact::after {
      content: ""; position: absolute; inset: 0 0 0 6px;
      background: linear-gradient(90deg,
        rgba(255, 59, 0, 0.35) 0%,
        rgba(255, 59, 0, 0.10) 40%,
        rgba(10, 11, 13, 0) 100%);
      pointer-events: none;
    }
    .impact__label {
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--paper); opacity: 0.86;
      margin-bottom: 8px; position: relative; z-index: 2;
    }
    .impact__quote {
      font-weight: 500; font-size: 15.5px; line-height: 1.40;
      color: var(--paper); margin: 0; position: relative; z-index: 2;
    }

    /* Foot */
    .doc__foot {
      margin-top: auto; padding: 18px 48px 22px;
      border-top: 1px solid var(--rule-on-paper);
      display: flex; justify-content: space-between;
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--ink); opacity: 0.55;
    }
    .doc__foot .dot { color: var(--ember); opacity: 1; }
    """

    body = f"""
<article class="doc">

  <!-- HERO -->
  <header class="hero">
    <div class="hero__top">
      <div class="left">
        {get_logo('logo_full_white')}
        {sq_pair(28)}
      </div>
      <span class="id">CASE STUDY <span class="dot">·</span> 12 / 2026</span>
    </div>
    <div class="hero__tags">
      <span class="hero__tag hero__tag--ember">SAAS</span>
      <span class="hero__tag">FINTECH</span>
      <span class="hero__tag">SERIES A</span>
      <span class="hero__tag">US</span>
    </div>
    <h1 class="hero__h">From 4.2s loads to a<br/>sub-second SaaS dashboard.</h1>
    <p class="hero__lead">A 35-person ops team was losing hours each week to a slow internal admin. We rebuilt the data layer — UI shell untouched. Production in 9 weeks.</p>
  </header>

  <!-- Top metrics -->
  <section class="topmetrics">
    <div class="topmetric">
      <div class="topmetric__label">PAGE LOAD</div>
      <div class="topmetric__val">4.2s <span class="arrow">→</span> 1.5s</div>
    </div>
    <div class="topmetric">
      <div class="topmetric__label">TABLE RENDER · 10K ROWS</div>
      <div class="topmetric__val">9.1s <span class="arrow">→</span> 0.4s</div>
    </div>
    <div class="topmetric">
      <div class="topmetric__label">SHIPPED</div>
      <div class="topmetric__val">9 weeks</div>
    </div>
  </section>

  <!-- Body 4-block grid -->
  <section class="body">

    <div class="block">
      <div class="block__label">
        <span class="sq"></span>
        <span class="txt">PROBLEM <span class="dot">·</span> I</span>
      </div>
      <h2 class="block__h">The dashboard was the bottleneck before the team was.</h2>
      <p class="block__p">After Series A the ops team grew from 8 to 35 in six months. The seed-phase admin couldn't keep up. Page loads averaged 4.2s. The user table timed out past 8,000 rows.</p>
      <p class="block__p">Budget was approved for a full rewrite. We argued the build wasn't the problem — the query layer was.</p>
    </div>

    <div class="block">
      <div class="block__label">
        <span class="sq"></span>
        <span class="txt">SOLUTION <span class="dot">·</span> II</span>
      </div>
      <h2 class="block__h">Audit, cache, virtualize — no rewrite.</h2>
      <p class="block__p">pgBadger across two weeks of logs surfaced four missing indexes and one N+1. That alone cut average load to 2.3s.</p>
      <p class="block__p">Then: Redis with stale-while-revalidate, TanStack virtualization on the three heaviest tables, OpenTelemetry on every endpoint. UI shell stayed.</p>
    </div>

    <div class="block">
      <div class="block__label">
        <span class="sq"></span>
        <span class="txt">TECH <span class="dot">·</span> III</span>
      </div>
      <h2 class="block__h">Stack</h2>
      <div class="tech">
        <span class="chip chip--accent">NEXT.JS 14</span>
        <span class="chip">TANSTACK TABLE v8</span>
        <span class="chip">SWR</span>
        <span class="chip">NODE.JS</span>
        <span class="chip chip--accent">POSTGRES 15</span>
        <span class="chip">UPSTASH REDIS</span>
        <span class="chip">GRAFANA CLOUD</span>
        <span class="chip">OTEL</span>
        <span class="chip">STRIPE SIGMA</span>
      </div>
    </div>

    <div class="block">
      <div class="block__label">
        <span class="sq"></span>
        <span class="txt">SCOPE <span class="dot">·</span> IV</span>
      </div>
      <h2 class="block__h">What we touched</h2>
      <p class="block__p">— 4 new composite indexes, query plan locked<br/>
      — Redis cache layer with 85% hit rate<br/>
      — 3 tables virtualized with TanStack<br/>
      — Full OpenTelemetry instrumentation<br/>
      — Zero UI shell changes</p>
    </div>

  </section>

  <!-- Proof bar — square-pair + stat-bar -->
  <section class="proof-bar">
    <div class="proof-bar__brand">
      <span class="sqp-wrap">{sq_pair(28)}</span>
      <span class="proof-bar__slogan">We build systems,<br/>not just websites.</span>
    </div>
    <div class="proof-bar__nums">
      <div>
        <div class="proof-num__val">5+</div>
        <div class="proof-num__label">YEARS / DEV</div>
      </div>
      <div>
        <div class="proof-num__val">80+</div>
        <div class="proof-num__label">PROJECTS</div>
      </div>
      <div>
        <div class="proof-num__val">100%</div>
        <div class="proof-num__label">JOB SCORE</div>
      </div>
    </div>
  </section>

  <!-- Impact strip -->
  <div class="impact">
    <div class="impact__label">BUSINESS IMPACT</div>
    <p class="impact__quote">Series B closed four months later. The investor memo named internal platform maturity as a signal of operational rigour beyond company stage.</p>
  </div>

  <!-- Foot -->
  <div class="doc__foot">
    <span>CALIBER SYSTEMS <span class="dot">·</span> 12</span>
    <span>CASE STUDY <span class="dot">·</span> 01 / 01</span>
  </div>

</article>
"""
    html = head("Case Study · Caliber Systems", extra) + body + FOOT
    return build('02-case-study.html', html)


# ============================================================
# ARTIFACT 3 — ONE-PAGER (with bright-ember final band)
# ============================================================
def build_onepager():
    extra = """
    body { background: #d4d4d4; color: var(--paper); font-family: var(--font-sans); padding: 24px 0; }

    .brandmark { height: 24px; width: auto; display: block; }

    .doc {
      width: 794px;
      min-height: 1123px;
      margin: 0 auto;
      background: var(--ink);
      box-shadow: 0 2px 18px rgba(0,0,0,0.20);
      display: flex; flex-direction: column;
      overflow: hidden;
      color: var(--paper);
    }

    /* COVER */
    .cover {
      padding: 40px 48px 56px;
      position: relative;
      overflow: hidden;
      min-height: 320px;
    }
    .cover::after {
      content: "";
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse 70% 90% at 95% 130%,
        #FFA12E 0%, #FF3B00 18%, #FF0000 32%,
        rgba(255, 0, 0, 0.30) 50%, rgba(10, 11, 13, 0) 75%);
      pointer-events: none;
      z-index: 1;
    }
    .cover__top {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 56px;
      position: relative; z-index: 2;
    }
    .cover__top .left { display: flex; align-items: center; gap: 14px; }
    .cover__top .id {
      font-family: var(--font-mono); font-size: 10.5px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--paper); opacity: 0.66;
    }
    .cover__top .id .dot { color: var(--ember); opacity: 1; }
    .cover__h {
      font-weight: 500; font-size: 52px; line-height: 1.02;
      letter-spacing: -0.025em; color: var(--paper);
      margin: 0 0 14px 0; max-width: 92%;
      position: relative; z-index: 2;
    }
    .cover__lead {
      font-size: 14.5px; line-height: 1.55;
      color: var(--paper); opacity: 0.86; max-width: 70%;
      margin: 0; position: relative; z-index: 2;
    }

    /* Section header */
    .sec-h {
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 48px; margin-bottom: 16px;
    }
    .sec-h__l { display: inline-flex; align-items: center; gap: 10px; }
    .sec-h__l .sq {
      display: inline-block; width: 10px; height: 10px; background: var(--ember);
    }
    .sec-h__l .txt {
      font-family: var(--font-mono); font-size: 11px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--paper); opacity: 0.72;
    }
    .sec-h__l .txt .dot { color: var(--ember); opacity: 1; }
    .sec-h__r {
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--paper); opacity: 0.50;
    }

    /* Services 2x2 */
    .services {
      padding: 24px 48px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      background: var(--ink);
    }
    .svc {
      background: rgba(244, 246, 248, 0.04);
      border: 1px solid rgba(244, 246, 248, 0.10);
      padding: 18px 20px 20px;
      display: flex; flex-direction: column; gap: 8px;
    }
    .svc__index {
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); color: var(--ember);
    }
    .svc__h {
      font-weight: 500; font-size: 16px; line-height: 1.25;
      color: var(--paper); margin: 0;
    }
    .svc__p {
      font-size: 12px; line-height: 1.50;
      color: var(--paper); opacity: 0.72; margin: 0;
    }

    /* Cases (rows) */
    .cases { padding: 16px 48px 24px; background: var(--ink); }
    .case-row {
      display: grid;
      grid-template-columns: 130px 1fr 130px;
      gap: 20px; padding: 14px 0;
      border-bottom: 1px solid rgba(244, 246, 248, 0.12);
      align-items: center;
    }
    .case-row:first-child { border-top: 1px solid rgba(244, 246, 248, 0.12); }
    .case-row__tag {
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--paper); opacity: 0.55;
    }
    .case-row__tag .dot { color: var(--ember); opacity: 1; }
    .case-row__desc {
      font-size: 13px; line-height: 1.45; color: var(--paper);
    }
    .case-row__metric {
      font-weight: 500; font-size: 16px; line-height: 1.10;
      color: var(--paper); text-align: right;
    }
    .case-row__metric .arrow { color: var(--ember); margin: 0 4px; }

    /* STAT-BAR strip — full Behance-banner format on deep surface */
    .statbar {
      padding: 36px 48px;
      background: var(--ink);
      border-top: 1px solid rgba(244, 246, 248, 0.12);
      border-bottom: 1px solid rgba(244, 246, 248, 0.12);
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 48px; align-items: center;
    }
    .statbar__brand {
      display: flex; flex-direction: column; gap: 14px;
      padding-right: 28px;
      border-right: 1px solid rgba(244, 246, 248, 0.12);
    }
    .statbar__sqp-row {
      display: flex; align-items: center; gap: 14px;
    }
    .statbar__slogan {
      font-size: 13px; line-height: 1.40;
      color: var(--paper);
    }
    .statbar__nums {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
    }
    .statbar__num-val {
      font-weight: 500; font-size: 56px; line-height: 0.95;
      letter-spacing: -0.025em; color: var(--ember);
    }
    .statbar__num-label {
      font-family: var(--font-mono); font-size: 10.5px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--paper); opacity: 0.66; margin-top: 8px;
    }

    /* Final CTA — BRIGHT ember surface, large ink type */
    .cta-bright {
      margin-top: auto;
      background: linear-gradient(135deg, #FF3B00 0%, #FF5A1F 100%);
      color: var(--ink);
      padding: 36px 48px;
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 28px; align-items: center;
      position: relative; overflow: hidden;
    }
    .cta-bright::after {
      content: "";
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse 50% 100% at 0% 100%,
        rgba(255, 162, 0, 0.55) 0%,
        rgba(255, 162, 0, 0) 60%);
      pointer-events: none;
    }
    .cta-bright > * { position: relative; z-index: 2; }
    .cta-bright__sqp-row {
      display: flex; align-items: center; gap: 12px;
    }
    .cta-bright__sqp-row .label {
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--ink); opacity: 0.78;
    }
    .cta-bright__h {
      font-weight: 500; font-size: 24px; line-height: 1.15;
      letter-spacing: -0.01em; color: var(--ink); margin: 0;
    }
    .cta-bright__btn {
      background: var(--ink); color: var(--paper);
      padding: 14px 22px;
      font-family: var(--font-sans); font-weight: 500; font-size: 13.5px;
      text-decoration: none; border: 1px solid var(--ink); white-space: nowrap;
    }

    /* Foot */
    .doc__foot {
      padding: 14px 48px 18px;
      background: var(--ink);
      display: flex; justify-content: space-between;
      font-family: var(--font-mono); font-size: 10px;
      letter-spacing: var(--tracking-mono); text-transform: uppercase;
      color: var(--paper); opacity: 0.55;
    }
    .doc__foot .dot { color: var(--ember); opacity: 1; }
    """

    body = f"""
<article class="doc">

  <!-- COVER -->
  <header class="cover">
    <div class="cover__top">
      <div class="left">
        {get_logo('logo_full_white')}
        {sq_pair(28)}
      </div>
      <span class="id">ONE-PAGER <span class="dot">·</span> 2026 / V1</span>
    </div>
    <h1 class="cover__h">We build systems,<br/>not just websites.</h1>
    <p class="cover__lead">Senior-level full-stack engineering for SaaS, dashboards, and AI applications. Product partner — not task agency.</p>
  </header>

  <!-- WHAT WE BUILD -->
  <div class="sec-h">
    <div class="sec-h__l">
      <span class="sq"></span>
      <span class="txt">WHAT WE BUILD <span class="dot">·</span> I</span>
    </div>
    <span class="sec-h__r">4 / 4</span>
  </div>
  <section class="services">
    <div class="svc">
      <div class="svc__index">01</div>
      <h3 class="svc__h">SaaS Platforms</h3>
      <p class="svc__p">Multi-tenant systems with auth, billing, and scalable architecture.</p>
    </div>
    <div class="svc">
      <div class="svc__index">02</div>
      <h3 class="svc__h">Dashboards &amp; Admin</h3>
      <p class="svc__p">Internal tools, analytics, reporting, operational interfaces.</p>
    </div>
    <div class="svc">
      <div class="svc__index">03</div>
      <h3 class="svc__h">AI Applications</h3>
      <p class="svc__p">OpenAI and Claude integrations. Workflow automation that ships.</p>
    </div>
    <div class="svc">
      <div class="svc__index">04</div>
      <h3 class="svc__h">Marketplaces</h3>
      <p class="svc__p">Vendor systems, transactions, multi-role architecture.</p>
    </div>
  </section>

  <!-- CASES -->
  <div class="sec-h">
    <div class="sec-h__l">
      <span class="sq"></span>
      <span class="txt">SELECTED WORK <span class="dot">·</span> II</span>
    </div>
    <span class="sec-h__r">3 / 80+</span>
  </div>
  <section class="cases">
    <div class="case-row">
      <div class="case-row__tag">FINTECH <span class="dot">·</span> SAAS</div>
      <div class="case-row__desc">Dashboard rebuild. Materialized rollups, Redis cache.</div>
      <div class="case-row__metric">4.2s <span class="arrow">→</span> 1.5s</div>
    </div>
    <div class="case-row">
      <div class="case-row__tag">HEALTHTECH <span class="dot">·</span> EU</div>
      <div class="case-row__desc">Replaced 4-tool manual workflow with one structured admin.</div>
      <div class="case-row__metric">6 days <span class="arrow">→</span> 0.5</div>
    </div>
    <div class="case-row">
      <div class="case-row__tag">E-COMMERCE <span class="dot">·</span> DTC</div>
      <div class="case-row__desc">WooCommerce → headless Next.js + Shopify Storefront.</div>
      <div class="case-row__metric">−65%</div>
    </div>
  </section>

  <!-- NUMBERS (stat-bar with brand on left) -->
  <div class="sec-h">
    <div class="sec-h__l">
      <span class="sq"></span>
      <span class="txt">NUMBERS <span class="dot">·</span> III</span>
    </div>
    <span class="sec-h__r">VERIFIED</span>
  </div>
  <section class="statbar">
    <div class="statbar__brand">
      <div class="statbar__sqp-row">
        {sq_pair(32)}
      </div>
      <div class="statbar__slogan">We build systems,<br/>not just websites.</div>
    </div>
    <div class="statbar__nums">
      <div>
        <div class="statbar__num-val">5+</div>
        <div class="statbar__num-label">YEARS / DEV</div>
      </div>
      <div>
        <div class="statbar__num-val">80+</div>
        <div class="statbar__num-label">PROJECTS</div>
      </div>
      <div>
        <div class="statbar__num-val">100%</div>
        <div class="statbar__num-label">JOB SCORE</div>
      </div>
    </div>
  </section>

  <!-- CTA — bright ember band -->
  <footer class="cta-bright">
    <div class="cta-bright__sqp-row">
      {sq_pair(28)}
    </div>
    <h3 class="cta-bright__h">Built for teams that need<br/>real technical execution.</h3>
    <a class="cta-bright__btn" href="mailto:info@calibersystems.io">Let's talk →</a>
  </footer>

  <div class="doc__foot">
    <span>CALIBER SYSTEMS <span class="dot">·</span> ONE-PAGER</span>
    <span>01 / 2026 <span class="dot">·</span> V1</span>
  </div>

</article>
"""
    html = head("Caliber Systems · One-Pager", extra) + body + FOOT
    return build('03-onepager.html', html)


if __name__ == "__main__":
    build_proposal()
    build_case()
    build_onepager()
    print("\nAll three v3 artifacts built with square-pair + stat-bar.")
