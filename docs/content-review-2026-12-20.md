# sangmu.me 内容与复审检查

2026-12-20，基线为 `origin/master` 的 `aa28ed5`。本次检查针对主站，未发布。后台提供的原因是低价值内容，未指明页面。以下为编辑判断，无法据此预测复审结果。

## 读者现在能做什么

首页提供封面裁切、热点定位、PNG 下载与 CSS 复制。两个案例分别从橘猫按钮的位置和四张山谷场景图出发，给出可在本地复现的步骤。数据来自仓库文件和构建产物，不推算访问速度、流量或收入。

## 旧笔记核对

| 原文路径（相对 /notes/） | 类型 | 核对结果与处理 |
| --- | --- | --- |
| google-search | 阅读笔记 | 对照 [Google 的 noindex 说明](https://developers.google.com/search/docs/crawling-indexing/block-indexing)，更正禁止抓取和禁止索引的区别。区分官方原文与中文整理。 |
| semrush | 阅读笔记 | 补上 [Google 生成式搜索指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)，保留第三方解读属性。 |
| ahrefs | 阅读笔记 | 关键词和 AI 两篇原文链接可达。限定 AI 测试的适用范围，保留二手引用提示。 |
| backlinko | 阅读笔记 | 两篇来源标题与主题相符，数字保留在来源案例语境内。 |
| moz | 阅读笔记 | 入门指南总览可达，保留仅归纳总览的说明。 |
| baoge | 阅读笔记 | 来源页面可达。FAQ 标记与引用概率的关系没有独立证据，综述保留这一限制。 |
| gefei | 阅读笔记 | 来源分散在各小节，未读清单独立保留。微信正文与截图未逐条复核。 |
| geo-paper | 阅读笔记 | 核对论文编号与标题，实验结果不外推到本站。 |
| paul-graham | 阅读笔记 | 原作链接可达，仍是长篇中文转述。后续建议压缩并补充自己的应用实例。 |
| hacker-news | 阅读笔记 | 对照 [Show HN](https://news.ycombinator.com/showhn.html) 的试用、参与及拉票规则，调整标题以免被误认成官方页面。 |
| product-hunt | 阅读笔记 | 对照[推荐规则](https://help.producthunt.com/en/articles/9883485-product-hunt-featuring-guidelines)，区分能立即试用的产品和纯等候名单，论坛公告仍未核实。 |
| product-promotion | 资料综述 | 修复指向不存在的出处表的链接，区分工作建议与平台规则，更新 FAQ 变更。 |
| seo-geo-consensus | 资料综述 | 补核官方来源。按 [Google 更新日志](https://developers.google.com/search/updates) 更正沿用 2023 年 FAQ 展示限制的说法。 |
| poteto-prompts | 引文汇编 | 保留原帖和仓库链接，标明主分支可能变化，去掉无法证实的绝对判断。长段引用未逐条比对，未确认转载范围。暂设 noindex，保留旧地址。 |

来源可达只表示能打开对应页面。未逐条核验全部数字、X 和微信帖子，也没有据此认定取得转载许可。`noindex` 仅用于搜索索引管理，不能解决授权问题。

## 验收和上线后检查

- 旧 14 篇正文及 26 个聚合地址仍可用。原有 22 个单篇聚合页不再从目录和正文引流。新增前端标签后，导航只显示前端、推广、SEO、GEO。27 个聚合页均不进入站点地图。
- 本地检查了 52 个 HTML 文件的站内链接和锚点，包含两个独立小游戏。`npm run check` 和 `npm run build` 通过。ego-browser 分别验证了横竖屏、昼夜首图、两套主题、工具本地选图、下载和复制。桌面与手机模拟不覆盖所有真实设备。
- 上线前核对引文汇编的使用范围。缺少许可依据的长段原文可先在仓库保留历史，公开页改为自写摘要、短引与出处。
- 上线后从外网打开首页、工具、两篇手记、旧链接和隐私说明。核对 `/robots.txt`、`/sitemap.xml`、`/ads.txt` 和首页账号标记。确认[站点关联方式](https://support.google.com/adsense/answer/7584263?hl=zh-Hans)仍有效，检查生产环境实际脚本和第三方请求。
- 收集真实试用反馈，确认移动阅读和下载都能用，再由站主决定是否申请复审。[Google 的站点准备说明](https://support.google.com/adsense/answer/7299563?hl=zh-Hans)强调原创价值和易用性。日后启用广告前，先核实适用的同意机制、更新披露，继续排除儿童区、纯导航页和引文汇编。
