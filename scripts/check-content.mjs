import { existsSync } from "node:fs";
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
const archive = await readJson("archive.json");
const friends = await readJson("friends.json");
const about = await readJson("about.json");
const annuals = await readJson("annuals.json");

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

const publicProjects = ["token-free-model", "Laya Pilot", "Vi-Say", "PageOn", "Pet Bloom", "Compare", "DeckSay", "AI Relay"];
if ((projects.items ?? []).length !== publicProjects.length) {
  fail(`公开项目应保持 ${publicProjects.length} 个，更早的项目放在 archive.json`);
}
if (site.stats.find(stat => stat.href === "#projects")?.value !== String(publicProjects.length) ||
    projects.kicker !== `Projects · ${publicProjects.length} public`) fail("公开项目统计与项目列表不符");
for (const [index, item] of (projects.items ?? []).entries()) {
  if (item.name !== publicProjects[index]) fail(`公开项目顺序被改掉了：${item.name}`);
  if (!item.repo?.startsWith("https://github.com/")) fail(`项目缺 GitHub：${item.name}`);
  if (!Number.isInteger(item.stars) || item.stars < 0) fail(`Star 数无效：${item.name}`);
}

const archiveNames = ["管理系统", "活动 H5页面", "应用 app", "服务 Service"];
const docPrefix = "https://github.com/anthonyli/me/blob/master/";
if ((archive.groups ?? []).length !== archiveNames.length) fail("履历分类应沿用 2019 年 README 的四类");
let archiveCount = 0;
for (const [index, group] of (archive.groups ?? []).entries()) {
  if (group.name !== archiveNames[index]) fail(`履历分类名称不对：${group.name}`);
  for (const item of group.items ?? []) {
    archiveCount += 1;
    if (!item.name || String(item.summary ?? "").length < 4) fail(`履历项目介绍太短：${item.name}`);
    if (!item.href) continue;
    if (!String(item.href).startsWith(`${docPrefix}docs/`)) fail(`履历外链只能指向本仓库 docs：${item.name}`);
    const rel = String(item.href).slice(docPrefix.length);
    if (!existsSync(path.join(root, rel))) fail(`履历文档不存在：${rel}`);
  }
}
if (archiveCount !== 22) fail(`履历应保留 22 个历史项目，现在是 ${archiveCount}`);
if (!existsSync(path.join(root, "history/2019-readme.md"))) fail("缺少归档 README：history/2019-readme.md");
if (!String(archive.source?.href ?? "").startsWith(docPrefix)) fail("履历原文链接应指向本仓库");

if (!Array.isArray(channels.items) || channels.items.length !== 0) {
  fail("首页不再列没有主页的平台");
}
const channelCopy = [
  ...(channels.title ?? []),
  channels.featured?.title,
  channels.featured?.summary,
].join("");
if ((channelCopy.match(/ABCD伐木雷/g) ?? []).length !== 1) fail("自媒体文案里账号名应只出现一次");
for (const phrase of ["待补充", "主页链接还没齐", "下面四个平台的主页链接还没有", "抖音", "小红书", "哔哩哔哩", "微信视频号"]) {
  if (channelCopy.includes(phrase)) fail(`自媒体文案不应再写：${phrase}`);
}
if (channels.featured?.href !== "https://x.com/sangmu666") fail("X 地址被改掉了");
if (!channels.also?.some((item) => item.href === "https://github.com/anthonyli")) fail("GitHub 地址被改掉了");

if (!Array.isArray(friends.items)) fail("friends.json 的 items 必须是数组");
for (const item of friends.items) {
  if (!item.name || !item.summary) fail("友链缺名称或介绍");
  if (!item.href?.startsWith("https://")) fail(`友链需要 HTTPS 地址：${item.name}`);
}

if (!Array.isArray(annuals.items) || annuals.items.length < 1) fail("圣诞书至少要有一本已经做出来的年份");
const years = new Set();
for (const item of annuals.items) {
  if (!/^\d{4}$/.test(item.year ?? "")) fail(`圣诞书年份不对：${item.year}`);
  if (years.has(item.year)) fail(`圣诞书年份重复：${item.year}`);
  years.add(item.year);
  if (!item.name || !String(item.href ?? "").startsWith("/")) fail(`圣诞书缺名称或站内链接：${item.year}`);
}
if (!annuals.items.some((item) => item.year === "2026" && item.href === "/book")) fail("2026 圣诞书应留在 /book");

if ((about.paragraphs ?? []).length < 2) fail("关于我至少两段");
const aboutText = `${(about.paragraphs ?? []).join("")}${(about.facts ?? []).map((fact) => fact.value).join("")}`;
if (!aboutText.includes("调酒师")) fail("关于我需要保留调酒师经历");
if (!aboutText.includes("anthonyli1021@gmail.com")) fail("关于我需要保留公开邮箱");

if (!process.exitCode) console.log("content ok");
