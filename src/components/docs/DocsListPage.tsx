'use client';

import Link from 'next/link';
import { cn, formatDate } from '@/lib/utils';
import { BookOpen, Tag, Clock, Calendar, ChevronRight } from 'lucide-react';

interface DocsListPageProps {
  docs: Array<{
    title: string;
    slug: string;
    category: string;
    tags: string[];
    description?: string;
    date?: string;
    updated?: string;
    readingTime?: string;
    url: string;
  }>;
  title: string;
  description?: string;
}

export function DocsListPage({ docs, title, description }: DocsListPageProps) {
  // 按分类分组
  const grouped = docs.reduce((acc, doc) => {
    const cat = doc.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(doc);
    return acc;
  }, {} as Record<string, typeof docs>);

  const categories = Object.entries(grouped)
    .sort(([a], [b]) => a.localeCompare(b, 'zh-CN'))
    .map(([category, docs]) => ({
      category,
      docs: docs.sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime()),
    }));

  return (
    <div className="docs-list-page">
      <header className="page-header">
        <h1 className="page-title">{title}</h1>
        {description && <p className="page-description">{description}</p>}
        <div className="page-stats">
          <span>{docs.length} 篇文档</span>
          <span>{categories.length} 个分类</span>
        </div>
      </header>

      <div className="docs-categories">
        {categories.map(({ category, docs: catDocs }) => (
          <section key={category} className="category-section">
            <h2 className="category-title">
              <Link href={`/categories/${category}`} className="category-link">
                {category.split('/').pop() || category}
                <span className="category-count">({catDocs.length})</span>
                <ChevronRight className="w-4 h-4 ml-2" />
              </Link>
            </h2>
            <div className="docs-grid">
              {catDocs.map((doc) => (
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
                          <span key={tag} className="badge badge-outline">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </span>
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
          </section>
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