---
title: "Ahrefs：Tim Soulo、Mateusz Makosiewicz"
description: "Tim Soulo 讲怎么选词：看流量潜力，别只挑低难度。Makosiewicz 讲 AI 搜索只读看得见的 HTML。"
date: "2026-12-10"
category: "Ahrefs"
tags:
  - "SEO"
  - "GEO"
  - "关键词"
---
<aside class="source-note">
<p>提炼自 Tim Soulo 的 <a href="https://ahrefs.com/blog/keyword-research/">Keyword Research</a>（页面写 2026-03-24 更新）和 Mateusz Makosiewicz 的 <a href="https://ahrefs.com/blog/how-to-optimize-for-ai-search/">How to Optimize for AI Search</a>。入门指南目录页 <a href="https://ahrefs.com/seo">ahrefs.com/seo</a> 这次只抓到很短的一段，不当成正文来源。</p>
</aside>

## 关键词研究：先确认有人搜

Soulo 写，很多站长的错误是写了没人搜的主题。Ahrefs 研究了超过 10 亿个页面，90.63% 没有任何谷歌流量，这是原因之一。

起步用种子词：人们为了找到你卖的东西会输入什么。卖咖啡和咖啡器具，种子词就是这类说法。免费工具对每个种子词返回约 20 个相关词和 20 个问题。也可以把种子词交给 ChatGPT，让它每个主题再给 10 个短词。认真做的时候用 Keywords Explorer，让它再扩一批种子词。Ahrefs Free 能看你已经排上的全部词、难度和月搜索量，Search Console 只给前 1000 个。还可以搜一个种子词，看第一页是谁，再看他们还排了哪些词。

词分几类。匹配词包含种子词里的字：Terms match 不要求顺序，Phrase match 要求顺序不变。相关词不一定包含种子词：Also rank for 是排在种子词前面的页面还排了哪些查询；Also talk about 是这些页面上经常出现的说法。

搜索量是月均。美国「donald trump」月搜索量 310 万。它是年平均：12 月有 12 万次、其余 11 个月是 0，报出来的月搜索量是 1 万。所以平均数会骗人。NotebookLM 十二个月平均 7.3 万，其中很多月是 0，有几个月超过 40 万，平均数低估了接下来几个月。black friday 平均显示 28.2 万，大多数月大约 5 万，2024 年 11 月是 250 万。要用趋势和增长看词是不是正在变热。

不要只看这一个词的搜索量。他们早年的研究发现，排第一的页面平均还会为大约一千个相近词排名。Traffic Potential 就是这个第一名通过所有相关词一共拿到的流量，和搜索量并排显示，都是分国家的。要看全球，得在 Site Explorer 里选所有国家。

Keyword Difficulty 在他们问过很多 SEO 之后，决定用前 10 名页面的外链网站数来估，因为大家至少都同意外链对排名很重要。高 KD 要尽早做，不要晚做：这类词需要很多外链，外链要时间和资源，所以页面要马上做、马上开始推广。高 KD 也说明这个话题值得别人链接。

业务潜力他们打 0 到 3 分。优先做 2 分和 3 分的主题，这些更可能把潜在客户带到站上。Ahrefs 自己的博客文章里，77% 在业务潜力上是高分。关键词研究的目的不是找最好排的词，是找对生意有用的词，短期、中期、长期都要有。

## AI 搜索：先让爬虫进来，再把事实写成看得见的字

Makosiewicz 的指南分五步。

能被 AI 爬虫访问。查 robots、状态码、服务器和防火墙。Cloudflare 允许站长控制 AI 爬虫，防火墙和机器人设置会挡住它们。他甚至给了一条可以交给 AI 代理的审计提示，用来对一下 Ahrefs 和 Cloudflare。

内容要配得上 AI 会被问到的问题，并且值得被抽出来。针对具体问题做专门页，例如自己的产品和竞品的对比、某个具体用法。结论放在开头，叫做 BLUF：每一节的前一两句先给结论或建议，再给依据。用清楚的小标题，把埋在段落里的要点改成能单独成立的句子。他引用 Kevin Indig 的研究：44.2% 的 AI 引用来自页面前 30% 的内容。这是二手引用，原研究不在这批材料里。

事实要容易被抽走。Ahrefs 测了 5 个主流 AI 系统，它们忽略 JSON-LD、隐藏的 Microdata 和隐藏的 RDFa，只看可见 HTML。价格、功能如果只在结构化数据或图片里，就要再写成页面上的文字。

保持新鲜和一致。他们对「best X」列表的研究里，被 ChatGPT 引用的文章有 57.1% 在发布后更新过，79.1% 的最后更新落在研究当年（2025）。另一项研究说，AI 助手引用的网址平均比谷歌自然结果新 25.7%。各页说法互相矛盾时，AI 可能选错或干脆不提，所以要有一份事实源，拿被引用的页面去对。

最后是监测：看哪些网址被引用、哪些提示触发了引用、频率怎么变。
