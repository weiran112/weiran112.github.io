import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages 只托管静态文件：构建时预渲染所有页面并输出到 out/
  output: "export",
  // 生成 /posts/hello/index.html 形式的目录路由，GitHub Pages 可以直接访问
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
