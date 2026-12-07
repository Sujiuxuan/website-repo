'use client';

import Link from 'next/link';
import { cn, formatDate } from '@/lib/utils';
import { Tag, BookOpen, Clock, Calendar, ChevronRight } from 'lucide-react';

interface TagDetailPageProps {
  tag: string;
  docs: Array<{
    title: string;
    slug: string;
    category: string;
    tags: string[];
    description?: string;
    date?: string;
    readingTime?: string;
    url: string;
  }>;
}

export function TagDetailPage({ tag, docs }: TagDetailPageProps) {
  return (
    <div className="tag-detail-page">
      <header className="tag-header">
        <div className="tag-header-main">
          <span className="tag-badge badge badge-primary">
            <Tag className="w-4 h-4" />
            {tag}
          </span>
          <h1 className="tag-title">标签: {tag}</h1>
          <p className="tag-description">
            共找到 <strong>{docs.length}</strong> 篇相关文档
          </p>
        </div>
      </header>

      <div className="tag-docs">
        {docs.map((doc) => (
          <article key={doc.slug} className="doc-card card">
            <Link href={doc.url} className="doc-card-link">
              <header className="doc-card-header">
                <h3 className="doc-card-title">{doc.title}</h3>
                <div className="doc-card-meta">
                  <Link href={`/categories/${doc.category}`} className="meta-item badge badge-outline">
                    {doc.category.split('/').pop()}
                  </Link>
                  {doc.readingTime && (
                    <span className="meta-item">
                      <Clock className="w-3 h-3" />
                      {doc.readingTime}
                    </span>
                  )}
                  {doc.date && (
                    <time className="meta-item" dateTime={doc.date}>
                      <Calendar className="w-3 h-3" />
                      {formatDate(doc.date)}
                    </time>
                  )}
                </div>
              </header>
              {doc.description && (
                <p className="doc-card-description">{doc.description}</p>
              )}
              <footer className="doc-card-footer">
                <div className="doc-card-tags">
                  {doc.tags.filter(t => t !== tag).slice(0, 3).map((t) => (
                    <Link key={t} href={`/tags/${t}`} className="badge badge-outline">
                      <Tag className="w-3 h-3 mr-1" />
                      {t}
                    </Link>
                  ))}
                </div>
              </footer>
            </Link>
          </article>
        ))}
      </div>

      {docs.length === 0 && (
        <div className="empty-state">
          <Tag className="w-16 h-16 text-foreground-subtle mb-4" />
          <h3 className="text-lg font-medium mb-2">暂无文档</h3>
          <p className="text-foreground-muted">该标签下暂无发布的文档</p>
        </div>
      )}
    </div>
  );
}