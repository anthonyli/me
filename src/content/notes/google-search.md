---
title: "读 Google 搜索文档：页面抓取、内容质量和 AI 搜索"
description: "谷歌入门指南、有用内容、垃圾政策和 Danny Sullivan 2026 年 12 月的博文：先让人用得上，再谈排名。"
date: "2026-12-10"
kind: "阅读笔记"
category: "Google"
tags:
  - "SEO"
  - "GEO"
---
<aside class="source-note">
<p>提炼自这次读到的谷歌页面：<a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">SEO 入门指南</a>、<a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content">有用内容</a>、<a href="https://developers.google.com/search/docs/essentials/spam-policies">垃圾政策</a>、<a href="https://developers.google.com/search/blog/2023/02/google-search-and-ai-content">关于 AI 内容的说明</a>、<a href="https://developers.google.com/search/blog/2026/12/the-ai-search-conversation">Danny Sullivan，2026-12-01</a>。2026-12-20 补核了<a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">生成式搜索指南</a>。Google 没有要求为此增加专门的结构化标记。另见 <a href="/notes/semrush">Semrush 的解读</a>。</p>
</aside>

## 入门指南：先被找到，再谈技巧

[SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) 把工作分成几段。

让谷歌找到内容。用 Search Console 的网址检查工具看谷歌看到的页和用户看到的是不是一回事。公开页面如果不希望出现在搜索结果里，可以加 [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)，同时允许抓取，让爬虫读到这条指令。仅用 robots.txt 禁止抓取，网址仍可能出现在结果里。站点地图把你在乎的网址列出来，有的 CMS 会自己生成。

把站整理清楚。URL 里的词会显示在面包屑里，所以写对人有用的词，不要只放随机编号。站上有几千个网址时，把相近主题放进同一个目录，谷歌更容易判断这些网址多久该再爬一次。同一内容挂在多个网址上就是重复内容，引擎会选一个规范网址给用户。不自己指定的话谷歌会猜。重复本身不会招来人工处罚，只是浪费抓取；抄别人的内容是另一回事。能 301 就跳到你想要的那个网址，不能跳就用 canonical。

内容要让人愿意看。按读者会怎么搜来写，老手和新手用的词不一样。把长文拆成段和小节，用标题帮人导航。广告不要吵到正文。需要时再链接，链接文字写清点过去是什么。

标题和摘要决定你在结果里长什么样。图片放在相关文字旁边，alt 写这张图是什么。以视频为主的页，把视频嵌在单独页面上，旁边放相关文字，视频自己的标题和描述也要写清楚。

推广网站的办法包括社交、参与社区、线上线下广告，以及口碑。口碑最持久：认识你的人告诉朋友。它通常要先在社区里花时间。名片、信纸、海报上写网址，征得同意后再发通讯。推广做过了会伤到自己：人会烦，引擎也可能把某些做法看成操纵排名。

指南单列了不必盯的事。谷歌搜索不用 meta keywords。把同一个词和它的变体重复到不自然，又累又违反垃圾政策。域名或 URL 路径里的关键词，除了出现在面包屑里，对排名几乎没有作用；域名按生意来起，让人找得到你。顶级域只在你针对某个国家时才有影响，而且通常是弱信号，例如向瑞士卖荷兰奶酪才值得用 `.ch`，否则 `.com`、`.org`、`.asia` 谷歌并不在意。没有魔法字数，最短大概也就是至少一个词；自然换着说法写，只是因为用了更多不同的词，才更可能被匹配到。子域名还是子目录，哪种好管、哪种符合业务就用哪种。PageRank 用链接，也是基础算法之一，但排名信号很多，它只是其中一个。标题层级按语义排对读屏软件很好，对谷歌搜索来说顺序乱了也没关系，网页本来就大量不是合法 HTML。也没有理想的标题个数，多到你自己觉得太多，那大概就是太多。E-E-A-T 不是排名因素。

## 有用、可靠、为人写的内容

[Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)（页面写着上次更新 2026-10-05 UTC）说系统优先的是对人有帮助的内容，不是只为排名设计的内容。自查看原创、完整、有没有价值，也看外部反馈。用 Who、How、Why：谁写的，怎么写的（包括有没有用自动化或 AI），以及最重要的，为什么写。为人写，不要为了操纵排名去批量生产。页面上该写明作者。内容没实质更新却改日期，让它看起来很新，是指南点名要避免的做法。SEO 可以做，但不要把「为搜索引擎写」当成内容的目的。

## 垃圾政策里和做页面直接相关的两条

[Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) 里，关键词堆砌是为了操纵排名，把词或数字填进页面，常常是一串电话、一串城市，或者同一句话换着说仍不自然。它举的例子是一段把「无限应用商店额度」重复很多遍的文字。

规模化内容滥用是生成很多页面，主要目的是操纵排名而不是帮助用户。典型是大量没有原创、对用户几乎没有价值的内容，和用什么工具生成无关。例子包括：用生成式 AI 或类似工具做出很多页却不增加价值；抓信息流、搜索结果或其他内容再批量生成，即使用同义词、翻译或别的改写掩盖，只要对用户没增加价值也算；把不同网页拼在一起却不增加价值；开很多站来掩盖这种规模；做出很多读起来不通、只是塞了搜索词的页。

链接垃圾是主要为了操纵排名而制造链入或链出，包括用钱、商品或服务换链接。

## AI 生成的内容

[Google Search and AI content](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content) 的立场是看质量，不看是人写还是模型写。用 AI 操纵排名违反垃圾政策。恰当使用自动化不违规，体育比分、天气预报早就用自动化。垃圾用什么生产，反垃圾系统（包括 SpamBrain）都继续打。读者按理会期待署名的地方，应该放准确的作者；把 AI 写成作者，通常不是遵循「说明是谁写的」这条建议的好办法。

## Danny Sullivan：进入 AI 搜索的对话

[How to be heard within the AI search conversation](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation)（2026-12-01，署名 Search Ecosystem）说 AI 回答和过去的十条蓝链不一样，但你的内容可能已经在这些对话里。Search Console 的 Insights 报告加上了生成式 AI 的展示和展示份额，用来看哪些查询组还有缺口。填缺口的办法是写独特的、不是谁都能写的大路货：与其写「买跑鞋的十条建议」，不如写你自己在水泥地、土路和黏土地上测鞋的结果；餐馆可以发一段露台用餐的视频。生成式 AI 效果报告现在还有点击和平均点击率，能看出哪些页从 AI 概览和 AI 模式带来了访问。

多模态：全球 AI 模式的搜索里，每 5 次有 1 次用了语音、图片或文档。页面上配高质量图片和视频，才接得住 Lens、Android 的圈选搜索这类输入。例如拍一张坏掉的自行车零件，问这是什么、怎么修；你的页面如果有零件照片和修理说明，或一段讲解视频，就比只有文字的页更对得上。

平台：社交和视频上的第一手发言会被带进 AI 回答。2025 年 7 月起可以在 Search Console 连接平台账号，目前支持 TikTok、Instagram、X 和 YouTube，并能看到这些内容在生成式 AI 功能里的表现。正在推出的跨资源报告把搜索、Discover 和新闻放在一起，并单独拆出生成式 AI。

论坛、评论和评测里的讨论，相关且有帮助时也会进入 AI 回答。可以参加和自己产品有关的讨论。限制是必须真实：雇人不披露身份去说好话，既不真实，也没有看起来那么有用。生成式功能用的是同一套质量和反垃圾系统。还要遵守每个场地自己的规则。

Favorites 把 Preferred Sources 和 Discover 里的关注合成一个信号。Preferred Sources 当年用量增长超过 7 倍，人们点进这些站的可能性是两倍。站点上放一个 Favorite 按钮，是在告诉系统：标了你的人想在结果里多看到你。
