/* eslint-disable @typescript-eslint/no-require-imports -- Node validation CLI. */
// Run against a production server. Playwright is supplied externally; no app dependency.
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const fs = require('node:fs');
const zlib = require('node:zlib');
const path = require('node:path');
(async () => {
  const phase = process.argv[2] || 'v1';
  const dir = path.resolve('docs/validation', phase);
  fs.mkdirSync(dir, { recursive: true });
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const results = [];
  for (const width of [360, 390, 768, 1440]) for (const theme of ['light', 'dark']) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme });
    const page = await context.newPage();
    await page.goto('http://localhost:3000');
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${dir}/${width}-${theme}.png`, fullPage: true });
    results.push({ width, theme, overflow: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth) });
    await context.close();
  }
  const runs = [];
  for (let i = 0; i < 3; i++) {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 100000 });
    await page.addInitScript(() => {
      window.metrics = { lcp: 0, cls: 0 };
      new PerformanceObserver(list => { for (const e of list.getEntries()) window.metrics.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver(list => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.metrics.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto('http://localhost:3000');
    await page.waitForTimeout(7000);
    runs.push(await page.evaluate(() => ({ ...window.metrics, scripts: [...document.scripts].map(s => s.src).filter(s => s.includes('/_next/')) })));
    await context.close();
  }
  const scripts = [...new Set(runs[0].scripts)];
  let gzip = 0;
  for (const url of scripts) gzip += zlib.gzipSync(Buffer.from(await (await fetch(url)).arrayBuffer())).length;
  fs.writeFileSync(`${dir}/results.json`, JSON.stringify({ results, runs, initialScriptGzipBytes: gzip }, null, 2));
  await browser.close();
})();
