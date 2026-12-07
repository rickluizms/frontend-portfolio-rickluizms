/* eslint-disable @typescript-eslint/no-require-imports -- Node validation CLI. */
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  let success = false;
  const api = [];
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (['/stats', '/languages/stats', '/summaries'].includes(url.pathname)) {
      api.push({ path: url.pathname, success });
      if (!success) return route.fulfill({ status: 503, json: { detail: 'Test outage' } });
      const overall = { total_days: 30, total_hours: 120, total_seconds: 432000, average_hours_per_day: 4, average_seconds_per_day: 14400, top_language: 'Python', top_editor: 'VS Code' };
      const languages = [{ name: 'Python', total_seconds: 432000, total_hours: 120, percentage: 100 }];
      const summaries = [{ id: 1, date: '2026-12-01', total_seconds: 14400 }];
      return route.fulfill({ json: url.pathname === '/stats' ? overall : url.pathname === '/languages/stats' ? languages : summaries });
    }
    await route.continue();
  });
  await page.goto('http://localhost:3000');
  await page.getByText('Não foi possível carregar as estatísticas.').waitFor();
  success = true;
  await page.getByRole('button', { name: 'Tentar novamente' }).click();
  await page.getByText('120h', { exact: true }).waitFor();
  const headings = page.locator('#about h3');
  assert.equal(await headings.count(), 4);
  const nav = page.getByRole('navigation', { name: 'Especialidades' });
  for (const index of [0, 1, 2, 3, 2, 1, 0]) {
    const link = nav.getByRole('link').nth(index);
    await link.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(100);
    const href = await link.getAttribute('href');
    assert.equal(new URL(page.url()).hash, href);
    const y = await page.locator(href).evaluate(el => el.getBoundingClientRect().top);
    assert(y >= 70 && y < 310, `Anchor offset ${y}`);
    assert.equal(await link.getAttribute('aria-current'), 'location');
  }
  await nav.getByRole('link').first().focus();
  const focused = await page.evaluate(() => document.activeElement.getAttribute('href'));
  await headings.nth(3).evaluate(el => el.scrollIntoView());
  await page.waitForTimeout(100);
  assert.equal(await page.evaluate(() => document.activeElement.getAttribute('href')), focused);
  assert.equal(await nav.getByRole('link').nth(3).getAttribute('aria-current'), 'location');
  const trigger = page.getByRole('button', { name: /Visualizar Workflow/i });
  await trigger.click();
  await page.getByRole('dialog').waitFor();
  await page.locator('n8n-demo').waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('dialog').waitFor({ state: 'hidden' });
  await page.waitForFunction(() => document.activeElement?.getAttribute('aria-label')?.startsWith('Visualizar Workflow'));
  for (const pathname of ['/cnpj-datalake', '/robots.txt', '/sitemap.xml']) {
    const response = await page.request.get(`http://localhost:3000${pathname}`);
    assert.equal(response.status(), 200, pathname);
  }
  await page.goto('http://localhost:3000/#automacao-integracao');
  await page.waitForTimeout(200);
  assert((await page.locator('#automacao-integracao').boundingBox()).y >= 70);
  assert.equal(errors.length, 0, errors.join('\n'));
  fs.writeFileSync('docs/validation/acceptance.json', JSON.stringify({ passed: true, api, pageErrors: errors, checks: ['stats error and retry to success', 'four keyboard anchors both directions', 'passive focus preservation', 'direct fragment', 'n8n element, Escape and restored focus', 'project route, robots and sitemap'] }, null, 2));
  await browser.close();
  console.log('Acceptance checks passed');
})().catch(e => { console.error(e); process.exit(1); });
