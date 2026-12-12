import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function fail(message) {
  console.error(`Pages 配置：${message}`);
  process.exitCode = 1;
}

const config = await readFile(path.join(root, "astro.config.mjs"), "utf8");
if (!config.includes('site: "https://sangmu.me"')) fail("astro.config.mjs 的 site 必须是 https://sangmu.me");
if (!config.includes('base: "/"')) fail('astro.config.mjs 的 base 必须是 "/"');
if (config.includes('base: "/me')) fail("base 不能是 /me/");

const cname = (await readFile(path.join(root, "dist/CNAME"), "utf8")).trim();
if (cname !== "sangmu.me") fail(`dist/CNAME 应为 sangmu.me，实际是 ${cname}`);

const html = await readFile(path.join(root, "dist/index.html"), "utf8");
const classic = await readFile(path.join(root, "dist/classic/index.html"), "utf8");
if (!html.includes('href="/classic/?theme=classic"') || !classic.includes('href="/?theme=valley"')) fail("主题切换入口缺失");
if (!html.includes('id="pickup"') || !html.includes('id="instructions"')) fail("像素山谷缺少寻宝入口");
for (const image of ["day", "night", "portrait", "portrait-night"]) {
  if (!existsSync(path.join(root, "dist/valley", image + ".webp"))) fail("缺少山谷场景 " + image);
}
const rooted = (value) => /(?:href|src|url)\(\s*["']?\/me\//.test(value) || /(?:href|src)=["']\/me\//.test(value);
if (rooted(html)) fail("页面资源用了 /me/ 前缀");
if (!html.includes('rel="canonical" href="https://sangmu.me/"')) {
  fail("缺少指向 https://sangmu.me/ 的 canonical");
}
if (!html.includes('href="/favicon.svg"')) fail("favicon 不是站点根路径");
if (!html.includes('href="/site.webmanifest"')) fail("manifest 不是站点根路径");

const cssFiles = html.match(/href="(\/_astro\/[^"]+\.css)"/g) ?? [];
if (cssFiles.length === 0) fail("没有找到构建出的样式");
for (const href of cssFiles) {
  const file = href.slice('href="'.length, -1);
  const css = await readFile(path.join(root, "dist", file), "utf8");
  if (rooted(css)) fail(`样式里出现了 /me/：${file}`);
  if (!/url\(\s*["']?\/fonts\//.test(css)) fail(`字体没有从站点根目录加载：${file}`);
}

if (html.includes('id="book"') || html.includes('id="accent"') || html.includes('id="gl"')) {
  fail("首页不应再放圣诞书或圣诞树");
}
if (html.includes("/xmas/accent.js")) fail("首页不应再加载粒子树");
if (!classic.includes('id="play-lv"') || !classic.includes("/xmas/play.js")) fail("经典首页缺少可玩层");
if (!classic.includes("跳过开场")) fail("经典首页开场不能跳过");
if (!classic.includes("prefers-reduced-motion")) fail("经典首页开场应在减少动态时跳过");
for (const page of [html, classic]) {
  if (!page.includes('href="/notes"')) fail("首页缺少笔记入口");
  if (!page.includes("adsbygoogle.js?client=")) fail("首页缺少 AdSense 验证");
  if (!page.includes('href="/book"') || !page.includes("打开 2026")) fail("首页缺少标明 2026 的圣诞书入口");
  if (page.includes('href="#notes"') || page.includes('href="#friends"') || page.includes('href="#archive"') || page.includes('id="archive"')) {
    fail("动态、推荐和履历不应再留在首页");
  }
  if (!page.includes("继续写代码")) fail("首页缺少正式标题");
  if (page.includes("score.m4a") || page.includes("data:audio")) fail("首页 HTML 不应内嵌或预取背景音乐");
  if (!page.includes("Laya Pilot") || !page.includes("调酒师")) fail("正式站点正文不在首页里");
  if (page.includes("笔记、播客期数和粉丝数")) fail("关于我里的待补充说明不应再出现");
  for (const url of ["https://pageon.cc", "https://pet.pageon.cc/zh", "https://compare.sangmu.me"]) {
    if (!page.includes(`href="${url}"`)) fail(`首页缺少公开站点：${url}`);
  }
  for (const phrase of ["待补充", "主页链接还没齐", "下面四个平台的主页链接还没有", "目前写明地址的，只有这里"]) {
    if (page.includes(phrase)) fail(`首页不应再写：${phrase}`);
  }
  for (const name of ["抖音", "小红书", "哔哩哔哩", "微信视频号"]) {
    if (page.includes(name)) fail(`首页不应再列没有主页的平台：${name}`);
  }
  if (!page.includes("ABCD伐木雷")) fail("自媒体账号名没有写上");
  const nameCount = page.match(/ABCD伐木雷/g)?.length ?? 0;
  if (nameCount !== 1) fail(`账号名应只在自媒体区写一次，现在是 ${nameCount} 次`);
  if (!page.includes('href="https://x.com/lianthony292788"')) fail("首页缺少 X");
  if (!page.includes('href="https://github.com/anthonyli"')) fail("首页缺少 GitHub");
  if (page.includes("查看作品实图")) fail("首页不应再放作品实图");
  if (/href="https?:\/\/[^"]*(douyin|xiaohongshu|bilibili|weixin)/i.test(page)) {
    fail("没有核实过的平台主页不应写成链接");
  }
}
const kids = await readFile(path.join(root, "dist/kids/index.html"), "utf8");
if (kids.includes("adsbygoogle.js")) fail("儿童作品页不能加载 AdSense");
const notesDir = path.join(root, "dist/notes");
if (!existsSync(path.join(notesDir, "index.html"))) fail("缺少笔记页");
else {
  for (const file of await readdir(notesDir, { recursive: true })) {
    if (!file.endsWith("index.html")) continue;
    const note = await readFile(path.join(notesDir, file), "utf8");
    if (!note.includes('class="journal-bar"') || !note.includes('class="note-bar"') ||
        !note.includes('?theme=classic') || !note.includes('?theme=valley')) {
      fail(`笔记页缺少像素版或经典版导航：${file}`);
    }
    const list = file === "index.html" || /^(category|tag)\//.test(file);
    if (!note.includes(list ? 'class="notebook-index"' : 'class="note-body"')) {
      fail(`笔记页缺少筛选或正文：${file}`);
    }
  }
}
const bookHtmlPath = path.join(root, "dist/book/index.html");
if (!existsSync(bookHtmlPath)) fail("缺少 /book 页面");
else {
  const bookHtml = await readFile(bookHtmlPath, "utf8");
  if (!bookHtml.includes("跳过开场")) fail("圣诞书开场不能跳过");
  if (!bookHtml.includes('preload="none"')) fail("圣诞书音乐不应预加载");
  if (bookHtml.includes("score.m4a") || bookHtml.includes("data:audio")) fail("圣诞书 HTML 不应内嵌或预取背景音乐");
  if (!bookHtml.includes('href="/"')) fail("圣诞书应能返回首页");
}
const bookPath = path.join(root, "dist/xmas/book.js");
if (!existsSync(bookPath)) fail("缺少 dist/xmas/book.js");
else {
  const bookJs = await readFile(bookPath, "utf8");
  if (!bookJs.includes("const N=small?7500:15000")) fail("小屏粒子数量没有降下来");
  if (!bookJs.includes("wantsMusic=false")) fail("音乐默认应是关闭");
  if (!bookJs.includes("/xmas/score.m4a")) fail("开启音乐后应加载独立音频文件");
  if (!bookJs.includes("合计 590 条")) fail("圣诞书里的 2026 会话统计丢了");
}
for (const asset of ["dist/xmas/score.m4a", "dist/xmas/samples/pageon.jpg", "dist/xmas/samples/pet-bloom.jpg", "dist/xmas/samples/falcon.jpg"]) {
  if (!existsSync(path.join(root, asset))) fail(`缺少按需资源：${asset}`);
}

if (!process.exitCode) console.log("pages ok");
