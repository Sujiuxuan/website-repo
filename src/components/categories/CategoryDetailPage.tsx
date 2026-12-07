'use client';

import Link from 'next/link';
import { cn, formatDate } from '@/lib/utils';
import { FolderOpen, BookOpen, Tag, Clock, Calendar, ChevronRight } from 'lucide-react';

interface CategoryDetailPageProps {
  category: {
    id: string;
    label: string;
    description?: string;
    icon?: string;
    order?: number;
  };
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

export function CategoryDetailPage({ category, docs }: CategoryDetailPageProps) {
  return (
    <div className="category-detail-page">
      <header className="category-header">
        <div className="category-header-main">
          <div className="category-icon-wrapper">
            <FolderOpen className="w-8 h-8" />
          </div>
          <div>
            <span className="category-badge badge badge-primary">{category.label}</span>
            <h1 className="category-title">{category.label}</h1>
            {category.description && (
              <p className="category-description">{category.description}</p>
            )}
            <p className="category-count">
              共 <strong>{docs.length}</strong> 篇文档
            </p>
          </div>
        </div>
      </header>

      <div className="category-docs">
        {docs.map((doc) => (
          <article key={doc.slug} className="doc-card card">
            <Link href={doc.url} className="doc-card-link">
              <header className="doc-card-header">
                <h3 className="doc-card-title">{doc.title}</h3>
                <div className="doc-card-meta">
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
                  {doc.tags.slice(0, 3).map((tag) => (
                    <Link key={tag} href={`/tags/${tag}`} className="badge badge-outline">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </Link>
                  ))}
                  {doc.tags.length > 3 && (
                    <span className="badge badge-outline text-foreground-subtle">
                      +{doc.tags.length - 3}
                    </span>
                  )}
                </div>
              </footer>
            </Link>
          </article>
        ))}
      </div>

      {docs.length === 0 && (
        <div className="empty-state">
          <BookOpen className="w-16 h-16 text-foreground-subtle mb-4" />
          <h3 className="text-lg font-medium mb-2">暂无文档</h3>
          <p className="text-foreground-muted">该分类下暂无发布的文档</p>
        </div>
      )}
    </div>
  );
}