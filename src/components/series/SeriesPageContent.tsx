'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChevronRight, Clock, BookOpen, CheckCircle, Circle, ArrowRight, GitBranch } from 'lucide-react';

interface SeriesPageContentProps {
  series: {
    id: string;
    title: string;
    description: string;
    cover?: string;
    order: string[];
    meta?: {
      difficulty?: string;
      estimatedHours?: number;
      prerequisites?: string[];
    };
  };
  allSeries: Array<{ id: string; title: string; order: string[] }>;
  getDocBySlug: (category: string, slug: string) => {
    title: string;
    url: string;
    description?: string;
    readingTime?: string;
    tags?: string[];
  } | undefined;
}

export function SeriesPageContent({ series, allSeries, getDocBySlug }: SeriesPageContentProps) {
  const totalDocs = series.order.length;
  const estimatedHours = series.meta?.estimatedHours || totalDocs * 15 / 60;

  // 获取系列中的文档详情
  const docs = series.order
    .map((slug) => {
      // 这里需要根据 slug 找到对应的分类
      // 简化处理：假设文档在 allDocs 中可查找
      return { slug };
    })
    .filter(Boolean);

  return (
    <div className="series-page-content">
      {/* Series Header */}
      <header className="series-header">
        {series.cover && (
          <div className="series-cover" style={{ backgroundImage: `url(${series.cover})` }} />
        )}
        <div className="series-header-content">
          <div className="series-meta-badges">
            <span className={cn('badge', series.meta?.difficulty === 'advanced' ? 'badge-error' : series.meta?.difficulty === 'intermediate' ? 'badge-warning' : 'badge-success')}>
              {series.meta?.difficulty === 'advanced' ? '进阶' : series.meta?.difficulty === 'intermediate' ? '中级' : '入门'}
            </span>
            <span className="badge badge-outline">
              <Clock className="w-3 h-3 mr-1" />
              预计 {estimatedHours} 小时
            </span>
            <span className="badge badge-outline">
              <BookOpen className="w-3 h-3 mr-1" />
              {totalDocs} 篇文档
            </span>
          </div>
          <h1 className="series-title">{series.title}</h1>
          <p className="series-description">{series.description}</p>

          {series.meta?.prerequisites && series.meta.prerequisites.length > 0 && (
            <div className="series-prerequisites">
              <span className="prereq-label">前置知识：</span>
              <ul className="prereq-list">
                {series.meta.prerequisites.map((prereq, i) => (
                  <li key={i} className="prereq-item badge badge-outline">{prereq}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="series-actions">
            <Link href={`/docs/${series.order[0]}`} className="btn btn-primary btn-lg">
              <GitBranch className="w-5 h-5" />
              开始学习
            </Link>
            <Link href="/series" className="btn btn-secondary btn-lg">
              <ChevronRight className="w-5 h-5" />
              浏览其他系列
            </Link>
          </div>
        </div>
      </header>

      {/* Series Progress (Client-side only) */}
      <SeriesProgress seriesId={series.id} total={totalDocs} />

      {/* Curriculum */}
      <section className="series-curriculum" aria-labelledby="curriculum-title">
        <h2 id="curriculum-title" className="curriculum-title">课程目录</h2>
        <ol className="curriculum-list" role="list">
          {series.order.map((slug, index) => {
            const doc = getDocBySlug('', slug); // 实际需要正确的分类
            const isFirst = index === 0;
            const isLast = index === series.order.length - 1;

            return (
              <li key={slug} className="curriculum-item">
                <div className="curriculum-item-main">
                  <div className="curriculum-item-number">
                    <span className={cn('number-circle', isFirst ? 'active' : '')}>
                      {index + 1}
                    </span>
                    <div className={cn('curriculum-line', isLast && 'hidden')} />
                  </div>
                  <div className="curriculum-item-content">
                    <div className="curriculum-item-header">
                      <h3 className="curriculum-item-title">
                        {doc ? (
                          <Link href={doc.url}>{doc.title}</Link>
                        ) : (
                          <span className="text-foreground-muted">{slug}</span>
                        )}
                      </h3>
                      <div className="curriculum-item-meta">
                        {doc?.readingTime && (
                          <span className="curriculum-item-reading-time">
                            <Clock className="w-3 h-3" />
                            {doc.readingTime}
                          </span>
                        )}
                        {doc?.tags && doc.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="badge badge-outline">{tag}</span>
                        ))}
                      </div>
                    </div>
                    {doc?.description && (
                      <p className="curriculum-item-description">{doc.description}</p>
                    )}
                  </div>
                  <div className="curriculum-item-action">
                    {doc ? (
                      <Link href={doc.url} className="btn btn-ghost btn-sm">
                        {isFirst ? '开始学习' : '继续学习'}
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    ) : (
                      <span className="btn btn-ghost btn-sm opacity-50 cursor-not-allowed">
                        内容准备中
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Related Series */}
      <section className="related-series" aria-labelledby="related-series-title">
        <h2 id="related-series-title" className="related-series-title">推荐系列</h2>
        <div className="related-series-grid">
          {allSeries
            .filter((s) => s.id !== series.id)
            .slice(0, 3)
            .map((s) => (
              <Link key={s.id} href={`/series/${s.id}`} className="related-series-card card">
                <h3 className="related-series-card-title">{s.title}</h3>
                <p className="related-series-card-count">{s.order.length} 篇文档</p>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}

/* Series Progress Component */
function SeriesProgress({ seriesId, total }: { seriesId: string; total: number }) {
  // 简化版：实际应从 localStorage 读取完成状态
  return (
    <div className="series-progress-bar" role="progressbar" aria-valuenow={0} aria-valuemin={0} aria-valuemax={100} aria-label="系列学习进度">
      <div className="series-progress-fill" style={{ width: '0%' }} />
      <span className="series-progress-text">点击文档标记完成，自动计算进度</span>
    </div>
  );
}