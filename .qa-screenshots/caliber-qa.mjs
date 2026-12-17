import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const BASE = 'http://127.0.0.1:3456';
const OUT = '/Users/caliber/Home/Projects/Caliber-Website/azurio/.qa-screenshots';
fs.mkdirSync(OUT, { recursive: true });

const report = { desktop: {}, mobile: {}, cases: {}, contact: {}, notes: [] };

async function measureOverflow(page) {
  return page.evaluate(() => {
    const doc = document.documentElement;
    const body = document.body;
    const scrollW = Math.max(doc.scrollWidth, body.scrollWidth);
    const clientW = doc.clientWidth;
    const overflowing = [];
    for (const el of document.querySelectorAll('body *')) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && (r.right > clientW + 2 || r.left < -2)) {
        const tag = el.tagName.toLowerCase();
        const cls = (el.className && typeof el.className === 'string') ? el.className.slice(0, 80) : '';
        overflowing.push({ tag, cls, left: Math.round(r.left), right: Math.round(r.right) });
        if (overflowing.length >= 8) break;
      }
    }
    return { scrollW, clientW, hasHScroll: scrollW > clientW + 1, overflowing };
  });
}

async function collectLinks(page) {
  return page.evaluate(() => {
    const pick = (sel) => [...document.querySelectorAll(sel)].map(a => ({
      text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80),
      href: a.getAttribute('href') || '',
    }));
    return {
      ctas: pick('a[href*="contact"], a.caliber-signal-btn'),
      works: pick('a[href*="works"], a[href*="bluenile"], a[href*="quechua"], a[href*="wuvo"]'),
      services: pick('a[href*="/services/"]'),
      projects: [...document.querySelectorAll('.mxd-project-item a, .mxd-project-item__name a')].map(a => ({
        text: (a.textContent || '').replace(/\s+/g, ' ').trim(),
        href: a.getAttribute('href') || '',
      })),
      headings: {
        h1: [...document.querySelectorAll('h1')].map(h => h.innerText.replace(/\s+/g, ' ').trim()),
        h2: [...document.querySelectorAll('h2')].map(h => h.innerText.replace(/\s+/g, ' ').trim()),
        h3: [...document.querySelectorAll('h3')].map(h => h.innerText.replace(/\s+/g, ' ').trim()),
      },
      visibleTextSample: document.body.innerText.slice(0, 1200),
    };
  });
}

async function keyboardFocusAudit(page) {
  const focused = [];
  for (let i = 0; i < 25; i++) {
    await page.keyboard.press('Tab');
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(),
        text: (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60),
        href: el.getAttribute?.('href') || null,
        outline: cs.outlineStyle + ' ' + cs.outlineWidth + ' ' + cs.outlineColor,
        boxShadow: cs.boxShadow,
        outlineOffset: cs.outlineOffset,
        visible: r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.opacity !== '0',
      };
    });
    if (info) focused.push(info);
  }
  const useful = focused.filter(f => f.href || f.tag === 'button' || f.tag === 'a' || f.tag === 'input');
  const withVisibleFocus = useful.filter(f =>
    (f.outline && !f.outline.startsWith('none ') && !f.outline.includes(' 0px')) ||
    (f.boxShadow && f.boxShadow !== 'none')
  );
  return { tabStopsSample: useful.slice(0, 12), focusIndicatorCount: withVisibleFocus.length, totalUseful: useful.length };
}

async function auditViewport(label, viewport) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    colorScheme: 'dark',
  });
  const page = await context.newPage();
  const result = { viewport, pages: {} };

  // Local page
  await page.goto(`${BASE}/uk/website-development-ivano-frankivsk`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('h1', { timeout: 15000 });
  await page.waitForTimeout(1200);
  const localShot = path.join(OUT, `pw-${label}-local-top.png`);
  await page.screenshot({ path: localShot, fullPage: false });
  const localFull = path.join(OUT, `pw-${label}-local-full.png`);
  await page.screenshot({ path: localFull, fullPage: true });

  // Scroll to services
  const servicesY = await page.evaluate(() => {
    const h = [...document.querySelectorAll('h2')].find(x => /Web\. Mobile\. Hardware/i.test(x.innerText));
    if (!h) return null;
    h.scrollIntoView({ block: 'start' });
    return h.getBoundingClientRect().top + window.scrollY;
  });
  await page.waitForTimeout(400);
  const servicesShot = path.join(OUT, `pw-${label}-local-services.png`);
  await page.screenshot({ path: servicesShot, fullPage: false });

  // Works section
  await page.evaluate(() => {
    const h = [...document.querySelectorAll('h2')].find(x => /Роботи/i.test(x.innerText));
    h?.scrollIntoView({ block: 'start' });
  });
  await page.waitForTimeout(500);
  const worksShot = path.join(OUT, `pw-${label}-local-works.png`);
  await page.screenshot({ path: worksShot, fullPage: false });

  const links = await collectLinks(page);
  const overflow = await measureOverflow(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  const focus = await keyboardFocusAudit(page);

  // Probe CTAs by navigating (no form submit)
  const contactHref = links.ctas.find(c => c.href.includes('contact'))?.href || '/uk/contact';
  const contactUrl = contactHref.startsWith('http') ? contactHref : `${BASE}${contactHref}`;
  const contactRes = await page.goto(contactUrl, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(500);
  const contactShot = path.join(OUT, `pw-${label}-contact.png`);
  await page.screenshot({ path: contactShot, fullPage: false });
  const contactOk = contactRes?.ok() && (await page.locator('form, #contact-form, input[name="name"]').count()) > 0;

  // Home UK + teaser
  await page.goto(`${BASE}/uk`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1000);
  const homeTop = path.join(OUT, `pw-${label}-home-top.png`);
  await page.screenshot({ path: homeTop, fullPage: false });
  const teaser = await page.evaluate(() => {
    const link = document.querySelector('a[href*="website-development-ivano-frankivsk"]');
    if (link) link.scrollIntoView({ block: 'center' });
    return {
      found: !!link,
      text: link ? (link.textContent || '').replace(/\s+/g, ' ').trim() : null,
      href: link?.getAttribute('href') || null,
      heading: [...document.querySelectorAll('h2')].map(h => h.innerText.replace(/\s+/g,' ').trim()).find(t => /Україні|Івано/i.test(t)) || null,
    };
  });
  await page.waitForTimeout(400);
  const homeTeaserShot = path.join(OUT, `pw-${label}-home-teaser.png`);
  await page.screenshot({ path: homeTeaserShot, fullPage: false });
  const homeOverflow = await measureOverflow(page);

  // Follow project external links status (HEAD via request)
  const projectChecks = [];
  for (const p of links.projects.filter(p => p.href.startsWith('http')).slice(0, 6)) {
    try {
      const res = await context.request.fetch(p.href, { method: 'GET', maxRedirects: 5, timeout: 15000 });
      projectChecks.push({ text: p.text, href: p.href, status: res.status() });
    } catch (e) {
      projectChecks.push({ text: p.text, href: p.href, status: 'error', error: String(e.message || e) });
    }
  }

  result.pages.local = {
    screenshots: { top: localShot, full: localFull, services: servicesShot, works: worksShot },
    headings: links.headings,
    ctas: links.ctas,
    services: links.services,
    projects: links.projects,
    overflow,
    focus,
    servicesY,
  };
  result.pages.contact = { ok: contactOk, status: contactRes?.status(), screenshot: contactShot };
  result.pages.home = { teaser, overflow: homeOverflow, screenshots: { top: homeTop, teaser: homeTeaserShot } };
  result.projectChecks = projectChecks;

  await browser.close();
  return result;
}

const desktop = await auditViewport('desktop', { width: 1440, height: 900 });
const mobile = await auditViewport('mobile', { width: 390, height: 844 });

const outPath = path.join(OUT, 'qa-report.json');
fs.writeFileSync(outPath, JSON.stringify({ desktop, mobile }, null, 2));
console.log(JSON.stringify({ desktop, mobile }, null, 2));
