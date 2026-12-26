// 项目矩阵：这里展示自己的开源项目与作品。
export type Project = {
  id: string;
  name: string;
  description: string;
  icon: string;
  githubUrl: string;
  tags: string[];
};

export const projectsData: Project[] = [
  {
    id: "weiran-blog",
    name: "学习杂谈",
    githubUrl: "https://github.com/weiran112/weiran112.github.io",
    description: "基于 Next.js 与 XHBlogs 模板改造的毛玻璃风格个人博客，通过 GitHub Actions 自动部署到 GitHub Pages。",
    icon: "📖",
    tags: ["Next.js", "TypeScript", "GitHub Pages"],
  },
];
