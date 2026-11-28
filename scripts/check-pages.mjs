import { readFile } from "node:fs/promises";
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

if (!process.exitCode) console.log("pages ok");
