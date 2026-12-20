---
title: "不懂 SEO 也能用的产品推广指南"
description: "不懂 SEO 也能顺着做的产品推广路线：地基、需求、页面、首发、外链和 GEO。"
date: "2026-12-10"
kind: "资料综述"
category: "Anthony Li"
tags:
  - "SEO"
  - "GEO"
  - "推广"
---
<aside class="source-note">
<p>写给：做了一个产品（网站、工具、App），但不懂 SEO，想让更多人找到它的人。</p>
<p>整理日期：2026-12-10（北京时间）。内容来自：哥飞公众号，Google 官方（含 Danny Sullivan、John Mueller），Ahrefs（Tim Soulo 等），Backlinko（Brian Dean 等），Moz，Semrush，GEO 学术论文，保哥（张文保），Paul Graham，Hacker News 和 Product Hunt 官方规则。涉及平台规则时以平台原文为准。文中的完成标准和时间安排是行动建议。标「<strong>补充</strong>」的是我加的常规做法，没有出处。</p>
<p>2026-12-14 补充：参考<a href="https://siuserxiaowei.github.io/gefei-2026-winter/?v=26ac2f7">哥飞 2026 冬季出海复盘</a>，补了选词、找现有落地页和每周复盘的做法。案例只作示范，不代表站点实测。</p>
<p>各位作者的原文提炼在按人分篇的笔记里，链接见下方。哥飞有正文的文章按主题写在 <a href="/notes/gefei">哥飞这篇</a>，读不到的篇目标在文末。</p>
<p>相关笔记 · <a href="/notes/gefei">哥飞</a> · <a href="/notes/google-search">Google</a> · <a href="/notes/ahrefs">Ahrefs</a> · <a href="/notes/backlinko">Backlinko</a> · <a href="/notes/moz">Moz</a> · <a href="/notes/semrush">Semrush</a> · <a href="/notes/geo-paper">GEO 论文</a> · <a href="/notes/baoge">保哥</a> · <a href="/notes/paul-graham">Paul Graham</a> · <a href="/notes/hacker-news">Hacker News</a> · <a href="/notes/product-hunt">Product Hunt</a> · <a href="/notes/seo-geo-consensus">汇总</a></p>
</aside>

## 第一部分：先搞懂 8 个词（只要 5 分钟）

| 词 | 白话解释 |
|---|---|
| **SEO**（搜索引擎优化） | 让你的网页在谷歌、百度等搜索结果里排得靠前，带来免费访问 |
| **GEO**（生成式引擎优化） | 让 ChatGPT、Perplexity、谷歌 AI 概览这类 AI 回答问题时提到、引用你的产品。这个词出自 2023 年的一篇论文（[arXiv:2311.09735](https://arxiv.org/abs/2311.09735)）。谷歌官方认为它本质上还是 SEO（[Google AI 指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)） |
| **关键词** | 用户在搜索框里输入的词，例如「免费录屏软件 Mac」 |
| **收录 / 索引** | 搜索引擎把你的网页存进它的数据库。不收录就不可能被搜到 |
| **Title、Description、H1** | 网页标题（显示在浏览器标签和搜索结果里）、搜索结果下方的摘要、页面上最大的那个标题。哥飞把它们合称 TDH（[哥飞 TDH](https://mp.weixin.qq.com/s/41O1gg8bfU5MdmKkann8Aw)） |
| **内链 / 外链** | 内链是你网站内部页面之间的链接；外链（也叫反链）是别的网站指向你的链接（[哥飞 链接图解](https://mp.weixin.qq.com/s/7fz5Ff2Gga6TkXyYSiGN9w)） |
| **服务端渲染** | 网页文字直接写在服务器返回的 HTML 里，而不是等浏览器运行 JavaScript 后才出现（[哥飞 渲染](https://mp.weixin.qq.com/s/ibWT766ftLAq2LrH4wMUWw)） |
| **Google Search Console（GSC）** | 谷歌免费的站长后台，能看你的网站有没有被收录、被谁搜到、排第几 |

---

## 第二部分：总路线图（按顺序做，带时间）

| 时间 | 阶段 | 目标 | 做完的标志 |
|---|---|---|---|
| 第 1 天 | 0. 准备 | 装好「仪表盘」 | GSC 已验证，统计代码能看到访问 |
| 第 1 周 | 1. 地基检查 | 搜索引擎和 AI 能读到你的网站 | 7 项技术检查全部通过 |
| 第 1–2 周 | 2. 找需求 | 知道用户在搜什么、问 AI 什么 | 一张 20–30 个词或问题的表 |
| 第 2–4 周 | 3. 做页面 | 首页加 5–10 个精品页 | 每页对应一个需求，TDH 都写好 |
| 第 3–4 周 | 4. 首发 | 主动拉来第一批用户 | 20–50 个真实用户，收到反馈 |
| 第 2–3 个月 | 5. 站外露出 | 外链和第三方提及 | 至少 10 个站外位置提到你 |
| 第 2 个月起 | 6. GEO | AI 能说对、会推荐你 | 主流 AI 说出的产品信息正确 |
| 每周 | 7. 复盘 | 按数据改 | 每周一条改进记录 |

**顺序很重要**：下层没做好，上层白做。Moz 的「SEO 需求层次」把「能被抓取」放在最底层（[Moz](https://moz.com/beginners-guide-to-seo)），Google 能执行 JavaScript，但重要正文优先在初始 HTML 提供，能减少对后续渲染和接口的依赖（[Google JavaScript SEO 指南](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)）。

---

## 阶段 0：准备（第 1 天，约 2 小时）

### 0.1 开通 Google Search Console
- **做什么**：让谷歌告诉你，你的网站被搜到了多少次、排第几。
- **怎么做**：
  1. 打开 search.google.com/search-console，添加「网域」资源，按提示在域名服务商那里加一条 DNS 记录。
  2. 如果用「网址前缀」方式添加，之后提交 sitemap 的网址必须和它一致（[哥飞 sitemap](https://mp.weixin.qq.com/s/tLICUE-1vSXN_maZXsDHgA)）。
- **工具**：Google Search Console（免费）。
- **产出**：一个已验证的站点。
- **完成标准**：GSC 显示「所有权已验证」。

### 0.2 装统计
- **做什么**：GSC 只看搜索带来的访问，其他渠道的访问要靠统计代码看（[哥飞 低竞争词](https://mp.weixin.qq.com/s/f1osmCVVLgCXo6RNU89xpg)）。
- **怎么做**：装 Google Analytics 或微软 Clarity，两者都免费。面向国内用户可再加百度统计（**补充**）。
- **完成标准**：自己打开网站，统计后台能看到这次访问。

### 0.3 写一句话定位
- **做什么**：写清楚「这个产品为谁解决什么问题」，再列 3–5 个核心词。
- **为什么**：Backlinko 建议先定 3–5 个用户画像，再规划内容（[Backlinko 2026 趋势](https://backlinko.com/seo-this-year)）。哥飞建议全站页面都围绕核心关键词（[哥飞 谷歌喜欢](https://mp.weixin.qq.com/s/yGFoA4ic7jBpXHfCqZWSMw)）。
- **产出**：一段定位 + 用户画像 + 核心词。这段话以后会反复用到简介、发布帖和 AI 优化里。
- **完成标准**：你能用一句话向陌生人说清楚产品是什么。

---

## 阶段 1：地基检查（第 1 周，半天）

逐项检查，全部打勾再往下走。

| # | 检查项 | 怎么查 | 合格标准 | 出处 |
|---|---|---|---|---|
| 1 | 正文在 HTML 里 | 浏览器右键「查看网页源代码」，Ctrl+F 搜页面上看得到的一句话 | 能搜到，且出现在 HTML 标签里，不是 JSON 数据里 | [哥飞 渲染](https://mp.weixin.qq.com/s/ibWT766ftLAq2LrH4wMUWw) |
| 2 | 关键信息是可见文字 | 看价格、功能是否只存在于图片或结构化数据里 | 页面上有可见文字 | [Ahrefs AI 指南](https://ahrefs.com/blog/how-to-optimize-for-ai-search/)：该次测试中的 5 个系统忽略了 JSON-LD，只看可见 HTML |
| 3 | robots.txt 可访问 | 打开 `你的域名/robots.txt` | 返回内容，没有误禁搜索引擎 | [哥飞 robots](https://mp.weixin.qq.com/s/KtgO0FQ2nOKFNNMM6VPoiw) |
| 4 | 没有误禁 AI 搜索爬虫 | robots.txt 里没有 `Disallow` OAI-SearchBot | 想出现在 ChatGPT 搜索里，就要允许 OAI-SearchBot；GPTBot 只管训练，可以单独禁止 | [OpenAI 爬虫说明](https://platform.openai.com/docs/bots) |
| 5 | sitemap 已提交 | 打开 `/sitemap.xml` 或 `/sitemap-index.xml`，再提交到 GSC | GSC 显示「成功」 | [哥飞 sitemap](https://mp.weixin.qq.com/s/tLICUE-1vSXN_maZXsDHgA) |
| 6 | canonical 正确 | 源码里 `rel="canonical"` 是否指向当前页自己 | 每页指向自己，不是全部指向首页 | [哥飞 canonical](https://mp.weixin.qq.com/s/C4Q_h6gYOp_fohELvAfQMQ) |
| 7 | 多语言有独立网址 | 切换语言时网址会不会变 | 每种语言一个网址，互相加 hreflang 标注 | [哥飞 理解](https://mp.weixin.qq.com/s/Dgf_3fJmNrBWj6u76essUw)、[Google hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions) |

**如果正文靠 JavaScript 加载**：先看初始 HTML，再用 GSC 的[网址检查](https://support.google.com/webmasters/answer/9012289)实时测试，看渲染结果有没有正文，检查脚本和数据是否加载失败。不存在的页面应返回 404，避免把空白或错误页当正常页返回 200（[Google 的 soft 404 说明](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics#avoid-soft-404-errors-in-single-page-apps)）。实时测试通过只说明页面可能具备被索引的条件，不等于已收录。

**原笔记示例（2026-12-10 的观察）**：compare.sangmu.me 的第 1、3、5、6 项都通过了，第 7 项不通过：中英文在同一个网址里靠 JS 切换，没有 hreflang。sangmu.me 的第 3、5 项不通过：robots.txt 和 sitemap 都是 404。

**不用做的事**：llms.txt。谷歌搜索不使用它，做了对谷歌排名无益也无害（[Google AI 指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）。其他 AI 服务可能会用（[Semrush](https://www.semrush.com/blog/google-publishes-generative-ai-search-guide/)），所以优先级最低。

---

## 阶段 2：找需求（第 1–2 周）

### 2.1 先确认有人搜
- **为什么**：Ahrefs 研究了 10 亿多个页面，90.63% 没有任何谷歌流量，原因之一是写了没人搜的主题（[Ahrefs 关键词研究，Tim Soulo](https://ahrefs.com/blog/keyword-research/)）。哥飞的说法是：搜索量来自「共识」，也就是很多人会用同一个词去搜（[哥飞 共识](https://mp.weixin.qq.com/s/EvOmXsY-gX4_Ntxw_PK7aw)）。
- **怎么做**：
  1. 在谷歌搜索框输入核心词，记下下拉联想词（[哥飞 用户要什么](https://mp.weixin.qq.com/s/bbqFltIfMlUkTQLfM6LAlg)）。
  2. 在 Google Trends 看这个词是不是在变热（[哥飞 低竞争词](https://mp.weixin.qq.com/s/f1osmCVVLgCXo6RNU89xpg)、[Ahrefs](https://ahrefs.com/blog/keyword-research/)）。
  3. 把和用户聊天时他们用的说法记下来，这是新词的来源（[Ahrefs](https://ahrefs.com/blog/keyword-research/)）。
  4. 到 Reddit 或社区搜相关词，看有没有人在问（哥飞文中 Henry 的做法，[哥飞 工具站内容](https://mp.weixin.qq.com/s/VVC13q_rar8Qsbz_a7JcrA)）。
- **工具**：谷歌下拉词、Google Trends、Ahrefs 免费关键词工具（[Ahrefs](https://ahrefs.com/blog/keyword-research/)），有预算再用 Semrush 或 Similarweb。

### 2.2 弄清用户想要什么
- **怎么做**：把词放到谷歌里搜，点开第一页的前几个结果看看是什么类型的页面；再问 AI「人们搜 xxx 是想找什么？」，两边对照（[哥飞 用户要什么](https://mp.weixin.qq.com/s/bbqFltIfMlUkTQLfM6LAlg)）。

**补充：搜完第一页，再决定值不值得做。** 参考[冬季出海复盘](https://siuserxiaowei.github.io/gefei-2026-winter/?v=26ac2f7)的选词工作台，可以先记四件事：

1. **第一页是什么**：对比、教程、工具、商品还是下载页？结果混杂时，先写清楚要服务哪种需求。
2. **竞争弱在哪里**：例如靠前的页面没回答关键条件、只覆盖别的系统，或价格已过期。不要只看关键词难度分，也别把一次搜索当长期结论；记下查询、地区、设备和日期，方便复查。
3. **自己能补什么证据**：例如免费限制、系统版本，或同一条件下的实际操作结果。没亲测就标明是文档核对，不把猜测写成结论。
4. **有没有现成页面**：有且回答的是同一需求，就优先更新；同义词自然放在同一页，不为词序变体单开页。只有需求不同、现有页面确实接不住时才考虑新页面。

### 2.3 收集用户会问 AI 的问题（GEO 用）
- **怎么做**：写下 5–10 个用户可能问 AI 的完整问句，例如「Mac 上有没有免费、没水印的录屏软件」。拿去问 ChatGPT、Perplexity，记下 AI 引用了哪些网站（[Backlinko 2026 趋势](https://backlinko.com/seo-this-year)）。
- **为什么**：AI 搜索的提问更长、更具体（谷歌称 AI 模式的平均提问长度是传统搜索的 3 倍，[Danny Sullivan](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)）；具体场景的页面更容易被引用（[Backlinko](https://backlinko.com/seo-this-year)）。

### 2.4 选词：快慢搭配
- **新站主要做低竞争词**：新词、热点词、竞争页面少的老词，不需要多少外链就能有排名（[哥飞 新站怎么做页面](https://mp.weixin.qq.com/s/F4Z3HmA25GJvUPeqUW3zXw)、[哥飞 真相](https://mp.weixin.qq.com/s/_OtniXBdKlKUuz_5zr9UKw)）。
- **同时早做 1–2 个对业务最重要的难词**：外链要时间积累，越早开始越好（[Ahrefs，Tim Soulo](https://ahrefs.com/blog/keyword-research/)）。
- **我的判断**：大约八成精力放低竞争词，用来尽快拿到第一批流量；两成放核心难词。
- **产出**：一张表，列「词或问题 / 用户想要什么 / 适合的页面类型 / 竞争强弱 / 优先级」。
- **完成标准**：表里有 20–30 条，前 5–10 条你有把握做得比现在的搜索结果更好。

---

## 阶段 3：做页面（第 2–4 周）

### 3.1 一个需求做一个页面，页面类型跟着需求走
- 用户要信息就做图文页，要功能就做工具页，要找产品就做产品页，要文件就做下载页；不是只会写博客（[哥飞 用户要什么](https://mp.weixin.qq.com/s/bbqFltIfMlUkTQLfM6LAlg)）。
- 推广产品最常用的 4 类页面：
  1. **产品首页**：一句话说清是什么、给谁用、怎么开始。
  2. **对比页**：「你的产品 vs 竞品」。Ahrefs 说这类页面容易进入 AI 关于品牌的对话（[Ahrefs AI 指南](https://ahrefs.com/blog/how-to-optimize-for-ai-search/)）。
  3. **场景页**：「用 X 做 Y」，例如「独立开发者怎么选录屏软件」（[Ahrefs](https://ahrefs.com/blog/how-to-optimize-for-ai-search/)、[Backlinko](https://backlinko.com/seo-this-year)）。
  4. **数据页 / 资源页**：Canva 为每个「xxx 尺寸」做一页，用表格给数据，再用文字解释（[哥飞 canva](https://mp.weixin.qq.com/s/GTLFspyGynMQtCZ7ZuWIew)）。
- **示例**：compare.sangmu.me 的产品页（价格、免费限制、官网来源、更新时间）就是好的数据页，下一步可以加「A vs B」对比页。

### 3.2 每页写好 TDH
- **Title**：包含这个页面的目标词；每页都不一样，不要只写品牌名或「Home」（[哥飞 谷歌喜欢](https://mp.weixin.qq.com/s/yGFoA4ic7jBpXHfCqZWSMw)、[哥飞 Pixverse 评测](https://mp.weixin.qq.com/s/zjPfzncjUGyhAVo6lTz8ow)）。
- **Description**：一两句话说清这个页面能解决什么。
- **H1**：每页一个，写主题；用 H2 分小节（[哥飞 TDH](https://mp.weixin.qq.com/s/41O1gg8bfU5MdmKkann8Aw)）。
- **不用写 keywords 标签**：谷歌不使用它（[Google 入门指南](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)、[哥飞 TDH](https://mp.weixin.qq.com/s/41O1gg8bfU5MdmKkann8Aw)）。
- **不要堆关键词**：违反谷歌垃圾政策（[Google 入门指南](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)）；在 AI 回答里也没有效果（[GEO 论文](https://arxiv.org/abs/2311.09735)）。
- **完成标准**：随机看 5 个页面，标题互不相同，都能看出是给哪个需求的。

### 3.3 内容要「独特、有数据、有出处」（SEO 和 GEO 都受益）
- **写自己亲测的内容**，不要写「十大技巧」这类谁都能写的大路货（[Google AI 指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)、[Danny Sullivan](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)）。
- **加统计数据、引用来源和权威引语**：论文实验里这几种方法最多把 AI 回答中的可见度提升 40% 以上（[GEO 论文](https://arxiv.org/abs/2311.09735)）；引用权威来源也能提升可信度（[哥飞 算法2025](https://mp.weixin.qq.com/s/eDjezFKVMypoGK_R1bAHQw)）。
- **每一节开头先给结论**（BLUF，结论先行），写具体的名字、日期和数字（[Ahrefs AI 指南](https://ahrefs.com/blog/how-to-optimize-for-ai-search/)）。
- **写明作者是谁**（[Google 有用内容](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)）。
- **工具类页面也要有文字说明**：谷歌不会替你运行工具（[哥飞 理解](https://mp.weixin.qq.com/s/Dgf_3fJmNrBWj6u76essUw)）。
- **可以用 AI 写初稿，但必须人工加入真实经验再发布**：谷歌惩罚的是低质量内容，不是 AI 本身（[保哥](https://zhangwenbao.com/ai-seo-practical-guide.html)、[哥飞 O3 落地页](https://mp.weixin.qq.com/s/G9F_jkl0MrKPSnhGqGqQcw)）。
- **不要追求字数**：谷歌没有偏好的字数（[Google 有用内容](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)）。

### 3.4 一次只上少量页面
- 新站每次上 10 个页面，看 GSC 里是否被收录、是否有曝光；都正常再上 20 个（[哥飞 新站不批量](https://mp.weixin.qq.com/s/X4lIBRE_tjjLNMhU1jfQdA)）。
- 为了排名批量生成大量低价值页面，属于谷歌的「规模化内容滥用」（[Google 垃圾政策](https://developers.google.com/search/docs/essentials/spam-policies)）。

### 3.5 内链：让每个新页面都有入口
- 首页放「最新」「热门」列表；每页放「相关页面」；内页要能链回栏目页和首页；用文字链接，不用图片链接（[哥飞 内链](https://mp.weixin.qq.com/s/s3wjxhNTrfqj5go6hFqXJg)）。
- 任何页面从首页点击 3 次以内能到（[哥飞 理解](https://mp.weixin.qq.com/s/Dgf_3fJmNrBWj6u76essUw)）。
- **示例**：compare.sangmu.me 的产品页主内容区只有 2 个站内链接，加上「同类软件对比」就是成本最低的改进。

### 3.6 让人愿意留下来
- 尽量不登录就能试用（[哥飞 停留时间](https://mp.weixin.qq.com/s/tr2uOLXGfaj9GKKURLIWJQ)）；Show HN 也要求尽量免注册（[Show HN 规则](https://news.ycombinator.com/showhn.html)）。
- 加载快、手机上好用（[哥飞 谷歌喜欢](https://mp.weixin.qq.com/s/yGFoA4ic7jBpXHfCqZWSMw)）。

**阶段 3 完成标准**：5–10 个页面全部通过阶段 1 的检查，TDH 齐全，每页都有至少 3 个内链入口；然后在 GSC 里提交 sitemap，并对首页「请求编入索引」（**补充**：这是 GSC 的常规功能）。

---

## 阶段 4：首发，主动拉第一批用户（第 3–4 周）

> 搜索流量要几周到几个月才会来；早期必须自己出去找人。

### 4.1 手动找 20–50 个用户
- Paul Graham 说：早期最常做的「不可规模化的事」就是手动招募用户，「你不能等用户来找你」（[Paul Graham](https://paulgraham.com/ds.html)）。
- **怎么做**：
  - 列出 50 个可能需要这个产品的人或社群，逐个私聊、演示，收集反馈。
  - 可以先专注一个很窄的人群（[Paul Graham](https://paulgraham.com/ds.html)）。
  - 观察哪类人最热情，再去找更多这类人（[Paul Graham](https://paulgraham.com/ds.html)）。
- **完成标准**：20 个以上真实用户用过，有 10 条以上反馈。

### 4.2 在自己已有的渠道发布
- 把产品介绍和链接放进你自己的 X、GitHub、视频简介和视频内容里。谷歌说在社交媒体和视频平台上分享，也是参与「搜索对话」的方式，这些内容会进入 AI 回答（[Danny Sullivan](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)）。
- 在 GSC 里连接自己的 X、YouTube 等账号，就能看到这些内容在谷歌里的表现（[Danny Sullivan](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)）。
- **示例**：账号「ABCD伐木雷」每期视频可以讲一个 compare.sangmu.me 的对比结论，并在简介里放那一页的链接（**补充**）。

### 4.3 Hacker News「Show HN」（面向英文开发者）
- **规则**（[Show HN 规则](https://news.ycombinator.com/showhn.html)）：
  - 只发别人能试用的东西；注册页、博客文章不算。
  - 必须是自己做的，并且本人在帖子里回复。
  - 尽量免注册。
  - 标题以「Show HN」开头。
  - 不要请朋友点赞或评论。
- **完成标准**：帖子发出后，24 小时内回复了每一条评论。

### 4.4 Product Hunt
- **被推荐的标准**：有用、新颖、做工精良、有创意；只有等候名单且不能立即试用的产品、目录或列表、还做不出来的「空气产品」不会被推荐（[Product Hunt 推荐标准](https://help.producthunt.com/en/articles/9883485-product-hunt-featuring-guidelines)）。
- 第三方文章转引的官方帮助中心说法（**二手**，原页面我没打开）：
  - 不要请人点赞，只请人试用、评论、反馈；
  - 用个人账号发布，提前几周就参与社区；
  - 发布日从太平洋时间 0:01 开始（换算为北京时间 16:01，冬令时）。
- **怎么做**：
  1. 提前 2–4 周准备名称、一句话标语（tagline）、图片和演示视频；
  2. 发布当天第一时间发「制作者评论」，说明你是谁、为什么做、想要什么反馈；
  3. 回复每一条评论。
  （以上是准备建议。[新版发布指南公告](https://www.producthunt.com/p/producthunt/the-new-product-hunt-launch-guide-is-live)未核实正文，链接留作查阅。）
- **完成标准**：提前写好清单，发布当天在线回复评论。

### 4.5 社区和论坛
- 可以参与讨论你的产品和相关话题，但必须真实，并遵守每个平台的规则；**不要雇人不披露身份去说好话**（[Danny Sullivan](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)）。

---

## 阶段 5：站外露出与外链（第 2–3 个月起，持续做）

### 5.1 先做最容易的外链：你自己的地盘
- X、GitHub 主页、各平台简介、你其他产品的页脚，都放上网站链接。nofollow 链接也有用（[哥飞 nofollow](https://mp.weixin.qq.com/s/-872PpGl9bX_Ya0Jo0GGwg)）。
- **完成标准**：至少 6 个站外位置指向你的网站。

### 5.2 抄作业：看竞争对手的外链从哪来
- 看竞争对手的外链来源，找出你也能拿到的，去发布（[哥飞 真相](https://mp.weixin.qq.com/s/_OtniXBdKlKUuz_5zr9UKw)）。
- **摩天楼方法**（[Brian Dean](https://backlinko.com/skyscraper-technique)）：
  1. 找到一篇已经有很多外链的内容；
  2. 做一个更全、更新、带出处的版本；
  3. 只联系曾经链接过原内容的网站。
  Brian 发了 160 封邮件，拿到 17 个链接。
- **工具**：Ahrefs 或 Semrush 的外链报告（有免费额度）。

### 5.3 争取出现在 AI 会引用的第三方网站上
- 用阶段 2.3 记下的「AI 引用的网站」，逐个争取被收录、被评测，或在上面回答问题（[Backlinko 2026 趋势](https://backlinko.com/seo-this-year)）。
- 做一份能被别人引用的数据或调查，是拿到第三方提及的好办法（[Backlinko 2026 趋势](https://backlinko.com/seo-this-year)）。

### 5.4 要有耐心
- 对大多数词，持续加外链三四个月才开始见效（[哥飞 外链五步](https://mp.weixin.qq.com/s/xiyZw0dIJm1J4p4TovyJiQ)）。
- 想让某个页面排上去，先从首页、栏目页这些重要页面给它加内链，不够再加外链（[哥飞 外链五步](https://mp.weixin.qq.com/s/xiyZw0dIJm1J4p4TovyJiQ)）。

**阶段 5 完成标准**：每月新增外链网站数有记录；至少 10 个站外位置提到你。

---

## 阶段 6：GEO，让 AI 说对、会推荐你（第 2 个月起）

### 6.1 统一「品牌一句话 + 5 条关键事实」
- **做什么**：写一段确定、具体的介绍，例如「X 是一款给 Mac 用户的免费录屏工具，无水印，支持系统声音，2026 年 12 月更新」，放到官网、GitHub、X 简介和各平台简介里，各处说法保持一致。
- **依据**：
  - 哥飞实测：高权重网站上一句确定的说法，联网的 AI 会照着说（[哥飞 AISEO 实测](https://mp.weixin.qq.com/s/vVxhdgwlnwWd64Ia1mSTHQ)）；要把想让 AI 看到的信息放在高权重平台，并附上网址（[哥飞 AISEO](https://mp.weixin.qq.com/s/8GlF3K6ZddK1KQ4M_hexlw)）。
  - Ahrefs：自己网站上各页面说法互相矛盾，AI 可能选错信息或干脆不提，所以要保持各处一致（[Ahrefs AI 指南](https://ahrefs.com/blog/how-to-optimize-for-ai-search/)）。
- **红线**：只写真实的话。哥飞那次实测里，媒体把一句他没说过的话安在他头上，AI 也照样引用了，说明 AI 会被错误信息误导（[哥飞 AISEO 实测](https://mp.weixin.qq.com/s/vVxhdgwlnwWd64Ia1mSTHQ)）。刷虚假提及也没有用（[Google AI 指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）。

### 6.2 保持更新
- 价格、限制、功能变了就马上改，并在页面上标更新日期；不要为了显得新而改日期（[Google 有用内容](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)）。
- Ahrefs 的研究：AI 引用的网址平均比谷歌自然结果新 25.7%（[Ahrefs AI 指南](https://ahrefs.com/blog/how-to-optimize-for-ai-search/)）。

### 6.3 图片和视频
- AI 模式里每 5 次搜索就有 1 次用了语音、图片或文档；页面配上高质量图片和视频，能接住这类搜索（[Danny Sullivan](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)）。

### 6.4 结构化数据：可以加，但别指望它
- 谷歌：生成式 AI 搜索不需要特殊的 Schema，但结构化数据对富结果仍有帮助（[Google AI 指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）；[2023 年的限制](https://developers.google.com/search/blog/2023/08/howto-faq-changes)已是历史。按 [Google 更新日志](https://developers.google.com/search/updates)，2026 年 5 月 7 日起搜索结果不再展示 FAQ 富结果。
- Ahrefs 测试：该次测试中的系统忽略了 JSON-LD（[Ahrefs AI 指南](https://ahrefs.com/blog/how-to-optimize-for-ai-search/)）。
- **结论**：FAQ、价格、参数都要**写成页面上看得见的文字**；Schema 可以作为附加项。

### 6.5 测试 AI 怎么说你
- **怎么做**：每月一次，用 ChatGPT（开联网）、Perplexity、Gemini、豆包或元宝问阶段 2.3 的问题和「X 是什么」，记录有没有提到你、信息对不对（**补充**：测试方法）。
- 谷歌 AI 概览的表现可以在 GSC 的生成式 AI 报告和 Insights 报告里看（[Google AI 指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）。
- 谷歌的规则不一定适用于 ChatGPT 等其他 AI，要分开测（[Semrush](https://www.semrush.com/blog/google-publishes-generative-ai-search-guide/)）。
- **完成标准**：主流 AI 对你产品的描述和你的「品牌一句话」一致。

---

## 阶段 7：每周复盘（每周 30 分钟）

| 看什么 | 在哪看 | 发现问题怎么改 | 出处 |
|---|---|---|---|
| 哪些页面没被收录 | GSC「网页」报告 | 先给它们加内链，不要急着加新页面 | [哥飞 新站不批量](https://mp.weixin.qq.com/s/X4lIBRE_tjjLNMhU1jfQdA)、[哥飞 内链](https://mp.weixin.qq.com/s/s3wjxhNTrfqj5go6hFqXJg) |
| 曝光高、点击率低的词 | GSC「效果」报告 | 先改已经有排名的页，不要急着为同一个词再做一页。公开案例里，一个词 7 天曝光 43125、平均排名 6.4、点击率 2.1%、点击 886；改完现有页之后排名到第 2，当天点击过了 900。那 20 分钟具体改了哪一行，原文没写 | [哥飞 1000UV 案例](https://mp.weixin.qq.com/s/zQBG7BeCWYv9NkpLcyAAvQ) |
| AI 概览带来的曝光 | GSC 生成式 AI 报告 | 补内容、更新事实 | [Google AI 指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) |
| 停留时间、跳出率 | 统计后台 | 用来发现体验问题，不据此断定排名为什么变动 | [哥飞 排名回升](https://mp.weixin.qq.com/s/FFHZTTnfOxERt-kQ7If3cw) |
| 排名下降 | GSC | 先看竞争是否变强，再改内容和体验、加外链 | [哥飞 真相](https://mp.weixin.qq.com/s/_OtniXBdKlKUuz_5zr9UKw) |

### 7.1 把曝光、点击和站内动作分开看

| 看到的情况 | 先排查什么 |
|---|---|
| 几乎没曝光 | 用 GSC 查收录和页面对应的查询，再判断需求是否存在、页面是否答对题 |
| 有曝光、少点击 | 在相近排名以及同一国家、设备下，比同类查询的点击率；看标题和摘要是否说清答案 |
| 有点击、少动作 | 在站内统计看用户有没有完成下一步，例如打开同类对比、点击官网或开始试用；先改承接，再考虑做新页 |

GSC 看[查询、页面、国家、设备等维度](https://support.google.com/webmasters/answer/7576553)；站内统计看落地页会话和动作。两边的口径不同，不用 GSC 点击数当站内转化率的分母，也不要把教程的阅读和工具页的试用混成一个指标。

**拿软件对比做个假设演练**：假如 GSC 已有「Mac 免费录屏软件」的曝光，先在「查询 → 网页」看哪一页在接流量。如果现有分类页已在接，就先补免费限制、水印、系统声音和各自来源，再看同一查询的曝光、点击率，以及该落地页引导到对比或官网的比例。「免费 Mac 录屏软件」若是同一需求，不另建一页。这里没有读取实际 GSC 数据，也不设所谓通用达标线。

**完成标准**：每周写一条「改了哪一页、针对哪种需求、用什么指标复查」。

---

## 附录 A：最佳实践对照表

| 实践 | 哥飞怎么说 | 其他专家怎么说 | 结论 |
|---|---|---|---|
| 初始 HTML 提供重要正文 | 原文建议服务端渲染（[G2](https://mp.weixin.qq.com/s/ibWT766ftLAq2LrH4wMUWw)） | 谷歌：能处理 JS，但更复杂（[AI 指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)）；Ahrefs：该次测试只读到可见 HTML（[链接](https://ahrefs.com/blog/how-to-optimize-for-ai-search/)）；Moz：可抓取是最底层（[链接](https://moz.com/beginners-guide-to-seo)） | 优先考虑预渲染或服务端渲染；已有 JS 页面用网址检查验证 |
| 先确认有人搜 | 搜索量来自共识（[G17](https://mp.weixin.qq.com/s/EvOmXsY-gX4_Ntxw_PK7aw)） | Ahrefs：90.63% 的页面零流量（[链接](https://ahrefs.com/blog/keyword-research/)） | ✅ 一致 |
| 页面类型跟着需求走 | 不要只做博客（[G23](https://mp.weixin.qq.com/s/bbqFltIfMlUkTQLfM6LAlg)） | Ahrefs：对比页、场景页（[链接](https://ahrefs.com/blog/how-to-optimize-for-ai-search/)）；Backlinko：细分内容（[链接](https://backlinko.com/seo-this-year)） | ✅ 一致 |
| 选词难度 | 新站只做低竞争词（[G15](https://mp.weixin.qq.com/s/F4Z3HmA25GJvUPeqUW3zXw)） | Tim Soulo：别回避高难度词，早开始（[链接](https://ahrefs.com/blog/keyword-research/)） | ⚠️ 分歧 → 八成低竞争词，加 1–2 个核心难词 |
| 域名/URL 带关键词 | 能提升权重（[G28](https://mp.weixin.qq.com/s/m7qjSN1AoXFQdorBmhe6Nw)） | 谷歌：几乎没作用（[入门指南](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)） | ⚠️ 分歧 → 以谷歌为准，按品牌起名 |
| TDH | 用 TDH 代替 TDK（[G1](https://mp.weixin.qq.com/s/41O1gg8bfU5MdmKkann8Aw)） | 谷歌：标题要独特，不用 meta keywords（[入门指南](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)）；Moz：标题和描述影响点击率（[链接](https://moz.com/beginners-guide-to-seo)） | ✅ 一致 |
| 关键词密度 | 要控制密度（[G19](https://mp.weixin.qq.com/s/pvS_jDPL77wsps4zrnYeYg)） | 谷歌：堆砌违规；GEO 论文：堆砌无效（[链接](https://arxiv.org/abs/2311.09735)） | ⚠️ 部分分歧 → 标题和 H1 放词，正文自然写 |
| 新站不批量灌页面 | 批量必死（[G14](https://mp.weixin.qq.com/s/X4lIBRE_tjjLNMhU1jfQdA)） | 谷歌：规模化内容滥用（[垃圾政策](https://developers.google.com/search/docs/essentials/spam-policies)） | ✅ 一致 |
| 独特内容、数据、出处 | 原创、权威、引用来源（[G6](https://mp.weixin.qq.com/s/yGFoA4ic7jBpXHfCqZWSMw)、[G16](https://mp.weixin.qq.com/s/eDjezFKVMypoGK_R1bAHQw)） | 谷歌：非大路货内容；GEO 论文：统计和引用最有效；保哥：原创经验 | ✅ 一致 |
| 内容切块 | 没讲 | Ahrefs：自成一体、结论先行；谷歌：不需要切块 | ⚠️ 分歧 → 写清楚的小节，不拆成碎页面 |
| 内链 | 首页列新页、相关链接、3 次点击内到达（[G25](https://mp.weixin.qq.com/s/s3wjxhNTrfqj5go6hFqXJg)） | 谷歌：主要通过链接发现页面（[入门指南](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)） | ✅ 一致 |
| 外链 | 照着竞争对手的外链来源做；nofollow 也要（[G10](https://mp.weixin.qq.com/s/_OtniXBdKlKUuz_5zr9UKw)、[G8](https://mp.weixin.qq.com/s/-872PpGl9bX_Ya0Jo0GGwg)） | Brian Dean：摩天楼方法（[链接](https://backlinko.com/skyscraper-technique)）；谷歌：PageRank 只是信号之一 | ✅ 一致 |
| 第三方平台露出 | 把信息放在高权重平台（[G12](https://mp.weixin.qq.com/s/8GlF3K6ZddK1KQ4M_hexlw)） | Backlinko：第三方信号是优先事项；谷歌：参与平台，但要真实 | ✅ 一致（前提是真实） |
| 结论式表述 | 语气越确定，AI 越信（[G13](https://mp.weixin.qq.com/s/vVxhdgwlnwWd64Ia1mSTHQ)） | Ahrefs：被引用的段落更具体、更肯定；GEO 论文测试了权威化表述 | ✅ 一致（只说真话） |
| FAQ / Schema | 没专门讲 | 保哥：FAQ Schema 大幅提升 AI 引用；Ahrefs：样本中 AI 忽略 JSON-LD；谷歌已停止展示 FAQ 富结果 | ⚠️ 分歧 → 写成可见文字，Schema 可选 |
| llms.txt | 没讲 | 谷歌：不使用；Semrush：其他 AI 可能使用 | 优先级最低 |
| 用户行为信号 | 停留时间、跳出率影响排名（[G26](https://mp.weixin.qq.com/s/tr2uOLXGfaj9GKKURLIWJQ)） | 我读过的谷歌文档里没有表态 | ❓ 未核实；改善体验总归有益 |
| 新鲜度 | 新鲜度占比约 6%（[G16](https://mp.weixin.qq.com/s/eDjezFKVMypoGK_R1bAHQw)） | Ahrefs：AI 更常引用新内容；谷歌：不要假改日期 | ✅ 一致 |
| 早期主动拉用户 | 去 Reddit 验证需求（[G5](https://mp.weixin.qq.com/s/VVC13q_rar8Qsbz_a7JcrA)） | Paul Graham：手动招募用户（[链接](https://paulgraham.com/ds.html)） | ✅ 互补 |
| 免注册试用 | 不登录就能用，能提升排名（[G26](https://mp.weixin.qq.com/s/tr2uOLXGfaj9GKKURLIWJQ)） | Show HN：尽量免注册（[链接](https://news.ycombinator.com/showhn.html)） | ✅ 免注册对试用体验有帮助；不等于能提高排名 |

## 附录 B：用到的作者和来源

- **哥飞**：[哥飞阅读笔记](/notes/gefei/)按主题逐段列出公众号原文，另列[未能读取的篇目](/notes/gefei/#unread)。
- **Google Search Central**：入门指南、有用内容、AI 指南、垃圾政策、hreflang；Danny Sullivan 2026-12 博文；John Mueller 2023-08 FAQ 公告。
- **Ahrefs**：Tim Soulo《Keyword Research》；Mateusz Makosiewicz《How to Optimize for AI Search》。
- **Backlinko**：Brian Dean《Skyscraper Technique》；Amanda Milligan《5 Crucial SEO Trends in 2026》。
- **Moz**：《Beginner's Guide to SEO》（创始人 Rand Fishkin 的「需求层次」）。
- **Semrush**：Alex Lindley 对谷歌 AI 指南的解读。
- **GEO 论文**：Aggarwal 等，KDD 2024。
- **保哥（张文保）**：《AI 做 SEO 的 20 个实战用法》。
- **Paul Graham**：《Do Things that Don't Scale》。
- **Hacker News**：Show HN 规则。
- **Product Hunt**：推荐标准。新版发布指南公告只保留链接，未核实正文。

## 附录 C：没能核实的内容

- Product Hunt「不要请人点赞」和发布时间的原文来自第三方转引，官方帮助中心的那一页我没打开。
- Ahrefs 转引的 Kevin Indig 研究（44.2% 的 AI 引用来自页面前 30%）没有读原研究。
- 谷歌是否把停留时间、跳出率当作排名信号，这次没找到官方表态，哥飞的说法属于他的实践经验。
- 保哥「FAQ Schema 大幅提升 AI 引用」没有给出数据。
- 哥飞文章里截图中的数据没有看（只读了文字）。
- Search Engine Land 的 GEO 指南链接返回 404，没读到。
