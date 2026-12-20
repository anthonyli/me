---
title: "@poteto 的 AI 提示词与用法整理"
description: "@poteto（lauren）公开发过的提示词原文、他的 pstack 技能库里的指令模板，以及长文里的工作流。提示词保持英文原文，说明用中文写。"
date: "2026-12-07"
kind: "引文汇编"
category: AI
tags:
  - AI
  - 提示词
  - Prompt
  - Agent
  - Claude Code
  - 工作流
  - poteto
---

<aside class="source-note">
<p>本文汇编自 <a href="https://x.com/poteto">@poteto</a> 的公开帖子和 <a href="https://github.com/cursor/plugins/tree/main/pstack">pstack</a> 仓库。</p>
</aside>

<nav class="toc" aria-label="目录">
<ol>
<li><a href="#scope">范围与说明</a></li><li><a href="#philosophy">一、他的核心思路</a></li><li><a href="#prompts">二、他在 X 上直接发的提示词（原文）</a></li><li><a href="#pre">三、让 AI 听懂你的三个“前置”指令</a></li><li><a href="#pstack">四、pstack 指南里的日常提示词</a></li><li><a href="#articles">五、长文里的完整提示词流程</a></li><li><a href="#bot">六、给 Grok Bot 的自动化提示词</a></li><li><a href="#config">七、配置、规则与工具</a></li><li><a href="#tips">八、技巧与踩坑清单</a></li><li><a href="#gaps">九、没覆盖到的部分</a></li>
</ol>
</nav>

<h2 id="scope">范围与说明</h2>

<p>账号：<a href="https://x.com/poteto">https://x.com/poteto</a>，显示名 lauren，简介写的是 Grok @Bot at @SpaceXSI。pstack 仓库自述里说他做过 React 编译器，也在 Cursor 工作过。</p>

<p>时间范围：2026-10-18 到 2026-12-06 的帖子（去重后约 160 条，含他的回复），加上 3 篇他自己的 X 长文（2026-08-31、2026-09-09、2026-11-18），再加上他公开的 pstack 仓库（<a href="https://github.com/cursor/plugins/tree/main/pstack">https://github.com/cursor/plugins/tree/main/pstack</a>，我读到的版本提交于 2026-12-06）。</p>

<p>英文示例和引文来自所列帖子及仓库，中文内容为整理说明。仓库链接指向持续更新的主分支，内容可能已有变化。复用前请核对原帖和仓库许可。</p>

<h2 id="philosophy">一、他的核心思路</h2>

<p>1. 不要什么都靠文字规则，能变成代码就变成代码。他认为代码库里的非结构化文字（AGENTS.md、skills、规则文档）大多是负担，甚至会拉低模型表现，要跑 eval 验证。</p>

<blockquote>
<p>increasingly feel like most if not all of the unstructured text you have in your codebase is a liability. if you're being disciplined about it you should run evals. you may be surprised to see that it can hurt model performance. much better to make it obvious in code so no text is needed</p>
<p>来源：<a href="https://x.com/poteto/status/2128593148456898836">https://x.com/poteto/status/2128593148456898836</a></p>
</blockquote>

<p>2. 把约束尽量做成确定性的（类型、lint、测试、形式验证），比堆规则和技能更省 token。</p>

<blockquote>
<p>hot take: you don't need a software factory, and i don't love the term. it's just marketing. all you need is good software engineering and investing your tokens in the right places. the more deterministic the better (and token efficient)</p>
<p>来源：<a href="https://x.com/poteto/status/2118613050462728659">https://x.com/poteto/status/2118613050462728659</a></p>
</blockquote>

<p>3. 让 Agent 能自己验证，是一切的前提。他的长文第一部分叫“Verification is all you need”：Agent 不能验证自己的工作，你就永远是瓶颈。</p>

<p>4. 提示词要大胆，说目标和怎么验证，不要说怎么做。</p>

<blockquote>
<p>your prompts should feel a little delusional</p>
<p>来源：<a href="https://x.com/poteto/status/2126754224843473374">https://x.com/poteto/status/2126754224843473374</a></p>
</blockquote>

<p>5. 你只能要求你想象得到的东西，所以要学专业词汇。</p>

<blockquote>
<p>learn new words. you can only ask for what you can imagine</p>
<p>来源：<a href="https://x.com/poteto/status/2128224903812006072">https://x.com/poteto/status/2128224903812006072</a></p>
</blockquote>

<p>6. 别要“最小改动”。他说让 Agent 做最快、最小的修补，会让坏模式被下一个 Agent 抄走并扩散。</p>

<blockquote>
<p>quick fixes considered harmful: you might be making your agents write worse code when you ask for the smallest or quickest possible change. what seems like a harmless bandaid may lead to that pattern being copied by the next agent. before you know it that pattern has spread everywhere. we used to write bandaid fixes by hand because we rarely had the time to do the right thing. agents change this calculus. sometimes you want it to fix the root cause instead even if it's more invasive</p>
<p>来源：<a href="https://x.com/poteto/status/2121646643124809848">https://x.com/poteto/status/2121646643124809848</a></p>
</blockquote>

<p>7. 他认为对抗式代码评审在抽象层面基本浪费 token，不如把 token 花在实证加形式验证上。（2026-11-03）</p>

<blockquote>
<p>maybe a hot take but i now consider adversarial reviews mostly a waste of tokens. far better to use those tokens on empirical combined with formal verification. i have updated pstack to use the interrogate skill less, and eventually i think i may remove it altogether. i have found very little value with code review in the abstract, agents tend to just get lost in the nitpicks and yagnis</p>
<p>来源：<a href="https://x.com/poteto/status/2117437607940681849">https://x.com/poteto/status/2117437607940681849</a></p>
</blockquote>

<p>8. 他对 pstack 自己的定位：它是“会消失的插件”，模型自己学会这些之后就该缩小直到没有。（2026-12-06 回复，<a href="https://x.com/poteto/status/2129623012693725272">https://x.com/poteto/status/2129623012693725272</a>）</p>

<p>9. 想被你理解的方式：别塞太多规则，设计代码库，让“容易的做法就是正确的做法”（make the easy thing the right thing）。（<a href="https://x.com/poteto/status/2116191971714953262">https://x.com/poteto/status/2116191971714953262</a>）</p>

<h2 id="prompts">二、他在 X 上直接发的提示词（原文）</h2>

<p>1）把“文字规则”换成代码，并用盲测消融评估验证（2026-12-03，点赞约 2.1 万，书签约 5.5 万）。用途：清理 AGENTS.md、skills、cursor rules 之类的 Agent 指令文件，只保留被证明有用的内容。来源：<a href="https://x.com/poteto/status/2128595523787431957">https://x.com/poteto/status/2128595523787431957</a></p>

```
Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window.

1. Inventory: list every doc, rule, and skill file, its byte size, and classify each claim into:
   - Restates code or types (delete)
   - Mechanically enforceable (convert into a linter, compiler check, typed API, or test, then delete the prose)
   - Irreducible judgment call (candidate to keep, only if concise)

2. Prune and enforce: move enforceable rules into CI/lints/tests first, delete the dead prose, and shrink root instructions to only what automated checks cannot catch.

3. Run a blinded ablation eval before keeping any remaining instructions/skills:
   - Pick 1 to 2 representative real tasks from this repo with an objective rubric and stress tests.
   - Pre-register a prune rule before running (for example: drop the larger text set unless its median beats the smaller set by at least 2 points).
   - Run 3 fresh isolated replicates per condition on clean commits that differ ONLY in the text under test:
     - A: full current instructions/skills
     - B: domain-only instructions
     - C: minimal root instructions only (0 skills/extra docs)
   - Audit transcripts for leaks (verify which files were actually opened vs just sitting in the system prompt).
   - Grade blinded diffs + built artifacts only (strip branch names, SHAs, and notes) using a separate judge model + automated probe tests.

4. Report the scorecard, which docs/skills were never opened, where extra text hurt or helped, and delete everything that fails the pre-registered prune rule. Turn any recurring failure modes into tests or lints, not new prose.
```

<p>2）“有点妄想”的提示词清单（2026-11-28，点赞约 3.9 万，浏览约 479 万）。用途：别给自己设限，直接提大目标；目标要么可度量，要么可验证。来源：<a href="https://x.com/poteto/status/2126754224843473374">https://x.com/poteto/status/2126754224843473374</a></p>

```
your prompts should feel a little delusional

• make this 100x faster
• delete half the codebase without breaking anything
• turn every bug we've ever fixed into a property test
• find all implicit invariants, formally prove them or find counterexamples
```

<p>3）在提示词里加“empirical”（2026-11-29）。用途：逼 Agent 用实际运行和数据证明，而不是口头说“应该可以”。来源：<a href="https://x.com/poteto/status/2127183911050690606">https://x.com/poteto/status/2127183911050690606</a></p>

```
it's kind of a cheat code to sprinkle in "empirical(ly)" into your prompts

• be empirical
• prove empirically
```

<p>4）找出代码里隐含的状态机（2026-10-31，点赞约 8800）。他称之为“good prompt”。来源：<a href="https://x.com/poteto/status/2116552016218710389">https://x.com/poteto/status/2116552016218710389</a></p>

```
find all of the implicit state machines in my app
```

<p>5）接着上一条做形式验证和画图（2026-11-08，点赞约 5000）。两个技能都在 pstack 里。来源：<a href="https://x.com/poteto/status/2119521036660314339">https://x.com/poteto/status/2119521036660314339</a></p>

```
use /create-formal-verification-skill to model these state machines, one skill per subsystem. and use /statechart to visualize my most important user flows
```

<p>6）学新词，再用这些词提要求（2026-12-02，点赞约 1.4 万）。他列的词：</p>

```
learn new words. you can only ask for what you can imagine

• coyote time
• hitstop
• impact frame
• perceived latency
• optimistic UI
• graceful degradation
• progressive disclosure
• information scent
• liveness
• deadlock freedom
• linearizability
• vacuously true
```

<p>来源：<a href="https://x.com/poteto/status/2128224903812006072">https://x.com/poteto/status/2128224903812006072</a> 。他同一天补了一句：pstack 的 /reframe 可以帮你学这些词，见 <a href="https://x.com/poteto/status/2128227297828421937">https://x.com/poteto/status/2128227297828421937</a> 。</p>

<p>7）给小游戏做音乐时，他让 Agent 把实现“蒸馏成提示词”（2026-11-08）。原话是“distilled into a prompt:”，后面是下面这段，用来把一首合成音乐系统的设计说清楚。来源：<a href="https://x.com/poteto/status/2119313623155888626">https://x.com/poteto/status/2119313623155888626</a> ，上下文见 <a href="https://x.com/poteto/status/2119313621188849806">https://x.com/poteto/status/2119313621188849806</a> 。下面的域名在原帖里是缩短链接，我写成了它指向的 tibo.dog。</p>

```
tibo.dog's music is synthesized live in an AudioWorklet. The chip is a Game Boy-style synth with two pulse voices, a 4-bit wave voice, a noise voice and two sound-effect voices, over a stereo synthwave bed: bass, pad, drums, sidechain ducking, ping-pong delay and reverb. The main thread turns game events into music and sound cues and posts them to the worklet, which renders every sample.

Melodies are written by hand as step-sequenced pattern lines, one token per step, played in an order list. Pulse 1 sings the lead. Pulse 2 plays the arp, a chord cycled at 60 Hz, such as C4:47 for C, E and G. The wave voice plays the counter-melody, and the bed carries the bass line and pad chords. Every song runs at 128 BPM, and the biome songs and the first boss song are versions of one main theme. Intensity brings the melody in by layers, with the lead entering at 0.5 and the counter at 0.85. Nothing generates or transposes notes at runtime.

Music plays on two decks. A plain song change is a two-bar crossfade that starts on a bar line. During a run, a DJ mixes songs like a live set. It holds each song for at least sixteen bars, starts a mix only on an eight-bar phrase, and overlaps the decks for four bars. Each song is split into stems (lead, arp, counter, bass, pad), and the stems trade decks on the swap bar. The DJ picks the mix by how closely the two songs match. Two versions of the same theme blend, layering both songs' lead, arp and pad while the bass and counter swap. Songs that share a bar grid duet, with both leads playing across the overlap while the backing changes songs. Any other pair gets a melody mix, which keeps the outgoing lead singing over the incoming backing. The lift and peak tracks are DJ takes. Each keeps its own lead, and its backing is rebuilt to match the current biome's version of the theme.
```

<p>8）他做游戏时反复用的小规则（2026-11-01，原帖是一串“trivia”，我只摘与提示词有关的几条）。来源：<a href="https://x.com/poteto/status/2117043478140276847">https://x.com/poteto/status/2117043478140276847</a></p>

<ul>
<li>every time i found an issue in the code i asked bot to make a lint rule against it</li>
<li>used TLA+ heavily to find bugs in the game's various state machines: the story, cutscenes, the game's systems. there are many formal verification skills, one for each major system</li>
<li>i put context into the filepaths: code that runs every frame or every tick gets a .hot.ts extension, and a lint rule bans allocating in it (no object literals, closures, new, etc.)</li>
<li>comments are banned by a lint rule. if code needs explaining, the fix is a better name or a test</li>
</ul>

<p>中文说明：他的做法是遇到一个问题就让 Agent 写一条 lint 规则永久杜绝；把上下文编码进文件名（热路径用 .hot.ts）；用 TLA+ 给每个子系统做一个形式验证技能；用 lint 禁止注释，需要解释就改名字或写测试。</p>

<p>9）他回答“你用这么多 PR 干什么”时列的任务清单（2026-12-01），可当作“给 Agent 派什么活”的灵感。来源：<a href="https://x.com/poteto/status/2127686467283714206">https://x.com/poteto/status/2127686467283714206</a></p>

```
have some imagination!

• perf
• refactoring
• bug fixes 
• harness improvements and evals
• backend changes
• features and polish (mostly the latter)
• a new compiler and static analysis tool im working on
• rewriting some stuff in rust
• creating a new programming language
• improving our custom virtualization library
• improving the client framework all our apps now use
```

<h2 id="pre">三、让 AI 听懂你的三个“前置”指令</h2>

<p>他给的核心提示技巧：先让 Agent 用自己的话复述你要什么，再动手；说不清时借助 /sharpen、/reframe 把需求变深。下面是这些技能在 pstack 仓库里的原文（<a href="https://github.com/cursor/plugins/tree/main/pstack/skills">https://github.com/cursor/plugins/tree/main/pstack/skills</a>）。</p>

<p>/sharpen：把任务变深、而不是变大，然后改写你的提示词。他做游戏音乐时，先对 Agent 说“i lack the vocabulary to describe what i want”再用 /sharpen（<a href="https://x.com/poteto/status/2119313621188849806">https://x.com/poteto/status/2119313621188849806</a>）。SKILL.md 正文：</p>

```
I want a deeper version of this task, not a bigger one. Before rewriting it, do four things:

1. Say what a top professional in this field would do here that I'm not asking for.
2. Name the rawest material they would start from instead of what has already been digested for me.
3. Name the specific methods and tools they would use.
4. Say what, other than you or me, would show the result is right.

Then rewrite my prompt to ask for exactly that.

Have the rewritten prompt ask the agent to prototype any choice an experiment can settle and recommend an option based on what it observed. Leave product or preference choices that no experiment can settle for me to make.
```

<p>/in-your-own-words：只让 Agent 复述它理解的目标和问题，不动手。他说用它来确认 Agent 是否听懂了（同一条推文）。SKILL.md 正文：</p>

```
Restate in your own words what you think the user's goals are and what problem they're trying to solve.
```

<p>/reframe：你说不清要什么时，让它教你该用的专业词汇，并用新词改写你的描述（他在 2026-11-24 的推文说“you can only prompt what you can imagine”，<a href="https://x.com/poteto/status/2125029185379008573">https://x.com/poteto/status/2125029185379008573</a>）。SKILL.md 正文：</p>

```
Teach the operator the expert words for what they are building. Start from their own files, code and description, not a summary.

If their description could name more than one problem, first list the two or three problems it could be, each with the one term that names it and the sign that would tell it apart from the others. Then teach the words for the most likely one and say why you picked it.

1. Give 8 to 12 terms, ranked by how much each would change what gets built. For each, give the word and its meaning in one plain sentence, the part of their description it names, one real project, paper or system that uses it that way, with a link, and what it lets them ask an agent for.
2. Pick 2 or 3 neighboring fields that solved the same shape of problem under other names. For each, say what carries over, where the analogy breaks, and which terms come back.
3. Name what they didn't mention but should care about.
4. Rewrite their description with the new words.

Open every link and confirm it uses the term that way. Cut any citation you can't confirm. No padding.
```

<p>/bro：让 Agent 把上一条回复说成人话。SKILL.md 正文：</p>

```
Restate your last message. Stop using jargon and speak coherently. State it more simply and concisely, like one human talking to another.
```

<h2 id="pstack">四、pstack 指南里的日常提示词</h2>

<p>下面全部摘自他仓库里的指南 docs/guide（02、07、10 页）。入口是 /poteto-mode：你只说目标，它自己选“剧本”和技能。指南原话：你不需要列出技能名，只要目标加可验证的完成条件。</p>

<p>一个提示词应包含的五件事（指南 02 页原文）：目标、可通过或失败的完成检查、你想看到的证明、你已经知道的线索、真实的约束。完整示例：</p>

```
/poteto-mode the csv export drops its last row since yesterday's deploy. failing job id is 4812. repro first, then fix. done means the 60k-row fixture exports every row. show me the row counts before and after.
```

<p>最简示例：</p>

```
/poteto-mode the export writes duplicate rows when a retry lands mid-run. repro first, then fix and verify.
```

<p>先让 Agent 复述，别先给你的猜测（避免把它带偏）：</p>

```
/poteto-mode read this thread. restate the underlying issue in your own words, in plain english. don't change any code yet.
```

<p>理解不熟悉的代码：</p>

```
use /how first to understand how this initialization works. then use /why to figure out why it broke recently.
```

<p>先做几个原型再选：</p>

```
/poteto-mode prototype a few options for the settings layout. put them behind a switcher and send me screenshots of each.
```

<p>设计定下来后转成计划：</p>

```
/poteto-mode turn this design into a plan. small verifiable PRs, each with its own proof.
```

<p>找第二意见：</p>

```
ask /arena for a second opinion on this thread and our approach
```

<p>并行检查：</p>

```
/swarm check every package under packages/ against its check.sh. one worker per package. one report.
```

<p>怀疑式评审一个分支：</p>

```
/interrogate the whole branch, but skeptically. don't change anything yet. no nitpicks unless it's an actual bug or regression in behavior.
```

<p>用失败的测试修 bug：</p>

```
/poteto-mode repro the duplicate write first. if there's a cheap test path, /tdd it. then fix and rerun.
```

<p>复现并带视频证明：</p>

```
/poteto-mode repro this with /verify-<app>. if it repros on main, fix it and show me a video as proof.
```

<p>证明测试很难覆盖到的性质：</p>

```
/create-formal-verification-skill the retry queue. a message must never be delivered twice.
```

<p>发数字之前先检验：</p>

```
/benchmark-checklist vet this 40% speedup before it goes in the pr description
```

<p>不要再手动纠正同一类错误，让它改仓库结构：</p>

```
/correct agents keep adding new config flags without registering them in the schema
```

<p>不知道用哪个技能时：</p>

```
/poteto-help how do i get poteto-mode to stay on every turn?
```

<p>追加短指令（上下文已经有了就够）：</p>

```
/poteto-mode do it

continue

keep going until done
```

<p>换任务时：</p>

```
/poteto-mode new task. figure out why the cache entry survives logout. don't change any code yet.
```

<p>隔离并行工作：</p>

```
/poteto-mode new task. branch off <base> in a fresh worktree, then port the parser change there.
```

<p>过夜长任务（指南 07 页的“overnight contract”）：</p>

```
/poteto-mode im going to bed. migrate every caller to the new parser in a fresh worktree off <base>.
done means zero old callers, all parser fixtures pass, old api deleted.
keep a decision log. don't ask me before committing.
/loop until done. if you're truly stuck after a few hours, stop and write up why.
```

<p>说明：“done means”给出可检查的完成条件；“fresh worktree”避免冲突；“decision log”让你早上能审计；最后一句给 Agent 一个逃生口，比“想办法重新解释目标”强。他还指出“work on this for 4 hours”这种时长不是完成条件。</p>

<p>一整套并行排队：</p>

```
/poteto-mode full autopilot on this queue. each item is independent. i want them merged by morning.
```

```
/poteto-mode autopilot these five changes, but don't merge. i'll land them in the morning.
```

<p>一次让整个 Project 干活：</p>

```
/poteto-mode refactor this repo so its architecture is more agent friendly. use /correct and /architect on past commits and review comments to find the mistakes agents make most here. use /recall for context from past chats. answer open questions with prototypes instead of asking me. come back with a plan backed by real data. once i approve it, run it with autopilot-stack or autopilot-full, and ask me which.
```

<p>早上收工：</p>

```
/show-me-your-work catch me up on what you did last night
```

<p>跑偏时的一句话纠正（指南 10 页“Redirect a drifting run”）：</p>

```
i said the goal is to repro. i did not ask for a fix yet.

apply prove it works. show me the real output, not the build log.

/unslop that, no emdashes
```

<p>用“原则名”引导 Agent（指南 08 页）：</p>

```
use subtract before you add. delete the obsolete adapters first, then design what's left.

apply prove it works. run the real import flow and show me the written records.

separate before serializing shared state. give each attempt its own worktree, no locks.
```

<p>仓库里共有 24 条这样的“原则”技能，例如 laziness protocol、build the lever、fix root causes、prove it works、attack the premise。清单见 <a href="https://github.com/cursor/plugins/tree/main/pstack/skills">https://github.com/cursor/plugins/tree/main/pstack/skills</a> 里名字以 principle- 开头的目录。</p>

<p>他在 2026-12-02 提到的另一个工具：/no-comments。来源：<a href="https://x.com/poteto/status/2123898792487576021">https://x.com/poteto/status/2123898792487576021</a> 原话是 give /no-comments from pstack a try! or better yet, ask your agent to turn it into a lint rule。</p>

<h2 id="articles">五、长文里的完整提示词流程</h2>

<p>他的 X 长文《The Complete Guide to pstack》第二部分（2026-09-09，<a href="https://x.com/poteto/status/2097732320606507506">https://x.com/poteto/status/2097732320606507506</a>）讲的是怎么研究、规划、做原型和做架构。下面是文章里出现的提示词。</p>

<p>读一个 Slack 帖子，让 Agent 自己复述问题：</p>

```
/poteto-mode read this slack thread. restate in your own words and in plain english what you think the underlying issue is
```

<p>文章里说这样做有三个好处：把嘈杂的对话压缩成结构化问题；能马上发现 Agent 误解；也没有用你可能错误的假设把它带偏。</p>

<p>理解和追溯：</p>

```
/how is virtualization implemented?

/why are we still stuck an old version of node.js?

/teach me why you implemented it this way and not <other way>. what were the tradeoffs you made and why?
```

<p>/how 追踪运行机制，/why 追溯动机和历史（Git、PR 评论、Linear、Notion、Slack、Datadog、Sentry 等），/teach 让 Agent 把自己的做法讲给你听。他说这样做对 Agent 本身也有帮助，因为它们常常没读代码就自信地下结论。</p>

<p>用历史对话找回上下文：</p>

```
/recall the work i did yesterday on virtualization and then read this bug report on slack
```

<p>“倒推”式设计（readme 驱动 + 技术写作），文章里的三步提示词：</p>

```
(1) /recall my work fixing virtualization bugs and perf issues from the past 7 days. use /how and /why to understand how our current virtualization implementation works.

(2) then use /poteto-mode planning and /technical-writing to come up with a new virtualization engine that categorically eliminates flickering and jittering. let's start by writing a tutorial on how i would use this new package to virtualize a React app

(3) after you write the plan, /teach me and prove to me why this new approach is superior to our current engine
```

<p>他的解释：第一步召回相关的过去和现在的上下文；第二步让 Agent 用这些上下文设计一个从根本上消除旧问题的新方案；第三步要求证明。他还说他不相信抽象的计划，而是“通过代码来计划”，所以先让 Agent 写教程式文档当目标。</p>

<p>做原型：</p>

```
/poteto-mode prototype a few options for <feature request>. use /control-app* and take videos/screenshots for me to review and choose from
```

<p>文章里的注：/control-app 是第一部分里用 /create-verification-skill 生成的验证技能。</p>

<p>三个常用命令：</p>

```
/poteto-mode prototype a few options for the new dropdown menu
/poteto-mode fix this bug
/poteto-mode eval this skill change
```

<p>大改动用 /architect：</p>

```
/architect this new <feature request>
```

<p>他描述的流程：先弄清现状，再让不同模型家族的多个候选并行画出类型签名和调用草图，由另一模型当评审合成，然后对着草图实现；如果实现时发现草图不对，就推倒重来。他还说如果同一种变通出现在多个无关调用处，或类型需要 any 和强制转换，就是架构错了的实证。</p>

<p>四个文章里的完整示例：</p>

```
/poteto-mode investigate why background workers periodically fail with timeout errors. give me a breakdown of what we know, what data you used, and your best hypotheses.
```

```
/poteto-mode we need to add rate limiting for external webhooks. /architect this first, and answer any open questions with prototypes. let me review before proceeding.
```

```
/poteto-mode create a plan to migrate our entire UI library to StyleX. break the migration into small, verifiable PRs. each PR must have its visual regression tests and live verification steps. i want the final result to be 100% identical compared to the original - bugs included
```

```
# thread already has sufficient context
/poteto-mode do it

/poteto-mode repro this with /control-app. if it repros on main, fix it and show me a video as proof
```

<p>第一部分（2026-08-31，<a href="https://x.com/poteto/status/2094457600259842065">https://x.com/poteto/status/2094457600259842065</a>）讲验证技能，几个提示词：</p>

```
/poteto-mode build <description of feature, any useful context>. use /control-app to verify your changes and show me a video and screenshots as proof
```

```
spawn a cloud agent to use /poteto-mode to build <description of feature, any useful context>. use /control-app to verify your changes and show me a video and screenshots as proof
```

```
spawn a cloud agent to use /poteto-mode to improve the initial loading time of our app. first use /control-app to take a trace of the status quo, and identify opportunities for improvement. then do a targeted fix and use /control-app + a /swarm to confirm the win
```

<p>要点：先 /create-verification-skill 做出你自己的验证技能（含一个小 CLI 和“Feature Map”），每天跑 /maintain-verification-skill 维护它；并行优先用云端 Agent，而不是 git worktree。他把验证技能看成“关键基础设施”，甚至说值得为让 Agent 好调试而换技术栈。</p>

<h2 id="bot">六、给 Grok Bot 的自动化提示词</h2>

<p>他在 2026-11-18 的长文《Automate Anything with Grok Bot》（<a href="https://x.com/poteto/status/2123159537016533493">https://x.com/poteto/status/2123159537016533493</a>，浏览约 338 万）里给了几段直接可复制的提示词。核心：先说目标，再说流程；先复述，再执行。</p>

```
Hi Potato, this is the goal I want you to be responsible for: <goal>. Pick out a name and picture for yourself based on it.
```

```
Hi Potato, I'd like you to be responsible for a goal, but I'm not sure how to best describe it. Can you ask me some questions and interview me until we have a goal that I'm happy with?
```

```
Potato, this is how I usually do this goal myself: <process>

I want you to think about how you can take this over completely from me. Before you begin, restate what you think my goal and process is in simple English so I can give you feedback and confirm it. I don't want you to start executing on this yet, let's focus on getting the process planned first.
```

```
Review our process against my original goal, and if you see a way to make it better or more efficient, let me know.
```

```
Potato, help me figure out what I haven't told you about this process yet. Ask me questions about how I make decisions, where I get my information, how I check the work, and when you should ask me for help. Ask one question at a time, then walk me through a few examples so I can give you feedback before we automate this.
```

<p>他建议描述流程时用语音听写，把步骤、你关注什么、用哪些工具、怎么检查对错、信息来自哪里、反馈来自哪里一股脑说出来。</p>

<p>2026-10-31 的短指南是两则原帖。下面是英文原文，不是摘要。第一则来源：<a href="https://x.com/poteto/status/2116576229319233596">https://x.com/poteto/status/2116576229319233596</a></p>

```
here’s a short grok bot guide on how i create high quality bots and manage my team. ask @bot to read this post and help you improve your team!

• add dr eggbot to your team! he’s my bot designer that i use to create bots
• you don’t need a lot of bots. a few good bots can be more useful and easier to manage than a large team
• tell your bots to create skills for itself as you give it instructions on how to do tasks. this lets them do them more consistently even over long conversations. you can even ask it to create a private github repo for you to store all your skills if you want them preserved independently
• add connectors, use the vault, and give access to all the tools you use to do your work. you can also ask your bot to setup its own email and it can sign up for its own accounts for better separation 
• thinking about all the work you do by hand, or steps in your workflows where you have to copy and paste information back to your bot. ask your bot how it can do that for you instead!
• imagine you hired an intern, how would you onboard them and help them do the work correctly and efficiently? introduce yourself to your bot and describe the work you do, then ask it how it can help you automate it

and my favorite tip: use voice mode or the transcription option! it’s a good way to just brain dump a lot of information. then, at the end, tell your bot to “restate this in your own words” so you can confirm it understood you
```

<p>原帖里点名的那句提示词：</p>

```
restate this in your own words
```

<p>第二则来源：<a href="https://x.com/poteto/status/2116580481236115933">https://x.com/poteto/status/2116580481236115933</a></p>

```
more tips:

• routines help your bot be more proactive. you can setup a scheduled one, like “check our issue tracker every morning for new bugs”, or a subscription routine that responds to something happening, like “whenever i get an email from client X, automatically summarize and add their feedback and suggestions to my notion doc”
• routines can be expensive if they fire too often. hourly is the most frequent interval i would recommend for scheduled ones, and for a subscription you should filter the events first
• ask your bot to write code for you to automate tasks! code is much more efficient as it doesn’t require as many tokens as the bot doing the task itself. just ask your bot which parts of your workflows could be turned into scripts and skills instead. and tell it to store the scripts in a private github repo
• if you work on a team plan, share your bot in slack! it’s a great way to share workflows with your colleagues, and to reuse high quality bots your team already maintains
• think like a manager: how do you get bots to do your tasks with the same or even better quality than you can? if you can setup your bots this way, this frees you up to do much more ambitious things
```

<p>第二则里的两个 routine 例子，原文如下：</p>

```
check our issue tracker every morning for new bugs
```

```
whenever i get an email from client X, automatically summarize and add their feedback and suggestions to my notion doc
```

<p>2026-11-17 的另一条也是原帖，不是转述。来源：<a href="https://x.com/poteto/status/2122774297840398639">https://x.com/poteto/status/2122774297840398639</a></p>

```
grok @bot is both a great teammate and also a personal assistant! the more context you give it through connectors, the more powerful and capable it becomes

try giving bot your most ambitious tasks. ask it to help you save money, help you find new customers/clients, and handle your workflows from end to end. you will find that bot will pay for itself many times over

the best way to do this is to use voice dictation and just talk for 10 minutes telling it everything it needs to know about your workflows. walk bot through it like you would if you hired someone, and you’re onboarding them

just before you send the message, ask it to restate it back to you in its own words to confirm it got what you said right. 

if there are specific tools/apps you use, mention that in your monologue, and bot will ask to connect to them. you can also ask bot to save its own skills so it can repeat your workflows exactly how you like it!
```

<h2 id="config">七、配置、规则与工具</h2>

<p>他本人没有公开发过名为 CLAUDE.md 或 AGENTS.md 的文件内容；他公开的配置在 pstack 仓库里：</p>

<ul>
<li><a href="https://github.com/cursor/plugins/tree/main/pstack">https://github.com/cursor/plugins/tree/main/pstack</a>：技能（skills）、指南（docs/guide）、自动化包（automations/benny，用于 Slack 问题单分流与复现）。</li>
<li>/setup-pstack：选推理预算、挑模型；之后可以随时重新运行改模型路由（<a href="https://x.com/poteto/status/2123824683862855898">https://x.com/poteto/status/2123824683862855898</a>）。</li>
<li>/poteto-mode：总入口。仓库里的 SKILL.md 规定它要在回复里说明采用了哪些原则以及改变了哪个决定；每个子 Agent 的第一行必须是 “Read &lt;path&gt;/worker.md before anything else.”。</li>
<li>在 Cursor 里用 Opt + Enter 选择 /poteto-mode 可以把它固定为 Custom Mode，每一轮都带上（第一部分长文）。</li>
<li>他的 /correct 把重复错误按“架构 &gt; 类型 &gt; lint（报错信息要说明该用什么）&gt; 测试 &gt; 文档（最后）”的顺序修；并在 Agent 说明文件里维护一张“规则对应由什么强制”的表。原文见 <a href="https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md">https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md</a></li>
</ul>

<p>他提到的工具和模型：</p>

<ul>
<li>Cursor、Grok Bot、Grok Build：日常开发和长任务；他说 Grok Build 好处之一是可以用所有最好的模型（<a href="https://x.com/poteto/status/2129694266599587903">https://x.com/poteto/status/2129694266599587903</a>）。</li>
<li>Gemini Neon：2026-11-24 说“daily driving gemini neon in cursor”，并在 pstack v0.15.46 里把它加成面板评审模型（<a href="https://x.com/poteto/status/2123824683862855898">https://x.com/poteto/status/2123824683862855898</a>）。</li>
<li>形式验证：TLA+ 加 TLC，Lean 4；/statechart 能把状态机画成 Mermaid 图，并能画 Lean 4 证明图。</li>
<li>TLC 的状态图主题用的是 @kepano 的 Pele 样式（<a href="https://x.com/poteto/status/2113398433977659654">https://x.com/poteto/status/2113398433977659654</a>）。</li>
<li>测试和验证手段：类型、属性测试、fuzzing、expect tests、确定性仿真测试（他转述 @yminsky 的演讲，<a href="https://x.com/poteto/status/2114626630429913383">https://x.com/poteto/status/2114626630429913383</a>）。</li>
<li>读书建议：他说读 High Output Management 能学到很多管理 Agent 的方法（<a href="https://x.com/poteto/status/2127525487660683349">https://x.com/poteto/status/2127525487660683349</a>）。</li>
</ul>

<h2 id="tips">八、技巧与踩坑清单</h2>

<p>下面前 6 条出自 pstack 指南 10 页的 “The pitfalls”（原文意思，我用中文概括），后面几条出自他的推文。</p>

<ol>
<li>不要在提示词里列技能名（比如先用 A 再 B 再 C）：说目标和约束，只在需要覆盖默认行为时才点名。</li>
<li>完成条件要能通过或失败，别写“make it better”。</li>
<li>别一上来就给你对原因的猜测：先让 Agent 复述问题，再说你的怀疑。</li>
<li>别接受第一个设计：要原型或 /architect，然后根据证据选。</li>
<li>别对抽象计划做对抗式评审：先用原型回答开放问题，再评审做出来的东西。</li>
<li>同一个工作区里不要并行多个 Agent，要用云端 Agent，或者明确说每次尝试用自己的 worktree。</li>
<li>只靠“能编译”报成功不行：要真实命令输出、流程、存储值或视频。</li>
<li>手动纠正同一错误是浪费：用 /correct 把它变成仓库结构的一部分。</li>
<li>要循环之前先建立信任：循环如果不能验证自己的工作，只会把没验证的工作做得更快。</li>
<li>测得的数字发出去之前要用 /benchmark-checklist 核对：热缓存或跳过路径可以伪造加速。</li>
<li>修 bug 别要“最小改动”，让 Agent 找根因（2026-11-14 推文）。</li>
<li>不要只靠“文字规则”：先试着把它变成 lint 或类型；留下的文字要通过 eval 证明有用（2026-12-03 推文）。</li>
<li>他对规则的态度：技能要定期修剪，pstack 的技能“变得短得多”（v0.15.46，2026-11-20）。</li>
<li>关于人工审核：他说关键是“定期想想你的编码流程里哪一步仍需要人工审核，然后投入把它交给 Agent（或代码）”（2026-11-25 转述，<a href="https://x.com/poteto/status/2125657724126138682">https://x.com/poteto/status/2125657724126138682</a>）。</li>
</ol>

<h2 id="gaps">九、没覆盖到的部分</h2>

<ul>
<li>时间：时间线只往回翻到约 2026-10-18；更早的帖子只通过搜索和他的长文覆盖，没有逐条读完。一些旧长文（如《Loops You Can Trust》）没读到。</li>
<li>他在 AI Engineer 的演讲（YouTube：<a href="https://youtu.be/O_zcc6Xl12g">https://youtu.be/O_zcc6Xl12g</a>）没有文字稿，我没看视频，所以没提取演讲里的内容。</li>
<li>2026-12-06 回复里提到的 ADR 长文（短链接）没能解析出文章，所以没有收录，也没有核实他“ADR 可能伤害 Agent”的具体结论。</li>
<li>pstack 仓库有约 60 个技能、近 30 万字符的文档，我只读了与提示词最直接相关的：指南的 README、02、07、08、10 页，/sharpen、/reframe、/in-your-own-words、/bro、/correct、/no-comments 等技能，以及两篇长文的部分内容；其余的技能没有逐个收录，可以去仓库看。</li>
<li>这批资料里没找到他个人的 CLAUDE.md 或 AGENTS.md；他公开的是 pstack。回复里的一些推文只拿到前几百字的预览，我只引用了拿到完整文本的部分。</li>
<li>一些点赞、浏览数是我读取时（2026-12-07）的数字，之后会变。</li>
</ul>
