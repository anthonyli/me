# Anthony Li

Anthony Li 的个人主页。一页杂志式长页，中文为主。近作和 2019 年留下的项目履历放在同一页里，文案在 `src/data`，改内容不用改版式。

本地预览：<http://127.0.0.1:4477>

## 运行

需要 Node.js 22+。

```bash
npm install
npm run dev
```

开发服务器监听 `4477`。生产构建是纯静态文件：

```bash
npm run build
npm run preview
```

`npm run build` 会检查正式域名配置：`site` 是 `https://sangmu.me`，`base` 是 `/`，`dist/CNAME` 只有一行 `sangmu.me`。没有环境变量，也没有后端。

## 发布

正式地址是 <https://sangmu.me>。合并到 `master` 后，`.github/workflows/pages.yml` 用 GitHub Actions 构建 `dist/`，再用 `actions/upload-pages-artifact` 和 `actions/deploy-pages` 发布。Pull Request 只构建、不发布。

仓库的 Pages 现在还没打开。这次用的凭据改不了这个设置（API 403）。请到 `anthonyli/me` 的 Settings → Pages，把 Source 选成 GitHub Actions。不要选 Deploy from a branch，否则仓库根目录会直接被当成网站。

检查文案字段和类型：

```bash
npm run check
```

## 预览

桌面宽度 1440：

![桌面预览](docs/preview/desktop.png)

窄屏宽度 390：

![窄屏预览](docs/preview/mobile.png)

深色模式跟随系统，页头也可以手动切换。

## 怎么改内容

| 文件 | 改什么 |
| --- | --- |
| `src/data/site.json` | 标题、简介、三个数字、导航、页脚、X / GitHub / 邮箱 |
| `src/data/updates.json` | 本期目录。占位条目把 `placeholder` 设为 `true`，标题里写明「待补充」 |
| `src/data/channels.json` | 自媒体。有主页就填 `href`，并改掉「待补充」 |
| `src/data/projects.json` | 近作：名称、介绍、官网、仓库、Star。保持这 7 个公开项目 |
| `src/data/archive.json` | 2019 年履历。四类名称不要改。没有外链的项目继续让 `href` 为 `null` |
| `src/data/friends.json` | 朋友的产品。`items` 目前是空数组 |
| `src/data/about.json` | 关于我正文和右侧事实 |

仓库目录里那三条，是 2026-11-28 从 GitHub 公开提交标题收的，不是文章。有笔记之后，直接换掉对应条目。

朋友区有名单之后，往 `friends.json` 的 `items` 里加对象，空状态会换成轮播：

```json
{
  "category": "分类",
  "name": "产品名",
  "tagline": "一句话",
  "summary": "它做什么",
  "fit": "适合谁",
  "chips": ["一个特点"],
  "href": "https://example.com",
  "cta": "去看看",
  "mark": "名"
}
```

标题用了自托管的 Noto Serif SC 子集，数字用 Newsreader。如果新标题里出现缺字，运行 `npm run fonts` 重新截取子集。

## 2019 年的记录

改版前的 README 原样放在 [`history/2019-readme.md`](history/2019-readme.md)。禾优曼、mock、lexis 的介绍和图片仍在 `docs/hum`、`docs/mock`、`docs/lexis`。页面上的履历只保留原文写过的功能和技术；原文空链接的项目没有补外链。

## 还缺的链接

这些平台只留了入口，没有可核对的主页，所以没有外链：

- 抖音
- 小红书
- 哔哩哔哩
- 微信视频号

也还没有：头像、笔记正文、播客、粉丝数、朋友产品名单。缺的都标了「待补充」，没有用搜索页或编造的数字填上。邮箱用的是原来 README 里的公开地址。

## 页面上的数字

- **16**：编程大约十六年，本人所说的约数。
- **7**：本页「项目」一节列出的公开近作，不含 2019 年履历。
- **90**：2026-11-28 统计的公开、非 fork 仓库 Star 合计。
- 各项目旁的 Star 也是这一天的公开数字：Laya Pilot 65、Vi-Say 9、PageOn 5、Pet Bloom 3、Compare 2、DeckSay 2、AI Relay 1。

之后变了，改 `src/data/site.json` 和 `src/data/projects.json` 里的数字，以及 `figuresAsOf`。
