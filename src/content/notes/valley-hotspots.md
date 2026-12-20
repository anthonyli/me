---
title: "橘猫还在按钮下面吗？算一遍封面裁切后的坐标"
description: "用山谷的 1672 × 941 横图复现手机上点错位置的问题，算出裁切范围和按钮位置，再比较换图与移动图片两种做法。"
date: "2026-12-20"
kind: "开发实践"
category: "Anthony Li"
tags: ["前端"]
---

打开[像素山谷](/?theme=valley)，点画面里的橘猫。接住这次点击的是一个透明按钮。横屏时，按钮中心在距左 84%、距顶 67% 的位置。把横图原样拿去做一张居中裁切的方形封面，按钮还在，猫却跑到了画面外。

## 先让猫消失，再找回来

打开[封面裁切工具](/tools/cover/)。默认红点就是首页横屏按钮的中心。保持方形，先看原图上的白框，再看预览。点「尽量居中标记」，图片右边缘会和白框右边缘对齐。这次猫回来了，红点却没有到正中。为什么？

横图取自[仓库里的 day.webp](https://github.com/anthonyli/me/blob/0340eafabdb6d0818620d3b29cd02dbd4f0dbfa4/public/valley/day.webp)，宽 1672，高 941。用 `object-fit: cover` 填满正方形，原图高度刚好全部保留，宽度只能留下 941 像素。

- 红点在原图的横坐标是 1672 × 0.84 = 1404.48。
- 默认居中，左边裁去 (1672 − 941) ÷ 2 = 365.5，右边界在 1306.5。红点比它还靠右 97.98 像素。
- 改成右对齐，左边裁去 731。红点在白框内的位置变成 (1404.48 − 731) ÷ 941 ≈ 71.57%。要让它再往左，图片右侧就会露出空白。

如果按钮还写着 `left: 84%`，在 400 像素宽的方形卡片上，会向右偏约 50 像素。光把按钮做大很难补回这个差距。

## 给任意宽高比算一次

下面的函数使用 0 到 1 之间的小数。`x` 是点在原图里的比例，`align` 是图片的对齐比例。后者乘的是被裁掉的总长度。如果把对齐比例设成标记比例，裁切前后标记的相对位置就会保持不变。想让它居中，还得单独计算对齐比例。

```js
function project(size, visible, x, align) {
  const cut = (size - visible) * align
  return (size * x - cut) / visible
}

const width = 1672, height = 941
const ratio = 9 / 16
const w = Math.min(width, height * ratio)
const h = Math.min(height, width / ratio)
console.log(project(width, w, 0.84, 0.5))
console.log(project(height, h, 0.67, 0.5))
```

在控制台运行，得到约 1.574 和 0.67。横坐标大于 1，说明标记点已出界。如果按钮指向画面中的具体对象，就先隐藏它，或调整对齐后再算一次。直接把数值截到 1，会在右边缘留下一个看不出用途的按钮。

## 山谷首页为什么换了图

在工具里切到 9∶16，横图只剩约 529 像素宽。即使保住了猫，也很难同时留住左边的火车。首页采用了另一套构图。视口宽度小于或等于高度时，[图片组件](https://github.com/anthonyli/me/blob/0340eafabdb6d0818620d3b29cd02dbd4f0dbfa4/src/components/ValleyPicture.astro)选竖图，[样式表](https://github.com/anthonyli/me/blob/0340eafabdb6d0818620d3b29cd02dbd4f0dbfa4/src/styles/valley.css)同步把猫移到 83%、79%。这里图片和按钮都按同一块场景的宽高铺开，代价是某些屏幕比例下图片会被拉伸。

排查自己的站点时，可以临时给透明按钮加上 `outline: 2px solid red`。在宽高相等的前后各调一像素，检查图片和按钮是否一起切换。再用 Tab 聚焦按钮，看焦点框是否落在目标上，最后用触摸试一次。点的位置对了，还要确认旁边的图层没有挡住点击。

换了两套构图，再加上昼夜，首屏会不会下载四张图？下一篇用[网络面板检查山谷首图](/notes/valley-images/)。
