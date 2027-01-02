import { existsSync, statSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function fail(message) {
  console.error(`Pages 配置：${message}`);
  process.exitCode = 1;
}

function checkOptimizedImage(original, optimized) {
  const source = statSync(path.join(root, "dist", original), { throwIfNoEntry: false });
  if (!source?.isFile()) return fail("缺少原图 " + original);
  if (!optimized) return fail("首页未引用优化图 " + original);
  const output = statSync(path.join(root, "dist", optimized), { throwIfNoEntry: false });
  if (!output?.isFile() || !output.size) return fail("缺少优化图 " + optimized);
  if (output.size >= source.size) fail(`${optimized} 应小于原图 ${original}`);
}

const config = await readFile(path.join(root, "astro.config.mjs"), "utf8");
if (!config.includes('site: "https://sangmu.me"')) fail("astro.config.mjs 的 site 必须是 https://sangmu.me");
if (!config.includes('base: "/"')) fail('astro.config.mjs 的 base 必须是 "/"');
if (config.includes('base: "/me')) fail("base 不能是 /me/");

const cname = (await readFile(path.join(root, "dist/CNAME"), "utf8")).trim();
if (cname !== "sangmu.me") fail(`dist/CNAME 应为 sangmu.me，实际是 ${cname}`);

const html = await readFile(path.join(root, "dist/index.html"), "utf8");
const classic = await readFile(path.join(root, "dist/classic/index.html"), "utf8");
const friends = JSON.parse(await readFile(path.join(root, "src/data/friends.json"), "utf8"));
if (!html.includes('href="/classic/?theme=classic"') || !classic.includes('href="/?theme=valley"')) fail("主题切换入口缺失");
if (!html.includes('id="pickup"') || !html.includes('id="instructions"')) fail("像素山谷缺少寻宝入口");
const scenes = [...html.matchAll(/<source\b[^>]*\bsrcset="(\/_astro\/[^"]+\.avif)"/g)].map(match => match[1]);
for (const image of ["day", "night", "portrait", "portrait-night"]) {
  const original = `/valley/${image}.webp`;
  if (!html.includes(`"${original}"`)) fail("首页缺少 WebP 备用图 " + original);
  checkOptimizedImage(original, scenes.find(src => src.startsWith(`/_astro/${image}.`)));
}
const rooted = (value) => /(?:href|src|url)\(\s*["']?\/me\//.test(value) || /(?:href|src)=["']\/me\//.test(value);
if (!html.includes('rel="canonical" href="https://sangmu.me/"')) {
  fail("缺少指向 https://sangmu.me/ 的 canonical");
}
if (!html.includes('href="/favicon.svg"')) fail("favicon 不是站点根路径");
if (!html.includes('href="/site.webmanifest"')) fail("manifest 不是站点根路径");

// GitHub Pages 会压缩 HTML。两版首页都应在不等待额外样式表的情况下绘制。
for (let i = 1; i <= 6; i++) {
  for (const side of ["", "-back"]) {
    const file = `origin/${i}${side}.webp`;
    if (!statSync(path.join(root, "dist", file), { throwIfNoEntry: false })?.size) fail("缺少身份卡样图 " + file);
  }
}
for (const [name, page] of [["像素", html], ["经典", classic]]) {
  const friendSection = page.match(/<section\b[^>]*\bid="friends"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? "";
  for (const friend of friends.items) {
    if (!friendSection.includes(`href="${friend.href}"`) || !friendSection.includes(friend.name)) {
      fail(`${name}首页缺少友链：${friend.name}`);
    }
  }
  if (!page.includes('href="https://fans.sangmu.me/coffee/"') || !page.includes(">约喝咖啡</a>")) {
    fail(name + "首页缺少 Coffee 预约入口");
  }
  if (!page.includes('aria-controls="fans-card"') || !/<dialog id="fans-card"[^>]*>[\s\S]*?href="https:\/\/fans\.sangmu\.me\/#pick"/.test(page)) {
    fail(name + "首页缺少身份卡弹窗入口或选号链接");
  }
  if (!/<a\b[^>]*\shref="https:\/\/github\.com\/anthonyli\/token-free-model"/.test(page)) {
    fail(name + "首页缺少 token-free-model 仓库链接");
  }
  const support = page.match(/<a\b[^>]*\bid="support-code"[^>]*>\s*<img\b[^>]*>/)?.[0] ?? "";
  if (!support.includes('href="/support/sangmu.png"') || !/<a\b[^>]*data-support[^>]*href="\/support\/sangmu\.png"/.test(page)) {
    fail(name + "首页的赞赏入口和弹窗都应能打开原图");
  }
  checkOptimizedImage("/support/sangmu.png", support.match(/\ssrc="(\/_astro\/sangmu\.[^"]+\.webp)"/)?.[1]);
  if (rooted(page)) fail(name + "首页样式或资源出现 /me/ 前缀");
  if (!page.includes("<style>") || /<link[^>]+rel="stylesheet"/.test(page)) {
    fail(name + "首页应内联首屏样式");
  }
  if (gzipSync(page).length > 24 * 1024) fail(name + "首页压缩后的 HTML 超过 24 KiB");
}
if (!html.includes("data:font/woff2;base64,") || html.includes("fusion-pixel.woff2")) {
  fail("像素首页应只内嵌精简像素字体");
}
const classicFonts = new Set([...classic.matchAll(/url\(["']?(\/fonts\/[^"')]+\.woff2)/g)].map(match => match[1]));
if (!classicFonts.size) fail("经典首页缺少本地字体");
let fontSize = 0;
for (const file of classicFonts) {
  if (!file.startsWith("/fonts/classic-")) fail("经典首页加载了完整字体：" + file);
  fontSize += statSync(path.join(root, "dist", file)).size;
}
if (fontSize > 48 * 1024) fail("经典首页字体超过 48 KiB");
if (!classic.includes('id="playHome"')) fail("经典首页缺少播放开场入口");

if (html.includes('id="book"') || html.includes('id="accent"') || html.includes('id="gl"')) {
  fail("首页不应再放圣诞书或圣诞树");
}
if (html.includes("/xmas/accent.js")) fail("首页不应再加载粒子树");
if (!classic.includes('id="play-lv"') || !classic.includes("/xmas/play.js")) fail("经典首页缺少可玩层");
if (!classic.includes("跳过开场")) fail("经典首页开场不能跳过");
if (!classic.includes("prefers-reduced-motion")) fail("经典首页开场应在减少动态时跳过");
for (const page of [html, classic]) {
  if (!page.includes('href="/notes"')) fail("首页缺少笔记入口");
  if (!page.includes('name="google-adsense-account" content="ca-pub-9713065574581924"')) fail("首页缺少 AdSense 验证");
  if (!page.includes('href="/book"') || !page.includes("打开 2026")) fail("首页缺少标明 2026 的圣诞书入口");
  if (page.includes('href="#notes"') || page.includes('href="#friends"') || page.includes('href="#archive"') || page.includes('id="archive"')) {
    fail("动态、推荐和履历不应再留在首页");
  }
  if (!page.includes("继续写代码")) fail("首页缺少正式标题");
  if (page.includes("score.m4a") || page.includes("data:audio")) fail("首页 HTML 不应内嵌或预取背景音乐");
  if (!page.includes("Laya Pilot") || !page.includes("调酒师")) fail("正式站点正文不在首页里");
  if (page.includes("笔记、播客期数和粉丝数")) fail("关于我里的待补充说明不应再出现");
  for (const url of ["https://tf.sangmu.me/", "https://pageon.cc", "https://pet.pageon.cc/zh", "https://compare.sangmu.me"]) {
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
  if (!page.includes('href="https://x.com/sangmu666"')) fail("首页缺少 X");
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

const dist = path.join(root, "dist");
const ads = await readFile(path.join(dist, "ads.txt"), "utf8");
if (!ads.includes("google.com, pub-9713065574581924, DIRECT, f08c47fec0942fa0")) fail("ads.txt 缺少主站账号");
const sitemap = await readFile(path.join(dist, "sitemap.xml"), "utf8");
const robots = await readFile(path.join(dist, "robots.txt"), "utf8");
if (!robots.includes("Sitemap: https://sangmu.me/sitemap.xml")) fail("robots.txt 缺少站点地图");
const localChat = ["127.0.0.1", "localhost", "[::1]"].map((host) => `http://${host}:8792/chat.js`);
const chatSrc = localChat.includes(process.env.PUBLIC_FANS_CHAT_URL) ? process.env.PUBLIC_FANS_CHAT_URL : "https://fans.sangmu.me/chat.js";
for (const file of await readdir(dist, { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  const page = await readFile(path.join(dist, file), "utf8");
  const route = "/" + file.replace(/index\.html$/, "");
  const chat = [...page.matchAll(/<script\b[^>]*\bsrc="[^"]*\/chat\.js[^"]*"[^>]*>/g)];
  const contacts = [...page.matchAll(/<a\b[^>]*\bdata-sangmu-open="me"[^>]*>/g)];
  if (route === "/" || route === "/classic/" || route.startsWith("/notes/")) {
    const theme = route === "/classic/" ? "neon" : "valley";
    if (chat.length !== 1 || chat[0][0] !== `<script async src="${chatSrc}" data-site="me" data-theme="${theme}" referrerpolicy="no-referrer">`) {
      fail(route + " 私信脚本缺失、重复或来源不正确");
    }
    if (contacts.length !== (route.startsWith("/notes/") ? 2 : 1) ||
        contacts.some(([tag]) => !tag.includes('aria-haspopup="dialog"') || !tag.includes('href="mailto:'))) {
      fail(route + " 缺少联系作者入口或邮件兜底");
    }
  } else if (chat.length || contacts.length) fail(route + " 不应加载私信工具");
  if (/adsbygoogle|googlesyndication\.com/.test(page)) fail(route + " 不应加载广告");
  if (!page.includes('href="/privacy/') && route !== "/privacy/") fail(route + " 缺少隐私入口");
  if (/^\/(kids|privacy|tools)\//.test(route) && /<script\b[^>]*\bsrc="[^"]*(?:baidu-analytics|hm\.baidu\.com)|google-adsense-account/.test(page)) {
    fail(route + " 不应包含统计或广告验证");
  }
  const archive = /^\/notes\/(category|tag)\//.test(route) || route === "/notes/poteto-prompts/";
  const listed = sitemap.includes(`<loc>https://sangmu.me${route}</loc>`);
  if (archive && (listed || !page.includes('name="robots" content="noindex,follow"'))) {
    fail(route + " 归档页索引设置错误");
  }
  if (listed && page.includes('name="robots" content="noindex')) fail(route + " 地图包含禁止索引的页面");
  if (["/", "/classic/", "/notes/"].includes(route)) {
    if (!page.includes('href="/tools/cover/"')) fail(route + " 缺少图片工具");
    for (const slug of ["valley-hotspots", "valley-images"]) {
      if (!page.includes(`href="/notes/${slug}`)) fail(route + " 缺少开发实践 " + slug);
    }
  }
}
for (const match of sitemap.matchAll(/<loc>https:\/\/sangmu\.me(.*?)<\/loc>/g)) {
  if (!existsSync(path.join(dist, decodeURIComponent(match[1]), "index.html"))) fail("地图链接无效 " + match[1]);
}
if (!process.exitCode) console.log("pages ok");
