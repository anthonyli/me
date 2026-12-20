---
title: "四张山谷图，首屏只取一张：用网络面板查重复下载"
description: "从同一次构建的文件大小入手，追踪首页怎样选择昼夜、横竖屏与图片格式。附可复制的检查代码和异常排查步骤。"
date: "2026-12-20"
kind: "开发实践"
category: "Anthony Li"
tags: ["前端"]
---

山谷首页有四幅场景。如果给白天横图写死一条预加载指令，手机却在正文里选了竖图，浏览器就可能把两张都取回来。已经解锁夜景的访客还有另一种情况：页面刚打开就该是夜晚。

在[这次首页改动](https://github.com/anthonyli/me/commit/0340eafabdb6d0818620d3b29cd02dbd4f0dbfa4)里，最值得检查的是两处选择有没有对上。提前请求的图片，应该和最后显示的那张相同。

## 在浏览器里对照两个地址

先把浏览器调成横屏，再打开[像素首页](/?theme=valley)。打开开发者工具的网络面板，关闭保留日志，勾选停用缓存，刷新一次。不要先旋转屏幕，也先别切换昼夜。筛选 `avif` 或 `webp`，只数场景图，赞赏码和作品封面另算。

在控制台运行这段代码，对比预加载地址和当前显示的图片地址。

```js
const scene = document.querySelector('#top .world[aria-hidden="false"] img')
const hint = document.querySelector('link[rel="preload"][as="image"]')
console.table({
  sky: document.documentElement.dataset.sky,
  portrait: matchMedia('(max-aspect-ratio: 1/1)').matches,
  preload: hint?.href,
  displayed: scene?.currentSrc
})
```

支持 AVIF、正常执行脚本的浏览器，在固定视口下首次打开时，两个地址应相同。先改成竖屏再刷新，检查第二遍。文件名中间的构建指纹会变，只看开头容易漏掉两个版本并存的问题。

| 初始状态 | 横屏 | 竖屏或正方形 |
| --- | --- | --- |
| 白天 | day | portrait |
| 夜晚 | night | portrait-night |

想验证第二行，可以在首页集齐五枚金币，等夜景出现再刷新。直接在白天切到夜景会额外请求一张图片，这是用户刚刚选中的画面。此时预加载地址还指向开场图，不能拿它判断首次加载是否重复。

## 为什么两处不会各猜一次

[图片组件](https://github.com/anthonyli/me/blob/0340eafabdb6d0818620d3b29cd02dbd4f0dbfa4/src/components/ValleyPicture.astro)把竖屏 AVIF 放在通用 AVIF 前面，再给出 WebP 备用图。通用项没有媒体条件，如果把它放在前面，竖屏也会先匹配它。

[首屏选择脚本](https://github.com/anthonyli/me/blob/0340eafabdb6d0818620d3b29cd02dbd4f0dbfa4/src/components/ValleyScene.astro)从昼夜两份 `template` 中取一份，按顺序找第一条匹配的 AVIF 来源，把地址交给预加载。正文把同一个模板复制到页面上。这里每个 `srcset` 只有一个地址。如果改为多个宽度候选，就不能把整串候选直接塞进 `href`。

## 少传了多少文件数据

下表来自本站 2026-12-20 的一次本地构建，单位是字节。原图取自 `public/valley`，AVIF 由 Astro 以质量参数 56 生成。

| 场景 | WebP | AVIF |
| --- | ---: | ---: |
| 横屏白天 | 414998 | 159478 |
| 竖屏白天 | 303538 | 108731 |
| 横屏夜晚 | 476636 | 187934 |
| 竖屏夜晚 | 360528 | 143862 |

以竖屏白天为例，同一场景换格式，文件小了 194807 字节。假如还多取一张横屏白天的 AVIF，就会额外下载 159478 字节。前者可以从构建产物计算，后者是假设两张都完整下载时的代价。文件差额不能直接换算成页面快了几秒。

在[本站仓库](https://github.com/anthonyli/me)执行 `npm ci` 和 `npm run build` 后，用下面的命令复核。编码器版本或原图有变化时，按自己构建的结果比较。

```sh
wc -c public/valley/*.webp dist/_astro/*.avif
```

## 看到两条记录时怎么查

先对比完整 URL，再看网络面板里的发起者、状态和实际传输量。命中缓存、取消的请求和完整传输要分开算。两张都是 AVIF 但方向不同，检查媒体条件与视口变化。昼夜不同，检查主题是否在预加载之后才读取。只收到 WebP 时，先查格式支持，页面允许回退。

如果只有一张图，按钮却点偏了，可以接着看[橘猫的坐标怎么算](/notes/valley-hotspots/)，或者拿[裁切工具](/tools/cover/)试自己的封面。
