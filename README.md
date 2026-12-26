# Weiran 的拾光笔记

基于开源项目 [XingHuisamaBlogs（XHBlogs）](https://github.com/heiehiehi/XinghuisamaBlogs) 定制的个人博客，使用 Next.js 16、React 19 与 Tailwind CSS 4 构建，并改造为可部署在 GitHub Pages 的纯静态站点。

![拾光笔记首页预览](docs/preview.jpg)

- 线上博客：<https://weiran112.github.io/>
- 源码仓库：<https://github.com/weiran112/weiran112.github.io>
- 作者：Weiran（GitHub [@weiran112](https://github.com/weiran112)）

## 功能

- 杂志式主页：沉浸式 Hero、精选文章、光影拾集与作者侧栏；默认浅色阅读模式，支持日间 / 夜间切换与手机端
- 文章、杂谈、说说、归档时间线、项目矩阵、照片墙、友链与关于页面
- 文章、杂谈与说说均由 Markdown 驱动，写作内容完全保存在仓库内
- 全站搜索、文章目录、代码高亮、数学公式与 GFM 表格支持
- 本地原创渐变壁纸、头像、封面与画廊图片，不依赖外部图床
- 其他页面保留访客端的小猫互动与全局工具栏，主页保持清爽专注
- GitHub Actions 自动构建并发布到 GitHub Pages

## 相对原模板的静态版调整

原模板默认面向 Vercel，包含若干依赖服务端的能力。GitHub Pages 只能托管静态文件，因此本仓库做了这些取舍：

| 功能 | 当前状态 |
| --- | --- |
| 文章、杂谈、说说、归档、项目、照片墙、友链、关于 | 保留并完整静态生成 |
| 日间 / 夜间主题、搜索、目录、Markdown 渲染 | 保留 |
| 音乐馆 | 已移除（需要服务端音乐解析接口） |
| 灵境 / 创作工坊 | 已移除（依赖 GitHub Issues、评论与等级接口） |
| 评论系统 | 显示友善占位提示，并引导到 GitHub 交流 |
| 小猫 AI 对话 | 不再请求服务端，保留抚摸、喂食和本地回退台词 |
| 天气、每日选刊 | 未启用 |

站点内容已替换为属于 **Weiran** 的配置：标题、头像、壁纸、相册、项目、友链与初始文章均已重新制作或撰写，不再使用模板作者的个人资料和图片。原模板作者、许可与更新说明的署名见下方「致谢与许可」。

## 目录结构

```text
weiran112.github.io/
├─ .github/workflows/deploy-pages.yml   # 自动构建并部署到 GitHub Pages
├─ docs/preview.jpg                     # README 预览图
├─ XHBlogs/                             # Next.js 博客源码
│  ├─ app/                              # 页面与关于页 Markdown
│  ├─ components/                       # 前端组件
│  ├─ chatters/                         # 杂谈 Markdown
│  ├─ data/                             # 相册、项目、友链等数据
│  ├─ moments/                          # 说说 Markdown
│  ├─ posts/                            # 文章 Markdown
│  ├─ public/images/                    # 本地壁纸、封面、头像与画廊
│  ├─ siteConfig.ts                     # 站点总配置
│  └─ next.config.ts                    # 静态导出配置
├─ LICENSE
└─ README.md
```

## 本地运行

需要 Node.js 20.9 或更高版本，推荐 Node.js 24 LTS。

```bash
cd XHBlogs
npm ci
npm run dev
# 打开 http://localhost:3000
```

构建并预览静态导出结果：

```bash
cd XHBlogs
npm run build
# 生成的静态站点位于 XHBlogs/out
```

> 构建脚本显式使用 webpack 模式（`next build --webpack`）。这是为了避开 Turbopack 在 GitHub 托管构建机上加载 Google 字体时出现的 `@vercel/turbopack-next/internal/font/google/font` 解析问题；页面功能与外观不受影响。

## 写一篇新文章

在 `XHBlogs/posts/` 新建一个英文文件名（会成为网址路径），例如 `my-new-post.md`：

```markdown
---
title: "文章标题"
date: "2026-12-26 10:00:00"
description: "一句话摘要，会显示在卡片上。"
cover: "/images/covers/cover-aurora.jpg"
tags: ["随笔", "记录"]
---

这里是正文，支持 Markdown、GFM 表格、代码块和数学公式。
```

其他内容入口：

- 杂谈：`XHBlogs/chatters/*.md`（需要 `title`、`date`、`cover`、`description`、`tags`、`mood`）
- 说说：`XHBlogs/moments/moment-<唯一标识>.md`（需要 `id`、`date`，可选 `location`、`images`）
- 关于页：`XHBlogs/app/about/about.md`
- 站点名称、简介、头像、社交链接、背景与主题色：`XHBlogs/siteConfig.ts`
- 相册、项目、友链：`XHBlogs/data/albums.ts`、`projects.ts`、`friends.ts`

把封面或正文图片放到 `XHBlogs/public/images/` 下，再用 `/images/文件名` 引用即可。

## 部署

仓库已包含 [GitHub Actions 工作流](.github/workflows/deploy-pages.yml)。推送到 `main` 分支（或在 Actions 中手动运行）后会自动：

1. 安装 `XHBlogs` 的依赖；
2. 执行 `next build` 生成静态文件；
3. 上传 `XHBlogs/out` 并发布到 GitHub Pages。

首次部署需确认仓库的 **Settings → Pages → Build and deployment → Source** 为 **GitHub Actions**。之后访问 <https://weiran112.github.io/> 即可。

## 致谢与许可

- 原模板：[heiehiehi/XinghuisamaBlogs](https://github.com/heiehiehi/XinghuisamaBlogs)，版本 **0.4.5**（2026-11-11）。感谢原作者 XingHuiSama 及模板社区贡献者。
- 本仓库是在原模板基础上的个人非商业定制，保留原 [LICENSE](LICENSE)（CC BY-NC 4.0）。
- 页面中用于本博客的渐变壁纸、头像、封面与画廊图片是本地生成的原创素材；作者个人资料、原文章、原相册、原友链与原项目数据均已移除或替换。
- 原仓库的更新日志见 [XHBlogs/UpdateLog.md](XHBlogs/UpdateLog.md)，仅作为模板的版本历史留存，不代表本定制仓库的更新记录。
