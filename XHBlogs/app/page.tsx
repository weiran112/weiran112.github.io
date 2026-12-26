import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';

import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import HomeThemeToggle from '../components/HomeThemeToggle';
import { siteConfig } from '../siteConfig';
import { albums } from '../data/albums';
import styles from './home.module.css';

type PostItem = {
  slug: string;
  title: string;
  description: string;
  cover: string;
  date: string;
  displayDate: string;
  isoDate: string;
  tags: string[];
  readingMinutes: number;
};

type ChatterItem = {
  slug: string;
  title: string;
  description: string;
  cover: string;
  date: string;
  displayDate: string;
  isoDate: string;
  tags: string[];
};

function getDateParts(rawDate: unknown) {
  const raw = String(rawDate || '');
  const matched = raw.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
  if (!matched) {
    return { displayDate: raw || '未注明日期', isoDate: '' };
  }
  const month = matched[2].padStart(2, '0');
  const day = matched[3].padStart(2, '0');
  return {
    displayDate: `${matched[1]}.${month}.${day}`,
    isoDate: `${matched[1]}-${month}-${day}`,
  };
}

function readableTime(rawDate: unknown) {
  const time = new Date(String(rawDate || '').replace(' ', 'T')).getTime();
  return Number.isFinite(time) ? time : 0;
}

function plainText(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~\-[\]()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getExcerpt(markdown: string) {
  const text = plainText(markdown);
  return text.length > 120 ? `${text.slice(0, 120)}…` : text;
}

function getReadingMinutes(markdown: string) {
  const length = plainText(markdown).replace(/\s/g, '').length;
  return Math.max(1, Math.ceil(length / 360));
}

function ArrowDownIcon() {
  return (
    <svg className={styles.ctaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg className={styles.ctaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.379.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10Z" />
    </svg>
  );
}

export default function Home() {
  const postsDirectory = path.join(process.cwd(), 'posts');
  let allPosts: PostItem[] = [];

  try {
    if (fs.existsSync(postsDirectory)) {
      allPosts = fs
        .readdirSync(postsDirectory)
        .filter((fileName) => fileName.endsWith('.md'))
        .map((fileName) => {
          const { data, content } = matter(
            fs.readFileSync(path.join(postsDirectory, fileName), 'utf8'),
          );
          const date = data.date || '1970-01-01';
          const { displayDate, isoDate } = getDateParts(date);
          return {
            slug: fileName.replace(/\.md$/, ''),
            title: data.title || '无标题',
            description: data.description || getExcerpt(content),
            cover: data.cover || siteConfig.defaultPostCover,
            date,
            displayDate,
            isoDate,
            tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
            readingMinutes: getReadingMinutes(content),
          };
        })
        .sort((a, b) => readableTime(b.date) - readableTime(a.date) || b.slug.localeCompare(a.slug));
    }
  } catch (error) {
    console.error('读取文章失败:', error);
  }

  const chattersDirectory = path.join(process.cwd(), 'chatters');
  let allChatters: ChatterItem[] = [];

  try {
    if (fs.existsSync(chattersDirectory)) {
      allChatters = fs
        .readdirSync(chattersDirectory)
        .filter((fileName) => fileName.endsWith('.md'))
        .map((fileName) => {
          const { data, content } = matter(
            fs.readFileSync(path.join(chattersDirectory, fileName), 'utf8'),
          );
          const date = data.date || '1970-01-01';
          const { displayDate, isoDate } = getDateParts(date);
          return {
            slug: fileName.replace(/\.md$/, ''),
            title: data.title || '碎片记录',
            description: data.description || getExcerpt(content),
            cover: data.cover || siteConfig.defaultPostCover,
            date,
            displayDate,
            isoDate,
            tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
          };
        })
        .sort((a, b) => readableTime(b.date) - readableTime(a.date) || b.slug.localeCompare(a.slug));
    }
  } catch (error) {
    console.error('读取杂谈失败:', error);
  }

  const featuredPost = allPosts[0] || null;
  const morePosts = allPosts.slice(1, 4);
  const recentChatters = allChatters.slice(0, 2);
  const searchPosts = allPosts.map(({ slug, title, description, tags, date }) => ({
    slug,
    title,
    description,
    tags,
    date,
  }));

  const tagCounts = new Map<string, number>();
  [...allPosts, ...allChatters].forEach((item) => {
    item.tags.forEach((tag) => tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1));
  });
  const popularTags = [...tagCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN'))
    .slice(0, 10);

  const galleryPreview = albums
    .flatMap((album) =>
      album.photos.map((photo) => ({
        ...photo,
        albumTitle: album.title,
      })),
    )
    .slice(0, 3);
  const totalPhotos = albums.reduce((total, album) => total + album.photos.length, 0);

  return (
    <div data-home-page className={styles.page}>
      <Navbar variant="overlay" />

      <section className={styles.hero} aria-labelledby="home-hero-title">
        <div className={styles.heroImage} aria-hidden="true">
          <img src="/images/backgrounds/aurora-dawn.jpg" alt="" />
        </div>
        <div className={styles.heroShade} aria-hidden="true" />

        <Link prefetch={false} href="/" className={styles.mobileBrand}>
          Weiran<span>的</span>拾光笔记
        </Link>

        <div className={styles.heroContent}>
          <p className={styles.heroKicker}>VOL. 01 · 2026 · WEIRAN&apos;S NOTEBOOK</p>
          <h1 id="home-hero-title" className={styles.heroTitle}>拾光笔记</h1>
          <p className={styles.heroSubtitle}>{siteConfig.bio}</p>
          <p className={styles.heroNote}>记录那些值得回头看的思考、创造与日子。</p>

          <div className={styles.heroActionRow}>
            <div className={styles.heroActions}>
              <a href="#latest" className={styles.primaryCta}>
                开始阅读
                <ArrowDownIcon />
              </a>
              <Link prefetch={false} href="/about" className={styles.secondaryCta}>
                关于我
                <ArrowUpRightIcon />
              </Link>
            </div>
            <HomeThemeToggle className={styles.iconButton} />
          </div>
        </div>

        <a href="#latest" className={styles.scrollCue} aria-label="跳到最新文章">
          <span>向下翻阅</span>
          <span className={styles.scrollLine} aria-hidden="true" />
        </a>
      </section>

      <div className={styles.sheet}>
        <div className={`${styles.sheetInner} mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10`}>
          <div className={styles.layout}>
            <main className={styles.mainCol}>
              <section id="latest" className={styles.latestSection} aria-labelledby="home-latest-title">
                <header className={styles.sectionHead}>
                  <div>
                    <p className={styles.eyebrow}>LATEST WRITINGS</p>
                    <h2 id="home-latest-title" className={styles.sectionTitle}>最近写下</h2>
                  </div>
                  <Link prefetch={false} href="/timeline" className={styles.headLink}>
                    全部文章
                    <ArrowUpRightIcon />
                  </Link>
                </header>

                {featuredPost ? (
                  <>
                    <Link prefetch={false} href={`/posts/${featuredPost.slug}`} className={styles.featureCard}>
                      <div className={styles.featureMedia}>
                        <img src={featuredPost.cover} alt="" className={styles.featureImg} />
                        <div className={styles.featureOverlay} aria-hidden="true" />
                        <span className={styles.featureBadge}>最新文章</span>
                      </div>
                      <div className={styles.featureBody}>
                        <div className={styles.metaLine}>
                          <time dateTime={featuredPost.isoDate}>{featuredPost.displayDate}</time>
                          <span className={styles.metaDot} aria-hidden="true" />
                          <span>约 {featuredPost.readingMinutes} 分钟阅读</span>
                        </div>
                        <h3 className={styles.featureTitle}>{featuredPost.title}</h3>
                        <p className={styles.featureDesc}>{featuredPost.description}</p>
                        <div className={styles.featureFooter}>
                          <div className={styles.tagRow}>
                            {featuredPost.tags.map((tag) => (
                              <span key={tag} className={styles.tagChip}>#{tag}</span>
                            ))}
                          </div>
                          <span className={styles.readMore}>
                            阅读全文
                            <ArrowRightIcon />
                          </span>
                        </div>
                      </div>
                    </Link>

                    {morePosts.length > 0 && (
                      <div className={styles.postList}>
                        {morePosts.map((post) => (
                          <Link prefetch={false} key={post.slug} href={`/posts/${post.slug}`} className={styles.postRow}>
                            <div className={styles.postRowMain}>
                              <div className={styles.metaLine}>
                                <time dateTime={post.isoDate}>{post.displayDate}</time>
                                <span className={styles.metaDot} aria-hidden="true" />
                                <span>约 {post.readingMinutes} 分钟阅读</span>
                              </div>
                              <h3 className={styles.postTitle}>{post.title}</h3>
                              <p className={styles.postDesc}>{post.description}</p>
                              <div className={styles.postFooter}>
                                <div className={styles.tagRow}>
                                  {post.tags.map((tag) => (
                                    <span key={tag} className={styles.tagChip}>#{tag}</span>
                                  ))}
                                </div>
                                <span className={styles.postArrow} aria-hidden="true">
                                  <ArrowRightIcon />
                                </span>
                              </div>
                            </div>
                            <div className={styles.postThumb} aria-hidden="true">
                              <img src={post.cover} alt="" loading="lazy" />
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <div className={styles.emptyState}>
                    <p className={styles.eyebrow}>A BLANK PAGE</p>
                    <h3>故事还没开始，第一篇正在路上。</h3>
                  </div>
                )}
              </section>

              <section className={styles.gallerySection} aria-labelledby="home-gallery-title">
                <header className={styles.sectionHead}>
                  <div>
                    <p className={styles.eyebrow}>MOMENTS IN COLOR</p>
                    <h2 id="home-gallery-title" className={styles.sectionTitle}>光影拾集</h2>
                  </div>
                  <Link prefetch={false} href="/photowall" className={styles.headLink}>
                    照片墙
                    <ArrowUpRightIcon />
                  </Link>
                </header>

                <div className={styles.galleryGrid}>
                  {galleryPreview.map((photo, index) => (
                    <Link
                      prefetch={false}
                      href="/photowall"
                      key={`${photo.albumTitle}-${photo.caption || index}`}
                      className={styles.galleryTile}
                    >
                      <img src={photo.url} alt={photo.caption || photo.albumTitle} loading="lazy" />
                      <span className={styles.galleryMeta}>
                        <small>{photo.albumTitle}</small>
                        <strong>{photo.caption || '一帧光景'}</strong>
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            </main>

            <aside className={styles.sidebar} aria-label="博客侧栏">
              <section className={styles.aboutCard}>
                <p className={styles.eyebrow}>ABOUT THE AUTHOR</p>
                <div className={styles.authorTop}>
                  <div className={styles.avatarFrame}>
                    <img src={siteConfig.avatarUrl} alt={`${siteConfig.authorName} 的头像`} />
                  </div>
                  <div>
                    <h3 className={styles.authorName}>{siteConfig.authorName}</h3>
                    <p className={styles.authorHandle}>@weiran112</p>
                  </div>
                </div>
                <p className={styles.authorBio}>{siteConfig.bio}</p>
                <p className={styles.authorExtra}>这里记录学习、项目与生活里值得停留的瞬间。</p>
                <p className={styles.authorMeta}>
                  {allPosts.length} 篇文章 · {allChatters.length} 篇杂谈 · {totalPhotos} 张照片
                </p>
                <div className={styles.authorActions}>
                  <Link prefetch={false} href="/about" className={styles.aboutLink}>
                    认识我
                    <ArrowRightIcon />
                  </Link>
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="访问 Weiran 的 GitHub"
                    className={styles.socialButton}
                  >
                    <GitHubIcon />
                  </a>
                </div>
              </section>

              <section className={styles.sideBlock}>
                <p className={styles.eyebrow}>SEARCH</p>
                <h3 className={styles.sideTitle}>找一篇文章</h3>
                <div className={styles.searchBox}>
                  <SearchBar posts={searchPosts} />
                </div>
              </section>

              <section className={styles.sideBlock}>
                <p className={styles.eyebrow}>TOPICS</p>
                <h3 className={styles.sideTitle}>常写的词</h3>
                <div className={styles.tagCloud}>
                  {popularTags.map(([tag, count]) => (
                    <span key={tag} className={styles.tagPill}>
                      {tag}
                      <small>{count}</small>
                    </span>
                  ))}
                </div>
              </section>

              {recentChatters.length > 0 && (
                <section className={styles.sideBlock}>
                  <p className={styles.eyebrow}>RECENT NOTES</p>
                  <h3 className={styles.sideTitle}>最近杂谈</h3>
                  <div className={styles.chatterList}>
                    {recentChatters.map((chatter) => (
                      <Link prefetch={false} key={chatter.slug} href={`/chatter/${chatter.slug}`} className={styles.chatterItem}>
                        <time dateTime={chatter.isoDate} className={styles.chatterDate}>{chatter.displayDate}</time>
                        <h4 className={styles.chatterTitle}>{chatter.title}</h4>
                        <p className={styles.chatterDesc}>{chatter.description}</p>
                      </Link>
                    ))}
                  </div>
                  <Link prefetch={false} href="/chatter" className={styles.moreLink}>
                    全部杂谈
                    <ArrowRightIcon />
                  </Link>
                </section>
              )}

              <blockquote className={styles.sideQuote}>
                “把平凡的日子过成诗，把走过的路写成一束光。”
              </blockquote>
            </aside>
          </div>
        </div>

        <footer className={styles.footer}>
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
            <p>© 2026 拾光笔记 · Weiran</p>
            <div className={styles.footerLinks}>
              <Link prefetch={false} href="/about">关于</Link>
              <a href={siteConfig.social.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <span className={styles.footerDivider} aria-hidden="true" />
              <span>Next.js · GitHub Pages</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
