"use client";

import { siteConfig } from '../siteConfig';

export default function MomentComments({ id }: { id: string }) {
  const github = siteConfig.social?.github;

  return (
    <div data-moment-id={id} className="mt-3 pt-3 border-t border-slate-200/50 dark:border-slate-700/50 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between gap-3">
      <span>评论暂未开放，欢迎到 GitHub 交流。</span>
      {github && (
        <a href={github} target="_blank" rel="noopener noreferrer" className="font-bold text-indigo-600 dark:text-indigo-400 hover:underline shrink-0">
          去 GitHub ↗
        </a>
      )}
    </div>
  );
}
