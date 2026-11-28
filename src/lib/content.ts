import about from "../data/about.json";
import archive from "../data/archive.json";
import channels from "../data/channels.json";
import friends from "../data/friends.json";
import projects from "../data/projects.json";
import site from "../data/site.json";
import updates from "../data/updates.json";

export { about, archive, channels, friends, projects, site, updates };

const archiveDocs = new Set(["/docs/hum", "/docs/mock", "/docs/lexis"]);

type ArchiveItem = {
  name: string;
  summary: string;
  stack: string | null;
  href: string | null;
  docLabel: string | null;
};

export function homeHref(href: string, pathname: string) {
  if (href.startsWith("#") && pathname !== "/") return `/${href}`;
  return href;
}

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

  for (const item of projects.items) {
    if (!item.name || item.summary.length < 8) fail(`项目介绍太短：${item.name}`);
    if (!item.repo?.startsWith("https://github.com/")) fail(`项目缺 GitHub：${item.name}`);
    if (item.site && !item.site.startsWith("https://")) fail(`项目官网不是 https：${item.name}`);
    if (!Number.isInteger(item.stars) || item.stars < 0) fail(`Star 数无效：${item.name}`);
  }

  for (const item of channels.items) {
    const href = item.href as string | null;
    if (!href && !item.status.includes("待")) fail(`平台缺链接时要标明待补充：${item.name}`);
    if (href && !href.startsWith("https://")) fail(`平台链接不是 https：${item.name}`);
  }

  for (const item of friendItems()) {
    if (!item.name || !item.summary) fail("朋友项目缺名称或介绍");
    if (item.href && !item.href.startsWith("https://")) fail(`朋友项目链接不是 https：${item.name}`);
  }

  if (about.paragraphs.length < 2) fail("关于我至少两段");

  if (!site.social.email?.includes("@")) fail("页脚需要公开邮箱");
  const groups = archive.groups.map((group) => group.name);
  if (groups.join("|") !== "管理系统|活动 H5|应用 App|服务 Service") {
    fail("履历分类要沿用 2019 年 README：管理系统、活动 H5、应用 App、服务 Service");
  }
  const archived = archive.groups.flatMap((group) => group.items as ArchiveItem[]);
  if (archived.length !== 22) fail(`履历应保留 README 里的 22 条，现在是 ${archived.length} 条`);
  for (const item of archived) {
    if (!item.name || !item.summary) fail(`履历缺名称或介绍：${item.name}`);
    if (item.href && !archiveDocs.has(item.href)) fail(`履历只能链到站内文档：${item.name}`);
    if (!item.href && item.docLabel) fail(`没有文档却写了入口：${item.name}`);
  }
}
