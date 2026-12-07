'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Tag, Hash, Search } from 'lucide-react';

interface TagsPageProps {
  tags: Array<{ tag: string; count: number }>;
  totalDocs: number;
}

export function TagsPage({ tags, totalDocs }: TagsPageProps) {
  // 按首字母分组
  const grouped = tags.reduce((acc, { tag, count }) => {
    const firstChar = tag.charAt(0).toUpperCase();
    const key = /^[A-Z]/.test(firstChar) ? firstChar : '#';
    if (!acc[key]) acc[key] = [];
    acc[key].push({ tag, count });
    return acc;
  }, {} as Record<string, Array<{ tag: string; count: number }>>);

  const sortedKeys = Object.keys(grouped).sort((a, b) => {
    if (a === '#') return 1;
    if (b === '#') return -1;
    return a.localeCompare(b);
  });

  return (
    <div className="tags-page">
      <header className="page-header">
        <div className="page-header-main">
          <h1 className="page-title">标签云</h1>
          <p className="page-description">
            按技术标签浏览所有文档，快速定位感兴趣的技术领域
          </p>
        </div>
        <div className="page-stats">
          <span>{tags.length} 个标签</span>
          <span>{totalDocs} 篇文档</span>
        </div>
      </header>

      <div className="tags-alphabet">
        {sortedKeys.map((key) => (
          <button
            key={key}
            className={cn('alphabet-btn', key === '#' && 'alphabet-hash')}
            onClick={() => {
              const element = document.getElementById(`tag-group-${key}`);
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {key}
          </button>
        ))}
      </div>

      <div className="tags-content">
        {sortedKeys.map((key) => (
          <section key={key} id={`tag-group-${key}`} className="tag-group">
            <h2 className="tag-group-title">
              <Hash className="w-5 h-5" />
              {key}
            </h2>
            <div className="tags-cloud" role="list">
              {grouped[key]
                .sort((a, b) => b.count - a.count)
                .map(({ tag, count }) => (
                  <Link
                    key={tag}
                    href={`/tags/${tag}`}
                    className="tag-link badge badge-outline"
                    role="listitem"
                  >
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                    <span className="tag-count ml-1">{count}</span>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>

      {tags.length === 0 && (
        <div className="empty-state">
          <Tag className="w-16 h-16 text-foreground-subtle mb-4" />
          <h3 className="text-lg font-medium mb-2">暂无标签</h3>
          <p className="text-foreground-muted">文档发布后将自动生成标签云</p>
        </div>
      )}
    </div>
  );
}