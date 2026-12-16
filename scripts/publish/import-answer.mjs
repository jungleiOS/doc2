#!/usr/bin/env node
// 知乎回答一键导入脚本（v2：走编辑器「导入」真实交互 + FileChooser）
// 用法：scripts/publish/import-answer.sh <定稿md路径> [问题URL]
//（sh 包装器把参数写入 /tmp/ego-import-args.json 后调本脚本；也可直接
//  ego-browser nodejs < 本脚本，但需事先写好该 json：{"md":"...","url":"..."}）
// 流程：接管 zhihu-draft 空间 → 打开问题页编辑器 → 清空编辑器（先退格再前删）
//   → 点「导入」→ 弹窗选「导入文档」→ 点「选择本地文档」→ FileChooser 选择本地 md
//   → 点「确认导入」类按钮 → 轮询校验正文与图片。
// 前提：
//   1. md 里的图片必须是图床外链（先跑 image-host-upload），导入器只认 http(s) 图；
//   2. md 首行一级标题（# ...）自动去掉（知乎回答不需要标题）；
//   3. md 文尾「图片溯源映射」HTML 注释块自动剥掉（标注「发布前删除」的那段）。
// 绝不点发布按钮，最后一步留给作者。
const fs = await import('node:fs');
const path = await import('node:path');

let args = {};
try { args = JSON.parse(fs.readFileSync('/tmp/ego-import-args.json', 'utf8')); } catch {}
const mdPath = args.md;
const questionUrl = args.url;
if (!mdPath) {
  console.error('用法：scripts/publish/import-answer.sh <定稿md路径> [问题URL]');
  process.exit(1);
}

// ---------- 1. 准备导入用 md ----------
const REPO = '/Users/jiangjun/Documents/kimi/Workspaces/zhihu';
const raw = fs.readFileSync(path.isAbsolute(mdPath) ? mdPath : path.join(REPO, mdPath), 'utf8');
const kept = [];
for (const l of raw.split('\n')) {
  if (/^<!--\s*图片溯源映射/.test(l)) break; // 只剥文尾图片溯源映射块，不误判 <!-- 判断句 -->
  if (/^#\s/.test(l)) continue;      // 回答标题 = 问题标题，不导入
  kept.push(l.replace(/<!--\s*判断句\s*-->/g, ''));
}
const md = kept.join('\n').trim() + '\n';
const imgUrls = [...md.matchAll(/!\[.*?\]\((https?:\/\/[^)]+)\)/g)].map(m => m[1]);
if (!imgUrls.length) console.log('⚠️ 文中没有外链图，导入后需手动处理图片');
const tmpMd = path.join('/tmp', path.basename(mdPath));
fs.writeFileSync(tmpMd, md);
console.log(`导入文件 ${tmpMd}，外链图 ${imgUrls.length} 张`);

// ---------- 2. 接管空间与页面 ----------
// 每个问题申请独立 space（默认 zhihu-draft-<问题id>），跨会话互不抢占；
// 同一问题重跑复用同名 space 续接。控制权在用户侧默认不抢（EGO_TAKEOVER=1 显式接管）。
const url = questionUrl || (raw.match(/https:\/\/www\.zhihu\.com\/question\/\d+/) || [])[0];
if (!url) { console.error('找不到问题 URL，请作为第二个参数传入'); process.exit(1); }
const qid = (url.match(/question\/(\d+)/) || [])[1];
const spaceName = args.space || `zhihu-draft-${qid}`;
const spaces = await listTaskSpaces();
const sEntry = spaces.find(s => s.name === spaceName);
if (sEntry && (sEntry.ownership === 'user' || sEntry.ownership === 'agentDelegatedToUser') && !process.env.EGO_TAKEOVER) {
  console.error(`space '${spaceName}' 控制权在用户侧（${sEntry.ownership}），默认不抢占。等对方释放后重跑，或 EGO_TAKEOVER=1 显式接管`);
  process.exit(1);
}
const task = !sEntry
  ? await taskSpace(spaceName)
  : sEntry.ownership === 'user'
    ? await claimTaskSpace(sEntry.id)
    : sEntry.ownership === 'agentDelegatedToUser'
      ? await takeOverTaskSpace(sEntry.id)
      : await taskSpace(sEntry.id);
console.log(`space: ${spaceName} (id=${task.spaceId})`);

const tabs = await task.tabs();
let entry = tabs.find(t => (t.url || '').includes(`question/${qid}`));
let page;
if (entry) {
  page = entry.label ? task.page(entry.label) : await task.adopt(entry.page);
  console.log('复用已有问题标签页');
} else {
  page = task.page('p1');
  await page.goto(url, { waitUntil: 'load' });
  console.log('已打开问题页');
}
await page.waitForSelector('.public-DraftEditor-content[contenteditable=true]', { state: 'attached', timeout: 15000 }).catch(() => {});

// ---------- 3. 确保编辑器打开 ----------
let hasEditor = await page.evaluate(`!!document.querySelector('.public-DraftEditor-content[contenteditable=true]')`);
if (!hasEditor) {
  const clicked = await page.evaluate(`(()=>{
    const btns=[...document.querySelectorAll('button')];
    const b=btns.find(x=>{const t=(x.innerText||'').replace(/[\\u200b\\s]/g,'');return t==='写回答'||t==='编辑回答';});
    if(!b) return 'no-button';
    b.click(); return 'clicked:'+b.innerText.trim();
  })()`);
  console.log('打开编辑器:', clicked);
  if (clicked === 'no-button') { console.error('找不到写回答按钮'); process.exit(1); }
  await page.waitForSelector('.public-DraftEditor-content[contenteditable=true]', { state: 'attached', timeout: 15000 });
}

// ---------- 4. 清空编辑器（真实键盘 selectAll+Backspace；Draft.js 状态只认 trusted 输入，
//      fill/clear 仅支持原生 input/textarea，对 contenteditable 无效，改 innerText 会假清空） ----------
const ED = '.public-DraftEditor-content[contenteditable=true]';
await page.click(ED).catch(() => {});
await page.evaluate(`document.querySelector(${JSON.stringify(ED)}).focus()`);
let cleared = false;
for (let round = 0; round < 15; round++) {
  await page.keyboard.press('Meta+a');
  await new Promise(r => setTimeout(r, 300));
  await page.keyboard.press('Backspace');
  await new Promise(r => setTimeout(r, 700));
  const st = await page.evaluate(`(()=>{const e=document.querySelector('.public-DraftEditor-content');return JSON.stringify({chars:e.innerText.trim().length, blocks:e.querySelectorAll('[data-block]').length, imgs:e.querySelectorAll('img').length})})()`);
  const s = JSON.parse(st);
  console.log(`清空${round}: 字数=${s.chars} 块=${s.blocks} 图=${s.imgs}`);
  if (s.chars === 0 && s.blocks <= 1 && s.imgs === 0) { cleared = true; break; }
}
if (!cleared) {
  console.error('清场未干净，为避免内容叠加已中止，请人工清空编辑器后重跑');
  process.exit(1);
}

// ---------- 5. 点「导入」→ 菜单「导入文档」→ 「选择本地文档」→ 文件框 ----------
// 0) 关掉可能残留的上一次弹窗，保证从干净状态开始
await page.evaluate(`(()=>{
  const m=document.querySelector('.Modal--default');
  if(m){ document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',keyCode:27,which:27,bubbles:true})); }
  const mask=document.querySelector('.Modal-backdrop');
  if(mask) mask.click();
})()`).catch(() => {});
await new Promise(r => setTimeout(r, 600));
// 5.1 工具栏「导入」按钮（ToolbarButton，点击后弹出菜单）
const importClicked = await page.evaluate(`(()=>{
  const b=[...document.querySelectorAll('button.ToolbarButton')].find(x=>/导入/.test(x.innerText||''));
  if(!b) return 0;
  b.click(); return 1;
})()`);
console.log('点工具栏「导入」:', importClicked);
if (!importClicked) { console.error('没找到导入按钮'); process.exit(1); }
await page.waitForSelector('.ToolbarV3Menu-container .Menu button[aria-label=导入文档]', { state: 'visible', timeout: 8000 });

// 5.2 菜单里点「导入文档」（aria-label 定位，菜单项是 button 不是 li）
const docTab = await page.evaluate(`(()=>{
  const b=document.querySelector('.ToolbarV3Menu-container .Menu button[aria-label=导入文档]') || document.querySelector('button[aria-label=导入文档]');
  if(!b) return 'not-found';
  b.click(); return 'clicked';
})()`);
console.log('选「导入文档」:', docTab);
if (docTab !== 'clicked') { console.error('没找到导入文档菜单项'); process.exit(1); }
await page.waitForSelector('.Modal--default', { state: 'visible', timeout: 8000 });
console.log('导入弹窗已打开');

// 5.3 点弹窗上传区（role=button 的拖放区），用 FileChooser 选本地 md；
//     弹窗内另有隐藏 input[type=file accept~=.md]，文件框方案失败时兜底直接喂它
let fileSet = false;
try {
  const chooserPromise = page.waitForFileChooser({ timeout: 10000 });
  await page.evaluate(`(()=>{
    const panel=document.querySelector('.Modal--default [role=tabpanel]');
    const area=panel ? panel.querySelector('[role=button]') : null;
    if(area) area.click();
  })()`);
  const chooser = await chooserPromise;
  await chooser.setFiles(tmpMd);
  fileSet = true;
  console.log('已通过文件框选择:', tmpMd);
} catch (e) {
  console.log('文件框路径失败，改用隐藏 input:', String(e).slice(0, 120));
}
if (!fileSet) {
  await page.setInputFiles('.Modal input[type=file][accept*=md]', [tmpMd]);
  console.log('已通过隐藏 input 注入:', tmpMd);
}

// ---------- 6. 导入确认（覆盖/确认导入） ----------
for (let i = 0; i < 8; i++) {
  const clicked = await page.evaluate(`(()=>{
    const b=[...document.querySelectorAll('button')].find(x=>/确认导入|确认|覆盖|替换/.test((x.innerText||'').trim()) && x.offsetParent!==null);
    if(b){b.click();return b.innerText.trim();} return '';
  })()`);
  if (clicked) { console.log('点了确认按钮:', clicked); break; }
  await new Promise(r => setTimeout(r, 1000));
}

// ---------- 7. 轮询校验（导入是后台转换，拉外链图更慢） ----------
const expectChars = md.replace(/[#*!()[\]-]/g, '').length;
// 结尾校验标记：取正文最后一个非空行的前 12 字（每篇稿子的结尾句不同）
const tailMark = (md.split('\n').filter(l => l.trim() && !l.trim().startsWith('!') && !l.trim().startsWith('图源')).pop() || '').replace(/[#*!()[\]> -]/g, '').slice(0, 12);
let ok = false;
for (let i = 0; i < 40; i++) {
  await new Promise(r => setTimeout(r, 3000));
  const st = await page.evaluate(`(()=>{
    const e=document.querySelector('.public-DraftEditor-content');
    if(!e) return null;
    const t=e.innerText;
    const norm=t.replace(/[#*!()[\\]>\\- ]/g,'');
    const imgs=[...e.querySelectorAll('img')];
    const zhimg=imgs.filter(i=>/zhimg\\.com|pic-private\\.zhihu/.test(i.src)).length;
    const remote=imgs.filter(i=>/^https?:/.test(i.src)&&!/zhimg|pic-private/.test(i.src)).length;
    const tail=(norm.match(new RegExp(${JSON.stringify(tailMark)}.replace(/[.*+?^$\{\}()|\[\]\\]/g,'\\$&'),'g'))||[]).length;
    return JSON.stringify({chars:t.length, blocks:e.querySelectorAll('[data-block]').length, imgs:imgs.length, zhimg, remote, tail, head:t.slice(0,30)});
  })()`);
  if (!st) continue;
  const s = JSON.parse(st);
  console.log(`轮询${i}: 字数=${s.chars} 块=${s.blocks} 图=${s.imgs}(知乎图床${s.zhimg}) 外链残留=${s.remote} 结尾段重复=${s.tail}`);
  const textOk = s.chars > expectChars * 0.5 && (!tailMark || s.tail >= 1);
  const imgOk = imgUrls.length === 0 || (s.imgs === imgUrls.length && s.zhimg === imgUrls.length && s.remote === 0);
  if (textOk && imgOk) {
    await new Promise(r => setTimeout(r, 4000));
    const st2 = JSON.parse(await page.evaluate(`(()=>{const e=document.querySelector('.public-DraftEditor-content');const imgs=[...e.querySelectorAll('img')];return JSON.stringify({chars:e.innerText.length,imgs:imgs.length,zhimg:imgs.filter(i=>/zhimg\\.com|pic-private\\.zhihu/.test(i.src)).length,remote:imgs.filter(i=>/^https?:/.test(i.src)&&!/zhimg|pic-private/.test(i.src)).length})})()`));
    console.log('确认轮:', JSON.stringify(st2));
    ok = imgUrls.length === 0 || (st2.imgs === imgUrls.length && st2.zhimg === imgUrls.length && st2.remote === 0);
    if (ok && st2.chars > expectChars * 0.5) break;
    ok = false;
  }
}
try { fs.unlinkSync(tmpMd); } catch {}
console.log(ok ? '✅ 导入完成，请到编辑器检查后点发布' : '⚠️ 校验未完全通过，请人工检查编辑器');
