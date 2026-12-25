---
title: "把博客搬到 GitHub Pages：这次改造做了什么"
date: "2026-12-24 18:00:00"
description: "从 XHBlogs 模板出发，做一个轻量、稳定、容易维护的纯静态个人博客。"
cover: "/images/covers/cover-personal-notes.jpg"
tags: ["Next.js", "GitHub Pages", "建站记录"]
---

## 一眼心动的模板

这个博客基于 [XingHuisama 的 XHBlogs](https://github.com/heiehiehi/XinghuisamaBlogs) 搭建。它用 Next.js 和 Tailwind CSS 做出了很漂亮的毛玻璃界面，而且文章直接写成 Markdown 文件，改起来很自由。

模板原本面向 Vercel 部署，带有一组需要服务端才能运行的接口：网易云音乐解析、AI 宠物聊天、天气代理和 Gitalk 评论代理。GitHub Pages 只能托管静态文件，所以这次改造的核心，就是把不依赖服务器的体验完整留下来，把依赖接口的功能温柔地关掉。

## 为静态托管做的改造

在 `next.config.ts` 中开启静态导出，并让每个路由生成带目录的 `index.html`：

```ts
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
```

除此之外，还做了这些调整：

1. 移除了不能静态导出的 API 路由，音乐馆和灵境暂时下线。
2. 保留文章、杂谈、说说、归档、项目、照片墙和友链这些核心页面。
3. 把头像、壁纸、封面和画廊全部换成落在本地的原创渐变插画，不再依赖外链图床。
4. 在 GitHub Actions 中自动构建，并把 `out/` 发布到 GitHub Pages。

## 少一点，也更长久

纯静态站点没有数据库，也没有需要续费的服务器。每次修改 Markdown 或配置后提交到 GitHub，剩下的事情就交给 Actions 自动完成。

以后如果确实需要评论或 AI 聊天，再单独接入合适的服务也不迟。先让这个小小的角落稳定地亮着，比一开始就装满功能更重要。

> 好的工具应该让人更愿意表达，而不是花更多时间折腾工具。
