import puppeteer from '/Users/jiangjun/Documents/kimi/Workspaces/zhihu/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js';
import path from 'node:path';

const [url, out, mode = 'full'] = process.argv.slice(2);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled', '--disable-dev-shm-usage', '--hide-scrollbars'],
});
const page = await browser.newPage();
await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36');
await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 2 });
await page.setExtraHTTPHeaders({ 'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8' });

try {
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await new Promise(r => setTimeout(r, 3500));
  // try dismissing common popups / expand "全文" buttons
  for (const sel of ['.close', '.btn-close', '.dialog-close', '[class*=close]']) {
    try { await page.click(sel, { timeout: 300 }); } catch {}
  }
  await new Promise(r => setTimeout(r, 1000));
  const title = await page.title();
  console.log('TITLE:', title);
  const textLen = await page.evaluate(() => document.body.innerText.length);
  console.log('BODY_TEXT_LEN:', textLen);

  let opts = { path: out };
  if (mode === 'viewport') opts.fullPage = false;
  else opts.fullPage = true;
  await page.screenshot(opts);
  console.log('SAVED:', out);
} catch (e) {
  console.error('ERROR:', e.message);
  process.exitCode = 1;
} finally {
  await browser.close();
}
