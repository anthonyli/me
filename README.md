# Anthony Li

Anthony Li 的个人主页。根路径是官网：口号、自媒体、7 个公开项目和关于我。版式用圣诞书的霓虹、切角和色差标题，打开时有一段可跳过的开场。整本可翻的圣诞书单独放在 `/book`。文案仍在 `src/data`。首页不放动态、推荐和 2019 年履历。圣诞书按年收，现在只列出 2026，入口在 `/book`。

本地预览：<http://127.0.0.1:4477>

## 圣诞书

`/book` 的交互和章节原文来自 2026 年那本圣诞书，没有另写指标、引言或外链。

- 拖动旋转，点按震荡，长按超载，抓住飘出来的星光球
- 开场右上角可以「跳过开场」。系统开了「减少动态效果」时，不开场，也不自动翻页
- 窄屏少画一些粒子
- 「开启音乐」之前不加载、不播放背景音乐。曲目在 `public/xmas/score.m4a`
- 颜色可以在霓虹、矩阵、日落之间换
- PageOn、萌芽、Falcon 的作品实图点开看大图
- 书里的会话次数、Star 以外的版本号，都按书写的那年留下，不在这里改成新数字

首页是自媒体、7 个公开项目和关于我（含调酒师那句）。2019 年履历还留在 `src/data/archive.json` 和 `history/`，页面上不再放。抖音、小红书、B 站、视频号的账号名是 ABCD伐木雷，主页链接还没有，所以页面上只写名字。配色可以在霓虹、矩阵、日落之间换。有实图的项目可以点开大图，图片要等你打开才下载。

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

`anthonyli.github.io` 是另一个旧 Jekyll 仓库，不要改它，也不要在那个仓库里绑定 `sangmu.me`。

### 阿里云解析

`sangmu.me` 的 NS 是 `dns3.hichina.com`、`dns4.hichina.com`。不要改 NS。到阿里云云解析 DNS 里给这个域名加记录，主机记录 `@` 就是顶级域。

| 主机记录 | 类型 | 记录值 |
| --- | --- | --- |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `@` | AAAA | `2606:50c0:8000::153` |
| `@` | AAAA | `2606:50c0:8001::153` |
| `@` | AAAA | `2606:50c0:8002::153` |
| `@` | AAAA | `2606:50c0:8003::153` |
| `www` | CNAME | `anthonyli.github.io` |

`www` 的 CNAME 只是让 `www.sangmu.me` 走到 GitHub Pages，再跳到 `https://sangmu.me`。这不是去修改 `anthonyli.github.io` 仓库。

不要改 `compare.sangmu.me`。它已经 CNAME 到 `software-compare.pages.dev`，和这个主页无关。

解析生效后，GitHub 会给 `sangmu.me` 申请 HTTPS，有时要几分钟到一天。如果 Pages 设置页另外给出一条域名验证 TXT，按它显示的内容原样添加，不要自己编一条。

检查文案字段和类型：

```bash
npm run check
```

## 预览

官网首页，桌面宽度 1440：

![官网桌面预览](docs/preview/desktop.png)

官网首页，窄屏宽度 390：

![官网窄屏预览](docs/preview/mobile.png)

首页上的 PageOn、Pet Bloom、Compare，以及 `/book` 里的 2026 圣诞书：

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

## 版式参照

信息架构和排版节奏参照 [qiaomu.ai](https://www.qiaomu.ai/) 这一类编辑部个人站，不是通用作品集模板，也没有搬对方的文案、头像、指标、项目或图片。

靠近的地方：

- 报头放日期、周次和居中的名字，导航吸顶
- 两行超大宋体标题，下面一条细线
- 细线之下左边是短介绍，右边是大号数字
- 本期目录三栏，每条是日期、栏目、标题
- 自媒体区用左主卡、右编号列表，放在参考站播客的位置
- 项目是通栏文字行，可以去官网或 GitHub
- 更早的项目按 2019 年的四类收成履历，不和近作混在一列
- 朋友推荐保留左说明、右空位，并写明待补充
- 关于我用两行标题、首字下沉和右侧事实收尾
- 黑白、直角按钮、衬线标题配无衬线正文，另有深色模式
- 窄屏收成单栏，导航横向滚动

技术上用 Astro 做静态页。长文内容以后仍建议继续放在 JSON 或 Markdown 里，而不是写进组件。
