// 知乎编辑器：清空 → 点「导入文档」→ 选择本地 md 文件 → 校验结果
// 用法: scripts/publish/import-doc.sh <定稿md路径>
import fs from 'fs';

const ARGS = JSON.parse(fs.readFileSync('/tmp/ego-import-args.json', 'utf8'));
const mdPath = fs.realpathSync(ARGS.md);
const qid = '2107122923723138725';
const q = (s) => JSON.stringify(s);

const spaces = await listTaskSpaces();
const sEntry = spaces.find(s => s.name === 'zhihu-draft') || spaces[0];
const task = await taskSpace(sEntry.id ?? 'zhihu-draft');
const tabs = await task.tabs();
let entry = tabs.find(t => (t.url || '').includes(`question/${qid}`));
let page;
if (entry) page = entry.label ? await task.page(entry.label) : await task.adopt(entry.page);
else { console.error('未找到问题标签页'); process.exit(1); }
console.log('已接管标签页:', entry.url);

const ED = '.public-DraftEditor-content[contenteditable=true]';
await page.waitForSelector(ED, { state: 'attached', timeout: 15000 }).catch(() => {});
const state0 = await page.evaluate('(()=>{const e=document.querySelector(' + q(ED) + ');if(!e)return "no-editor";e.focus();return JSON.stringify({chars:e.innerText.length});})()');
console.log('接管时编辑器:', state0);

// ---------- 1. 清空编辑器 ----------
await page.evaluate('(()=>{const e=document.querySelector(' + q(ED) + ');e.focus();})()');
await page.keyboard.press('Meta+a');
await new Promise(r => setTimeout(r, 500));
await page.keyboard.press('Backspace');
await new Promise(r => setTimeout(r, 1000));
const st1 = await page.evaluate('(()=>{const e=document.querySelector(' + q(ED) + ');return JSON.stringify({chars:e.innerText.length});})()');
console.log('清空后:', st1);
if (JSON.parse(st1).chars > 100) { console.error('清空失败，终止'); process.exit(1); }

// ---------- 2. 找到「导入文档」入口 ----------
const importInfo = await page.evaluate(`JSON.stringify([...document.querySelectorAll('button, [role=button], input[type=file]')].map((b,idx)=>({idx,tag:b.tagName,text:(b.innerText||b.value||b.getAttribute('aria-label')||'').trim().slice(0,20),accept:b.accept||''})).filter(x=>/导入|file/.test(x.text+x.accept)))`);
console.log('导入相关元素:', importInfo);

// 不点按钮（会弹原生对话框），直接把文件喂给导入 input
await page.keyboard.press('Escape');
await new Promise(r => setTimeout(r, 500));
const inputs = JSON.parse(await page.evaluate('JSON.stringify([...document.querySelectorAll("input[type=file]")].map((x,idx)=>({idx,accept:x.accept||""})))'));
const target = inputs.find(x => /\.md/.test(x.accept));
if (!target) { console.error('找不到导入 input'); process.exit(1); }
console.log('导入 input idx=', target.idx, 'accept=', target.accept);
await page.setInputFiles('input[type=file][accept*=".md"]', [mdPath]);
console.log('已喂入文件:', mdPath);

// ---------- 3. 导入弹窗：选文件行 → 点确认 ----------
let confirmed = false;
for (let p = 0; p < 15; p++) {
  await new Promise(r => setTimeout(r, 1000));
  const st = await page.evaluate(`(()=>{const m=document.querySelector('.Modal--default');if(!m)return 'no-modal';const rows=[...m.querySelectorAll('li,[class*=item],[class*=file]')];const r=rows.find(x=>/md|Andarium/.test(x.innerText||''));if(r)r.click();return 'row-clicked';})()`);
  if (st === 'row-clicked') {
    await new Promise(r => setTimeout(r, 800));
    const btn = await page.evaluate(`(()=>{const bs=[...document.querySelectorAll('.Modal--default button')];const ok=bs.find(b=>!/取消|关闭/.test(b.innerText||'')&&!b.disabled);if(!ok)return 'no-btn';ok.click();return 'confirmed';})()`);
    console.log('弹窗确认:', btn);
    if (btn === 'confirmed') { confirmed = true; break; }
  }
}
if (!confirmed) console.log('未捕获弹窗确认（可能已自动导入）');

// ---------- 3. 等转换完成 ----------
const expectChars = 1500;
let ok = false;
for (let p = 0; p < 30; p++) {
  await new Promise(r => setTimeout(r, 2000));
  const st = await page.evaluate('(()=>{const e=document.querySelector(' + q(ED) + ');if(!e)return "{}";const im=[...e.querySelectorAll("img")];return JSON.stringify({chars:e.innerText.length,imgs:im.length,zh:im.filter(x=>/zhimg|pic-private/.test(x.src)).length,h2:e.querySelectorAll("h2").length});})()');
  const c = JSON.parse(st);
  console.log('轮询', p, st);
  if (c.chars > expectChars && c.zh >= 4) { ok = true; break; }
}
console.log(ok ? '✅ 导入完成，请检查编辑器后点发布' : '⚠️ 导入未达预期，请人工检查');
