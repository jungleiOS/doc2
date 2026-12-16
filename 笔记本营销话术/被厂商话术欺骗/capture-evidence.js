const path = require('path');
const puppeteer = require('puppeteer-core');

// v3：JS 删除所有 fixed/sticky 悬浮元素；京东案带 sld 参数走移动站
async function cleanFixed(page) {
  await page.evaluate(() => {
    document.querySelectorAll('*').forEach(el => {
      const s = getComputedStyle(el);
      if (s.position === 'fixed' || s.position === 'sticky') el.remove();
    });
  });
}

(async () => {
  const dir = __dirname;
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: 'new',
  });

  // 1. 京东自营参数货不对板（移动站 + sld）
  try {
    const p = await browser.newPage();
    await p.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1');
    await p.setViewport({ width: 750, height: 1200, deviceScaleFactor: 2 });
    await p.goto('https://tousu.sina.cn/complaint/view/17387335488/?sld=82fffc0d83de77963ad523f90f2f6da6&vt=4', { waitUntil: 'networkidle2', timeout: 45000 });
    await new Promise(r => setTimeout(r, 3500));
    const title = await p.evaluate(() => document.body.innerText.slice(0, 120));
    console.log('JD page head:', JSON.stringify(title));
    await cleanFixed(p);
    await p.screenshot({ path: path.resolve(dir, 'raw-黑猫投诉-京东自营参数货不对板.png'), clip: { x: 0, y: 0, width: 750, height: 1700 } });
    console.log('OK jd');
  } catch (e) { console.log('FAIL jd', e.message); }

  // 2. 联想小新重截（去悬浮条）
  try {
    const m = await browser.newPage();
    await m.setUserAgent('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1');
    await m.setViewport({ width: 750, height: 1200, deviceScaleFactor: 2 });
    await m.goto('https://tousu.sina.cn/complaint/view/17352439452/', { waitUntil: 'networkidle2', timeout: 45000 });
    await new Promise(r => setTimeout(r, 3000));
    await cleanFixed(m);
    await m.screenshot({ path: path.resolve(dir, 'raw-黑猫投诉-联想小新20小时续航.png'), clip: { x: 0, y: 0, width: 750, height: 1750 } });
    console.log('OK lenovo');
  } catch (e) { console.log('FAIL lenovo', e.message); }

  await browser.close();
})();
