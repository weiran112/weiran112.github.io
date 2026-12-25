// 本地相册数据：图片全部位于 public/images/，不依赖外部图床。
export interface Photo { url: string; caption?: string; }
export interface Album { id: string; title: string; description: string; cover: string; date: string; photos: Photo[]; }

export const albums: Album[] = [
  {
    id: "light-studies",
    title: "光与色的练习",
    description: "用代码生成的渐变与光晕，收录几幅关于晨雾与潮汐的色彩想象。",
    cover: "/images/gallery/01-morning-haze.jpg",
    date: "2026.12",
    photos: [
      { url: "/images/gallery/01-morning-haze.jpg", caption: "晨雾" },
      { url: "/images/gallery/02-tidal-light.jpg", caption: "潮汐微光" },
    ],
  },
  {
    id: "stardust-and-wind",
    title: "星尘与风",
    description: "两幅关于夜空与旷野的色彩想象。",
    cover: "/images/gallery/03-stardust.jpg",
    date: "2026.12",
    photos: [
      { url: "/images/gallery/03-stardust.jpg", caption: "星尘" },
      { url: "/images/gallery/04-wind-song.jpg", caption: "风之歌" },
    ],
  },
  {
    id: "wallpapers",
    title: "壁纸收藏",
    description: "留给博客背景的三张渐变壁纸，也收进这间小画廊。",
    cover: "/images/backgrounds/aurora-dawn.jpg",
    date: "2026.12",
    photos: [
      { url: "/images/backgrounds/aurora-dawn.jpg", caption: "极光微明" },
      { url: "/images/backgrounds/mist-blue.jpg", caption: "雾蓝时分" },
      { url: "/images/backgrounds/peach-cloud.jpg", caption: "蜜桃云层" },
    ],
  },
];
