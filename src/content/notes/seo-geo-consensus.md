---
title: "汇总：大家都同意的做法，以及主要分歧"
description: "把各篇笔记里已经写开的做法放在一起：能对上的当成共同做法，对不上的写下各方观点和适用条件。"
date: "2026-12-10"
kind: "资料综述"
category: "Anthony Li"
tags:
  - "SEO"
  - "GEO"
---
<aside class="source-note">
<p>正文汇总各篇阅读笔记。2026-12-20 补核了 Google 的 FAQ 变更和生成式搜索指南。读不到正文的篇目不参与这里的判断。</p>
</aside>

## 几篇原文对着说的时候，重合的部分

能被抓取是第一步。哥飞要求小站把正文放在 HTML 标签里，查看源代码搜得到，而且不是只在 JSON 里。[《前端渲染》](https://mp.weixin.qq.com/s/ibWT766ftLAq2LrH4wMUWw)。Moz 的金字塔把可抓取放在最底层，找不到你，后面都没用。[入门指南](https://moz.com/beginners-guide-to-seo)。Ahrefs 测到 5 个主流 AI 系统忽略 JSON-LD 和隐藏的结构化数据，只看可见 HTML，所以价格和功能要写成页面上的字。[AI 搜索指南](https://ahrefs.com/blog/how-to-optimize-for-ai-search/)。

先确认有人搜。Ahrefs 的 10 亿页面研究里，90.63% 没有谷歌流量，原因之一是主题没人搜。[关键词研究](https://ahrefs.com/blog/keyword-research/)。哥飞把搜索量解释成共识：不止一个人用同一个说法去搜，人越多量越大。GauthMath 上一道课本乘法题搜索增长 5000%；getimg.ai 接住吉卜力风格那一波，月访问从约 160 万到约 1240 万。[《共识》](https://mp.weixin.qq.com/s/EvOmXsY-gX4_Ntxw_PK7aw)。Backlinko 把这件事延伸到 AI：先看模型在相关问题上引用了哪些站，再争取出现在那些站上。[2026 趋势](https://backlinko.com/seo-this-year)。

一个页面服务一个具体需求。哥飞用 2026 年的下拉词和 `bad time simulator` 说明：用户要玩就做能玩的页，要尺寸就做带表格和说明的尺寸页，不要只会发博客。[《用户要什么》](https://mp.weixin.qq.com/s/bbqFltIfMlUkTQLfM6LAlg)、[Canva](https://mp.weixin.qq.com/s/GTLFspyGynMQtCZ7ZuWIew)。Ahrefs 建议为「你的产品对竞品」和具体场景各做一页。Backlinko 说细分场景的页面比大词科普更值得做。

独特、带数字、带出处。谷歌的有用内容指南要求为人写，写明作者，不要为了显新而改日期。[有用内容](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)。Sullivan 用测鞋和露台视频说明什么叫非大路货。[2026-12-01 博文](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)。GEO 论文在 GEO-bench 上看到，加统计、引语和出处比堆关键词有效，可见度最多提高约 40%，Perplexity 上最多约 37%；关键词堆砌表现差。[论文](https://arxiv.org/abs/2311.09735)。保哥要求在模型初稿上补进亲手做过的事，一篇 3000 字从 6 到 8 小时变成 2 到 3 小时的改写。[保哥](https://zhangwenbao.com/ai-seo-practical-guide.html)。

外链靠值得被链接的东西，加上主动去要。Dean 的步骤是找到已有很多链接的内容，做得更长、更新、更好看、每条有出处，然后只写信给链接过原内容的人：160 封得到 17 个链接。[摩天楼](https://backlinko.com/skyscraper-technique)。哥飞的对应说法是看竞争对手的外链来源，挑自己也能做的。[《排名的真相》](https://mp.weixin.qq.com/s/_OtniXBdKlKUuz_5zr9UKw)。

不要靠大批低价值页面。哥飞把「新站」定义成域名和上线不到 6 到 12 个月、外链域名少于 100 且 DR 低于 40、前 20 名页面少于 100，这样的站先上 10 页观察，再决定是否放量。[《新站不批量》](https://mp.weixin.qq.com/s/X4lIBRE_tjjLNMhU1jfQdA)。谷歌的规模化内容滥用不看是不是 AI 写的，看主要目的是不是操纵排名、对用户有没有增加价值。[垃圾政策](https://developers.google.com/search/docs/essentials/spam-policies)。

早期自己去找用户，并让人尽量不用注册就能试。Graham 写 Stripe 当场装软件、Airbnb 上门改房源、100 个用户按周增 10% 一年大约到 1.4 万。[文章](https://paulgraham.com/ds.html)。Show HN 要求尽量免注册，并且不要请朋友点赞。[规则](https://news.ycombinator.com/showhn.html)。哥飞把免登录试用当成拉长停留、从而影响排名的前提，这个「影响排名」是他的实践说法，谷歌文档里这次没有对应的确认。

## 对不上的地方

域名或 URL 里的关键词。哥飞在 48 小时那篇里把它当成提权重的办法。[链接](https://mp.weixin.qq.com/s/m7qjSN1AoXFQdorBmhe6Nw)。谷歌入门指南写：除了出现在面包屑里，几乎没有排名作用，域名按生意来起。[入门指南](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)。

新站做不做难词。哥飞让新站主要做竞争特别低的新词和老词，高竞争词要长期更新加外链，不要幻想几个月就有排名。Soulo 写高 KD 要尽早开始，因为外链需要时间，而且高难度说明话题值得被链接。[关键词研究](https://ahrefs.com/blog/keyword-research/)。两边都不是「只做一边」：一个讲新站的预算该放哪，一个讲重要的难词不要拖。

要不要把内容切成小块。Ahrefs 要求每节开头先给结论，并引用「44.2% 的 AI 引用在页面前 30%」这一则二手研究。Semrush 转述的谷歌指南说不需要为了 AI 把文章切碎，系统能从一篇多主题的文章里抽出段落。[Semrush](https://www.semrush.com/blog/google-publishes-generative-ai-search-guide/)。谷歌那份指南原文这次没有读到。

FAQ 的结构化数据。保哥写 FAQPage 能大幅提高被 AI 引用的概率，没有给数据。Ahrefs 在当次样本中观察到 AI 忽略 JSON-LD。谷歌垃圾政策和有用内容都把可见、有用的文字当主体。[2023 年的 FAQ 限制](https://developers.google.com/search/blog/2023/08/howto-faq-changes)后来有变化。[Google 更新日志](https://developers.google.com/search/updates)写明自 2026 年 5 月 7 日起不再展示 FAQ 富结果。搜索结果的样式和 AI 引用概率是两个问题。

关键词堆砌。谷歌写成垃圾政策，并举例一段把「无限应用商店额度」重复多遍的文字。GEO 论文里 Keyword Stuffing 不如加统计和引语。哥飞仍在 2025 年排名因素解读里说要控制密度，并用 CSS `content` 把重复的按钮文案移出 HTML，避免 40 个 Play 冲掉核心词。[按钮文案](https://mp.weixin.qq.com/s/pvS_jDPL77wsps4zrnYeYg)。

用户行为是不是排名信号。哥飞用多个站的停留、跳出和人均页数解释排名升降，并引用第三方的排名因素占比。这次读到的谷歌入门指南、有用内容、垃圾政策和 Sullivan 的博文，没有把跳出率或停留时间列为排名因素，也没有否认。

文章要不要更长。Dean 的方法包括把 50 条做成 150 或 200 条，同时要求更新、有设计和有出处。谷歌写没有理想字数。哥飞在 Canva 那篇强调的是表格加文字说明，在 Pixverse 那篇建议首页介绍大约 1200 词并围绕有搜索量的业务词，不是字数本身。

子域名还是子目录。哥飞用 fandom 的例子说明互不从属的主题用子域名，哈利波特子站月访问约 660 万；有上下级的词用目录。谷歌入门指南写按业务怎么好管理来选。

llms.txt。Semrush 转述谷歌：爬虫可能看到，但没有特殊待遇；其他爬虫也许会用。可对照 [Google 生成式搜索指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)。
