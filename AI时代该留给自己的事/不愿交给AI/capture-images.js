const puppeteer = require('puppeteer-core');
const path = require('path');

const dir = __dirname;

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: 'new',
  });

  // 图1：MIT 官方项目页真实截图
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1100, deviceScaleFactor: 2 });
    await page.goto('https://www.media.mit.edu/projects/your-brain-on-chatgpt/overview/', { waitUntil: 'networkidle2', timeout: 60000 });
    await new Promise(r => setTimeout(r, 2500));
    await page.screenshot({ path: path.join(dir, '图1-MIT认知债务研究官方页.png'), type: 'png' });
    await page.close();
    console.log('OK: 图1');
  }

  // 图2/3/4：自制示意图
  const shots = [
    { file: '示意2.html', out: '图2-能力长在谁身上示意.png' },
    { file: '示意3.html', out: '图3-自动化偏见两类错误示意.png' },
    { file: '示意4.html', out: '图4-两个问题判断流程.png' },
  ];
  for (const s of shots) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1100, height: 760, deviceScaleFactor: 2 });
    await page.goto('file://' + path.join(dir, s.file), { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    await new Promise(r => setTimeout(r, 400));
    const el = await page.$('#shot');
    await el.screenshot({ path: path.join(dir, s.out), type: 'png' });
    await page.close();
    console.log('OK:', s.out);
  }

  await browser.close();
})();
