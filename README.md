# Anthony Li

Anthony Li 的个人主页。杂志式单页，文案在 `src/data/`。

现在的公开项目和 2019 年留在本仓库的项目记录放在同一页，彼此分开：项目一节是近作，履历一节是当时 README 里的条目。

## 本地运行

需要 Node.js 22+。

```bash
npm install
npm run dev
```

开发服务器监听 <http://127.0.0.1:4477>。

```bash
npm run build
npm run preview
```

`dist/` 可以放到任意静态托管。Cloudflare Pages、Netlify、Vercel 都把构建命令设为 `npm run build`，发布目录设为 `dist/`。

本仓库没有开启 GitHub Pages。预览用本地命令即可，不要为了这个主页去改 Pages 设置。`anthonyli.github.io` 是另一个旧的 Jekyll 站，和这个仓库无关。

## 改内容

| 文件 | 内容 |
| --- | --- |
| `src/data/site.json` | 姓名、标题、导航、统计、邮箱、GitHub / X |
| `src/data/updates.json` | 本期目录。占位条目标 `placeholder: true`，文案里写「待补充」或「占位」 |
| `src/data/channels.json` | 自媒体。没有主页链接就不要填 `href`，状态里写「待补充」 |
| `src/data/projects.json` | 本页展示的公开项目：名称、介绍、官网、仓库、Star |
| `src/data/archive.json` | 2019 年履历。没有文档的项目把 `href` 留空，不要补外链 |
| `src/data/friends.json` | 朋友推荐。`items` 为空时显示占位 |
| `src/data/about.json` | 关于正文和右侧事实 |

改完可以跑：

```bash
npm run check
```

首页上的 16 / 7 / 90 和各项目 Star，记的是 2026-11-28 的公开数字。有新的公开记录之后再改对应条目。粉丝数和还没写的文章不要填。

## 2019 年的记录

当时的 README 原样放在 [`history/2019-README.md`](history/2019-README.md)。禾优曼、mock、lexis-asone 的介绍和截图仍在原来的位置：

- [`docs/hum/`](docs/hum/README.md)
- [`docs/mock/`](docs/mock/README.md)
- [`docs/lexis/`](docs/lexis/README.md)

主页「履历」会链到站内整理页。这些文件没有删。

## 字体

标题用自托管的 Noto Serif SC 子集，数字用 Newsreader。改了大量文案后如果出现缺字，再跑 `npm run fonts` 重新取子集。许可证见 `public/fonts/OFL.txt`。

## 版式

结构参考杂志式个人站的节奏：刊头、大标题、目录、栏目、项目、履历、推荐、关于。文案、项目和数字都是自己的。

## 预览

桌面：

![桌面首页](docs/preview/desktop.png)

履历：

![2019 年项目履历](docs/preview/archive.png)

手机：

![手机首页](docs/preview/mobile.png)
