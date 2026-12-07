'use client';

import { useEffect, useRef } from 'react';

interface CommentsProps {
  title: string;
  url: string;
  category: string;
}

export function Comments({ title, url, category }: CommentsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    if (scriptLoadedRef.current) return;

    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('data-repo', 'xunmeng/xun-meng-ren-react');
    script.setAttribute('data-repo-id', 'REPO_ID_PLACEHOLDER'); // 需替换为实际的 Repo ID
    script.setAttribute('data-category', 'Announcements');
    script.setAttribute('data-category-id', 'CATEGORY_ID_PLACEHOLDER'); // 需替换为实际的 Category ID
    script.setAttribute('data-mapping', 'url');
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'bottom');
    script.setAttribute('data-theme', 'preferred_color_scheme');
    script.setAttribute('data-lang', 'zh-CN');
    script.setAttribute('data-loading', 'lazy');

    containerRef.current?.appendChild(script);
    scriptLoadedRef.current = true;
  }, []);

  return (
    <section className="comments" aria-labelledby="comments-title">
      <h2 id="comments-title" className="comments-title">评论与讨论</h2>
      <div
        ref={containerRef}
        className="giscus-container"
      />
      <p className="comments-note">
        评论基于 <a href="https://github.com/giscus/giscus" target="_blank" rel="noopener noreferrer">Giscus</a>，
        需要 GitHub 账号登录。数据存储在 GitHub Discussions 中。
      </p>
    </section>
  );
}