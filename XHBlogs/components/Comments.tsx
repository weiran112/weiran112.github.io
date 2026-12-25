"use client";

import { siteConfig } from '../siteConfig';

export default function Comments() {
  const github = siteConfig.social?.github;

  return (
    <div className="w-full mt-16 relative">
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-indigo-500/10 dark:bg-indigo-500/20 blur-3xl rounded-full pointer-events-none z-0"></div>
      <div className="relative z-10 pt-8 border-t border-slate-200/50 dark:border-slate-700/50 text-center">
        <p className="text-sm font-bold text-slate-700 dark:text-slate-200">留言板暂时没有开放</p>
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-2">
          如果这篇文章让你有所共鸣，欢迎来 GitHub 找我聊聊。
        </p>
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 px-5 py-2 rounded-full bg-indigo-500/90 hover:bg-indigo-600 text-white text-xs font-bold transition-all duration-300 hover:scale-105 shadow-lg shadow-indigo-500/20"
          >
            去 GitHub 逛逛
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </div>
  );
}
