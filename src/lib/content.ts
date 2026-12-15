import about from "../data/about.json";
import annuals from "../data/annuals.json";
import archive from "../data/archive.json";
import channels from "../data/channels.json";
import friends from "../data/friends.json";
import projects from "../data/projects.json";
import site from "../data/site.json";
import updates from "../data/updates.json";

export { about, annuals, archive, channels, friends, projects, site, updates };

const publicProjects = ["token-free-model", "Laya Pilot", "Vi-Say", "PageOn", "Pet Bloom", "Compare", "DeckSay", "AI Relay"];

export type FriendItem = {
  category: string;
  name: string;
  tagline: string;
  summary: string;
  fit: string;
  chips: string[];
  href: string | null;
  cta: string;
  mark: string;
};

export function friendItems(): FriendItem[] {
  return friends.items as FriendItem[];
}

export function issueDate(now = new Date()) {
  const ymd = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const [year, month, day] = ymd.split("-").map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day));
  const weekday = utc.getUTCDay() || 7;
  const thursday = new Date(utc);
  thursday.setUTCDate(utc.getUTCDate() + 4 - weekday);
  const yearStart = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 1));
  const week = Math.ceil(
    ((thursday.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7,
  );
  const label = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  })
    .format(now)
    .replace(/\s+/g, "");

  return { label, week, year, ymd };
}

function fail(message: string): never {
  throw new Error(`内容配置：${message}`);
}

export function validateContent() {
  if (!site.name || site.slogan.length < 2) fail("site.json 需要姓名和两行标题");
  for (const stat of site.stats) {
    if (!/^\d+$/.test(stat.value)) fail(`数字不是纯数字：${stat.value}`);
    if (!stat.label || !stat.href) fail("统计项缺标签或链接");
  }

  let placeholders = 0;
  for (const column of updates.columns) {
    for (const item of column.items) {
      if (item.placeholder) {
        placeholders += 1;
        const text = `${item.category}${item.title}`;
        if (!text.includes("待") && !text.includes("占位")) {
          fail(`占位条目要标明待补充：${item.title}`);
        }
      } else if (!item.href?.startsWith("http")) {
        fail(`已发布动态缺外链：${item.title}`);
      }
    }
  }
  if (placeholders < 2) fail("笔记占位太少，空目录会看起来像已经写过");

  if (projects.items.length !== publicProjects.length) {
    fail(`公开项目应保持 ${publicProjects.length} 个，更早的项目放在 archive.json`);
  }
  projects.items.forEach((item, index) => {
    if (item.name !== publicProjects[index]) fail(`公开项目顺序被改掉了：${item.name}`);
    if (!item.name || item.summary.length < 8) fail(`项目介绍太短：${item.name}`);
    if (!item.repo?.startsWith("https://github.com/")) fail(`项目缺 GitHub：${item.name}`);
    if (item.site && !item.site.startsWith("https://")) fail(`项目官网不是 https：${item.name}`);
    if (!Number.isInteger(item.stars) || item.stars < 0) fail(`Star 数无效：${item.name}`);
  });

  const archiveNames = ["管理系统", "活动 H5页面", "应用 app", "服务 Service"];
  if (archive.groups.length !== archiveNames.length) fail("履历分类应沿用 2019 年 README 的四类");
  let archiveCount = 0;
  archive.groups.forEach((group, index) => {
    if (group.name !== archiveNames[index]) fail(`履历分类名称不对：${group.name}`);
    for (const item of group.items) {
      archiveCount += 1;
      if (!item.name || item.summary.length < 4) fail(`履历项目介绍太短：${item.name}`);
      if (item.href && !item.href.startsWith("https://github.com/anthonyli/me/blob/master/docs/")) {
        fail(`履历外链只能指向本仓库 docs：${item.name}`);
      }
    }
  });
  if (archiveCount !== 22) fail(`履历应保留 22 个历史项目，现在是 ${archiveCount}`);

  if (channels.items.length !== 0) fail("首页不再列没有主页的平台");
  const channelCopy = [...channels.title, channels.featured.title, channels.featured.summary].join("");
  if ((channelCopy.match(/ABCD伐木雷/g) ?? []).length !== 1) fail("自媒体文案里账号名应只出现一次");
  for (const phrase of ["待补充", "主页链接还没齐", "下面四个平台的主页链接还没有", "抖音", "小红书", "哔哩哔哩", "微信视频号"]) {
    if (channelCopy.includes(phrase)) fail(`自媒体文案不应再写：${phrase}`);
  }
  if (channels.featured.href !== "https://x.com/lianthony292788") fail("X 地址被改掉了");
  if (!channels.also.some((item) => item.href === "https://github.com/anthonyli")) fail("GitHub 地址被改掉了");

  for (const item of friendItems()) {
    if (!item.name || !item.summary) fail("朋友项目缺名称或介绍");
    if (item.href && !item.href.startsWith("https://")) fail(`朋友项目链接不是 https：${item.name}`);
  }

  if (!Array.isArray(annuals.items) || annuals.items.length < 1) fail("圣诞书至少要有一本已经做出来的年份");
  const years = new Set<string>();
  for (const item of annuals.items) {
    if (!/^\d{4}$/.test(item.year)) fail(`圣诞书年份不对：${item.year}`);
    if (years.has(item.year)) fail(`圣诞书年份重复：${item.year}`);
    years.add(item.year);
    if (!item.name || !item.href?.startsWith("/")) fail(`圣诞书缺名称或站内链接：${item.year}`);
    if (!item.cta) fail(`圣诞书缺入口文字：${item.year}`);
  }
  if (!annuals.items.some((item) => item.year === "2026" && item.href === "/book")) {
    fail("2026 圣诞书应留在 /book");
  }

  if (about.paragraphs.length < 2) fail("关于我至少两段");
  const aboutText = `${about.paragraphs.join("")}${about.facts.map((fact) => fact.value).join("")}`;
  if (!aboutText.includes("调酒师")) fail("关于我需要保留调酒师经历");
  if (!aboutText.includes("anthonyli1021@gmail.com")) fail("关于我需要保留公开邮箱");
}
