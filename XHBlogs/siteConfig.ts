// siteConfig.ts - 全站配置中心
// 由 Weiran 基于 XingHuiSama 的 XHBlogs 模板定制，已适配纯静态 GitHub Pages。

export const siteConfig = {
  // 1. 网站标题与博主信息
  title: "Weiran 的学习杂谈",
  faviconUrl: "/images/favicon.png",
  authorName: "Weiran",
  bio: "在代码、学习与日常之间，收集一点微光。",

  navTitle: "Weiran",
  navSuffix: "的",
  navAfter: "学习杂谈",

  // 2. 头像与站点图标（静态资源放在 public/images 中）
  avatarUrl: "/images/avatar.png",

  // 3. 背景设置
  useGradient: false,
  themeColors: ["#8c8cf5", "#f6b8dd", "#99dce9", "#f5dfb6"],
  bgImages: [
    "/images/backgrounds/aurora-dawn.jpg",
    "/images/backgrounds/mist-blue.jpg",
    "/images/backgrounds/peach-cloud.jpg",
  ],
  bgGroups: [
    {
      id: "default",
      name: "极光与晨雾",
      images: [
        "/images/backgrounds/aurora-dawn.jpg",
        "/images/backgrounds/mist-blue.jpg",
        "/images/backgrounds/peach-cloud.jpg",
      ],
    },
  ],
  activeBgGroup: "default",

  // 4. 默认封面与照片墙
  defaultPostCover: "/images/covers/cover-default.jpg",
  photoWallImage: "/images/backgrounds/aurora-dawn.jpg",

  // 5. 歌单留空：GitHub Pages 是纯静态站点，不运行音乐解析接口。
  // 如以后部署带服务端的版本，可以在这里填写网易云歌曲 ID。
  cloudMusicIds: [],
  social: {
    github: "https://github.com/weiran112",
    gitee: "",
    google: "",
    email: "",
    qq: "",
    wechat: "",
  },
  counts: {
    photos: 7,
  },

  chatterTitle: "日常杂谈",
  chatterDescription: "关于代码、学习与生活的碎片记录",

  // 6. 背景弹幕
  danmakuList: [
    "欢迎来到我的博客",
    "今天也要认真生活",
    "保持好奇，慢慢生长",
    "灵感正在加载中...",
    "读一篇文章再走吧",
    "把平凡的日子过成诗",
    "代码、文字与晚风",
    "在这里记录一点微光",
    "愿每次打开都有新发现",
    "星光不问赶路人",
  ],

  // 7. 评论：GitHub Pages 上没有 Next.js API 代理。
  // 静态版默认展示友善的占位提示；保留字段方便以后迁移到带服务端的版本。
  gitalkConfig: {
    clientID: "",
    clientSecret: "",
    repo: "",
    owner: "",
    admin: [""],
  },

  buildDate: "2026-12-25T00:00:00+08:00",

  // 8. 页脚技术栈徽章
  footerBadges: [
    {
      name: "Next.js 16",
      color: "text-sky-500",
      svg: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>',
    },
    {
      name: "React 19",
      color: "text-cyan-400",
      svg: '<path d="M12 22.6l-9.8-5.6V5.6L12 0l9.8 5.6v11.4l-9.8 5.6zm-8.2-6.5l8.2 4.7 8.2-4.7V7.5L12 2.8 3.8 7.5v8.6z"/>',
    },
    {
      name: "Tailwind 4",
      color: "text-teal-400",
      svg: '<path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zM6.001 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z"/>',
    },
  ],

  // 9. 备案信息（GitHub Pages 站点不需要，保持为 null）
  icpConfig: null as { name: string; link: string } | null,

  // 10. 宠物聊天配置仅供带服务端的部署方式参考；纯静态版会自动回退到本地台词
  geminiConfig: {
    modelId: "gemini-2.5-flash-lite",
    systemPrompt:
      '你是一只聪明、有点傲娇但很可爱的暹罗猫，名字叫“煤球”。说话简短，每次最多一两句话，喜欢在句尾加上“喵~”，不要超过100字。',
    maxOutputTokens: 150,
    temperature: 0.85,
  },

  friendLinkApplyFormat:
    "名称：Weiran 的学习杂谈\n简介：在代码、学习与日常之间，收集一点微光。\n链接：https://weiran112.github.io/\n头像：https://weiran112.github.io/images/avatar.png",

  // 静态站点暂时关闭依赖 GitHub Issues 与评论接口的等级/工坊数据系统
  enableLevelSystem: false,
};
