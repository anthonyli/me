# Anthony Li

Anthony Li 的个人主页。默认首页是像素山谷，展示 8 个公开项目、个人介绍、自媒体、孩子们的作品和圣诞书。原来的互动首页保留在 `/classic/`。

- 两版首页的作品列表都把 [token-free-model](https://tf.sangmu.me/) 放在首位，提供桌面版官网和 [GitHub 源码](https://github.com/anthonyli/token-free-model) 两个入口。
- 点「支持桑木」可查看微信赞赏码。靠近入口时预加载 WebP，加载失败时改用 PNG 原图。点击赞赏码也能打开原图。
- 点击金币寻宝。集齐五枚解锁星空，点夜空可以放烟花。点爱心获取提示，点「怎么玩」可以重玩。音效默认关闭，减少动态效果时关闭烟花和动画。
- 右上角「切换主题」可进入经典版，经典版页头的「像素主题」可以切回。主题和进度存在浏览器本地，经典版的霓虹、矩阵、日落配色单独保存。
- 经典版打开后可以直接浏览作品。在页头点「播放开场」可观看原来的 5.4 秒动画，按 Esc 或点「跳过开场」可退出。系统开启「减少动态效果」时隐藏播放入口。
- [笔记](https://sangmu.me/notes/)的列表、分类、标签和正文沿用首页的主题与昼夜状态。阅读时可以直接切换经典版，保留文章和章节链接。长文在桌面显示随阅读更新的目录，手机上可展开目录。
- 首页逻辑在 `src/lib/valley.ts` 和 `src/lib/fireworks.ts`，桌面和手机的昼夜场景在 `public/valley/`。像素字使用本地 Fusion Pixel 12px Proportional SC，许可见 `public/fonts/fusion-pixel-OFL.txt`。

本地预览：<http://127.0.0.1:4477>

## 工具、笔记与隐私

- `/tools/cover/` 使用浏览器本地图片、Canvas 和剪贴板。计算见 `src/lib/cover.ts`。两篇山谷手记基于提交 `0340eaf`，文件体积是一次构建的记录。
- 所有旧分类和标签地址继续生成，统一设置 `noindex,follow`，只在站内导航展示至少两篇共用的标签。引文汇编保留链接供读者核对，暂不列入搜索索引。站点地图只列主要内容。新增笔记要区分自己的实践、原作者观点和未经核实的二手信息。
- 两版首页与笔记区共用「联系作者」入口（`src/components/Contact.astro`）。Fans 用 `data-site="me"` 接管入口并显示未读提示，脚本不可用时仍可发邮件。笔记区跟随当前主题显示对应导航。允许的官网来源是 `https://sangmu.me` 和 `https://www.sangmu.me`。儿童作品、小游戏、圣诞书、图片工具和隐私页不加载私信脚本。
- 首页用 AdSense 账号元标记验证，保留 `public/ads.txt`。当前不投放广告。百度统计只用于主域及 www 的首页、笔记区和圣诞书。调整统计、存储或投放前，同步检查 `src/components/Head.astro`、独立游戏 HTML、`/privacy/` 和构建检查。
- 发布前运行 `npm run check` 和 `npm run build`。上线后核对首页源码、`/ads.txt`、`/robots.txt`、`/sitemap.xml`、工具、旧链接和隐私页，确认托管服务没有额外注入脚本。

## 圣诞书

`/book` 的交互和章节原文来自 2026 年那本圣诞书，没有另写指标、引言或外链。

- 拖动旋转，点按震荡，长按超载，抓住飘出来的星光球
- 开场右上角可以「跳过开场」。系统开了「减少动态效果」时，不开场，也不自动翻页
- 窄屏少画一些粒子
- 「开启音乐」之前不加载、不播放背景音乐。曲目在 `public/xmas/score.m4a`
- 颜色可以在霓虹、矩阵、日落之间换
- PageOn、萌芽、Falcon 的作品实图点开看大图
- 书里的会话次数、Star 以外的版本号，都按书写的那年留下，不在这里改成新数字

经典首页包含自媒体、8 个公开项目和关于我。2019 年履历还留在 `src/data/archive.json` 和 `history/`，页面上不再放。自媒体账号名 ABCD伐木雷 只在标题里写一次。能打开的是 X 和 GitHub。配色可以在霓虹、矩阵、日落之间换。

## 运行

需要 Node.js 22.23.4 或更高版本。

```bash
npm install
npm run dev
```

开发服务器监听 `4477`。生产构建是纯静态文件：

```bash
npm run build
npm run preview
```

`npm run build` 会检查正式域名配置：`site` 是 `https://sangmu.me`，`base` 是 `/`，`dist/CNAME` 只有一行 `sangmu.me`。生产构建无需环境变量，私信使用 `https://fans.sangmu.me/chat.js`。本地联调时，先在 Fans 的 `me` 配置中允许 `http://127.0.0.1:4477`，再运行 `PUBLIC_FANS_CHAT_URL=http://127.0.0.1:8792/chat.js npm run build` 和 `npm run preview`。仅接受本机回环地址的 8792 端口和固定脚本路径。

## 发布

正式地址是 <https://sangmu.me>。合并到 `master` 后，`.github/workflows/pages.yml` 用 GitHub Actions 构建 `dist/`，再用 `actions/upload-pages-artifact` 和 `actions/deploy-pages` 发布。Pull Request 只构建、不发布。

如需同时发布到 [EdgeOne Makers](https://pages.edgeone.ai/document/importing-a-git-repository)，在控制台导入 `anthonyli/me`，选择 `master` 作为生产分支，根目录保持为仓库根目录。[edgeone.json](edgeone.json) 指定 Node.js 24.11.0、安装和构建命令以及输出目录。两边独立构建，只有带内容哈希的 `/_astro/` 文件使用一年缓存。

导入仓库不会自动切换域名。先用独立的自定义子域名验证 HTTPS、两版首页、笔记和赞赏码。启用中国大陆节点前需按[平台要求](https://pages.edgeone.ai/document/custom-domain)完成域名备案。

检查文案字段和类型：

```bash
npm run check
```

## 预览

![像素山谷](docs/preview/valley.webp)

[手机预览](docs/preview/valley-mobile.webp) · [星空预览](docs/preview/valley-night.webp)

经典首页，桌面宽度 1440：

![经典版桌面预览](docs/preview/desktop.png)

经典首页，窄屏宽度 390：

![经典版窄屏预览](docs/preview/mobile.png)

经典首页上的 PageOn、Pet Bloom、Compare，以及 `/book` 里的 2026 圣诞书：

![三件公开站点](docs/preview/works.png)

圣诞书从首页「打开 2026」进入：

![圣诞书预览](docs/preview/book.png)

页头可以在霓虹、矩阵、日落之间换色。圣诞书自己还有一套颜色开关，音乐要点了才加载。

## 怎么改内容

| 文件 | 改什么 |
| --- | --- |
| `public/xmas/book.js` | 圣诞书章节、会话统计、粒子和玩法。数字按 2026 年原书留着 |
| `src/data/site.json` | 标题、简介、三个数字、导航、页脚、X / GitHub / 邮箱 |
| `src/data/updates.json` | 本期目录。占位条目把 `placeholder` 设为 `true`，标题里写明「待补充」 |
| `src/data/channels.json` | 自媒体。标题里写一次 ABCD伐木雷。只放已经核实的 X 和 GitHub |
| `src/data/projects.json` | 8 个公开项目的名称、介绍、官网、仓库和 Star 数 |
| `public/support/sangmu.png` | 微信赞赏码原图。构建时由 `src/components/SupportCode.astro` 生成 WebP |
| `src/data/archive.json` | 2019 年履历。四类名称不要改。没有外链的项目继续让 `href` 为 `null` |
| `src/data/friends.json` | 两版首页「关于我」下方的友情链接，按 `items` 顺序展示 |
| `src/data/about.json` | 关于我正文和右侧事实 |
| `src/content/notes/` | 笔记。一篇一个 Markdown，front matter 写 `title`、`description`、`date`、`kind`（开发实践、资料综述、阅读笔记或引文汇编）、`category`（一个）和 `tags`（多个）。列表在 `/notes`，分类在 `/notes/category/…`，标签在 `/notes/tag/…` |

仓库目录里那三条，是 2026-11-28 从 GitHub 公开提交标题收的，不是文章。写完的笔记放在 `src/content/notes`，从导航进 `/notes`。首页这份目录仍然不放正文。

在 `friends.json` 的 `items` 里添加朋友的昵称、站点简介和 HTTPS 地址。`note` 可选，显示在昵称后的括号里。

```json
{
  "name": "伊森",
  "note": "人称军师",
  "summary": "Rovin 英文阅读",
  "href": "https://rovin.study/"
}
```

### 首页字体与加载检查

两版首页都内联样式。像素版还内嵌本页的像素字。经典版的 Noto Serif SC 和 Newsreader 只加载本页用到的字。笔记、孩子们的作品和圣诞书继续使用原字体文件。

构建时，`src/components/ValleyPicture.astro` 为四张山谷 WebP 原图生成同尺寸的 AVIF。像素首页按昼夜和屏幕方向只预加载一张 AVIF，不支持 AVIF 的浏览器使用 WebP。构建会检查四张 AVIF 和赞赏码 WebP 均小于各自的原图。

改了首页文案、作品名或寻宝提示后，用 [uv](https://docs.astral.sh/uv/) 从构建结果和本地字体重新生成子集。如果经典版新标题的字不在本地源字体里，先用 `npm run fonts` 更新源字体。

```bash
npm run build
uv run scripts/subset-home-fonts.py
npm run build
```

生成的字体和 `src/styles/classic-fonts.css` 随代码提交。正常构建无需 Python。`npm run build` 会检查两版首页是否引入阻塞样式表，并检查每页压缩后的 HTML（24 KiB 以内）和经典版字体总量（48 KiB 以内）。

## 2019 年的记录

改版前的 README 原样放在 [`history/2019-readme.md`](history/2019-readme.md)。禾优曼、mock、lexis 的介绍和图片仍在 `docs/hum`、`docs/mock`、`docs/lexis`。页面上的履历只保留原文写过的功能和技术；原文空链接的项目没有补外链。

## 还没有放上首页的

头像、播客、粉丝数都还没有。笔记在 `/notes`，首页优先展示工具和开发实践。没有核实过的地址不要写进首页，也不要编网址。邮箱用的是原来 README 里的公开地址。

## 页面上的数字

- **16**：编程大约十六年，本人所说的约数。
- **8** 个公开近作，不含 2019 年履历。
- **99** 颗 Star，统计截至 2026-12-16 的全部公开非 fork 仓库。
- 同日展示的 8 个项目分别为 token-free-model 1、Laya Pilot 66、Vi-Say 14、PageOn 5、Pet Bloom 4、Compare 2、DeckSay 2、AI Relay 1。

更新数字时，同步调整 `src/data/site.json` 的 `figuresAsOf` 和统计文案，以及 `src/data/projects.json` 的 `starsAsOf`。
