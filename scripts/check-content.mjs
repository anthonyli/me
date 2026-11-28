import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

async function readJson(name) {
  return JSON.parse(await readFile(path.join(root, "src/data", name), "utf8"));
}

function fail(message) {
  console.error(`内容配置：${message}`);
  process.exitCode = 1;
}

const site = await readJson("site.json");
const updates = await readJson("updates.json");
const channels = await readJson("channels.json");
const projects = await readJson("projects.json");
const friends = await readJson("friends.json");
const about = await readJson("about.json");
const archive = await readJson("archive.json");

if (!site.name || !Array.isArray(site.slogan) || site.slogan.length < 2) {
  fail("site.json 需要姓名和至少两行标题");
}
for (const stat of site.stats ?? []) {
  if (!/^\d+$/.test(stat.value)) fail(`数字不是纯数字：${stat.value}`);
}

let placeholders = 0;
for (const column of updates.columns ?? []) {
  for (const item of column.items ?? []) {
    if (item.placeholder) {
      placeholders += 1;
      const text = `${item.category ?? ""}${item.title ?? ""}`;
      if (!text.includes("待") && !text.includes("占位")) {
        fail(`占位条目要标明待补充：${item.title}`);
      }
    } else if (!String(item.href ?? "").startsWith("http")) {
      fail(`已发布动态缺外链：${item.title}`);
    }
  }
}
if (placeholders < 2) fail("至少保留两条标明待补充的动态");

for (const item of projects.items ?? []) {
  if (!item.repo?.startsWith("https://github.com/")) fail(`项目缺 GitHub：${item.name}`);
  if (!Number.isInteger(item.stars) || item.stars < 0) fail(`Star 数无效：${item.name}`);
}

for (const item of channels.items ?? []) {
  if (!item.href && !String(item.status ?? "").includes("待")) {
    fail(`平台缺链接时要标明待补充：${item.name}`);
  }
}

if (!Array.isArray(friends.items)) fail("friends.json 的 items 必须是数组");
for (const item of friends.items) {
  if (!item.name || !item.summary) fail("朋友项目缺名称或介绍");
}

if ((about.paragraphs ?? []).length < 2) fail("关于我至少两段");

if (!String(site.social?.email ?? "").includes("@")) fail("页脚需要公开邮箱");
const archiveDocs = new Set(["/docs/hum", "/docs/mock", "/docs/lexis"]);
const groups = (archive.groups ?? []).map((group) => group.name);
if (groups.join("|") !== "管理系统|活动 H5|应用 App|服务 Service") {
  fail("履历分类要沿用 2019 年 README：管理系统、活动 H5、应用 App、服务 Service");
}
const archived = (archive.groups ?? []).flatMap((group) => group.items ?? []);
if (archived.length !== 22) fail(`履历应保留 README 里的 22 条，现在是 ${archived.length} 条`);
for (const item of archived) {
  if (!item.name || !item.summary) fail(`履历缺名称或介绍：${item.name}`);
  if (item.href && !archiveDocs.has(item.href)) fail(`履历只能链到站内文档：${item.name}`);
  if (!item.href && item.docLabel) fail(`没有文档却写了入口：${item.name}`);
}

if (!process.exitCode) console.log("content ok");
