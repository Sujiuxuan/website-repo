'use client';

import Link from 'next/link';
import { cn, formatDate } from '@/lib/utils';
import { BookOpen, GitBranch, Clock, Calendar, Users, Target } from 'lucide-react';

interface SeriesListPageProps {
  series: Array<{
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
  }>;
}

export function SeriesListPage({ series }: SeriesListPageProps) {
  return (
    <div className="series-list-page">
      <header className="page-header">
        <h1 className="page-title">系列教程</h1>
        <p className="page-description">
          系统化的学习路径，从入门到进阶，循序渐进掌握核心技术
        </p>
        <div className="page-stats">
          <span>{series.length} 个系列</span>
          <span>{series.reduce((acc, s) => acc + s.order.length, 0)} 篇文档</span>
        </div>
      </header>

      <div className="series-grid">
        {series.map((s) => (
          <article key={s.id} className="series-card card">
            {s.cover && (
              <div className="series-card-cover">
                <img src={s.cover} alt={s.title} loading="lazy" />
              </div>
            )}
            <div className="series-card-content">
              <div className="series-card-meta">
                <span className={cn('badge', s.meta?.difficulty === 'advanced' ? 'badge-error' : s.meta?.difficulty === 'intermediate' ? 'badge-warning' : 'badge-success')}>
                  {s.meta?.difficulty === 'advanced' ? '进阶' : s.meta?.difficulty === 'intermediate' ? '中级' : '入门'}
                </span>
                <span className="badge badge-outline">
                  <Clock className="w-3 h-3 mr-1" />
                  {s.meta?.estimatedHours || s.order.length * 15 / 60} 小时
                </span>
                <span className="badge badge-outline">
                  <BookOpen className="w-3 h-3 mr-1" />
                  {s.order.length} 篇
                </span>
              </div>
              <h3 className="series-card-title">
                <Link href={`/series/${s.id}`}>{s.title}</Link>
              </h3>
              <p className="series-card-description">{s.description}</p>
              
              {s.meta?.prerequisites && s.meta.prerequisites.length > 0 && (
                <div className="series-prerequisites">
                  <span className="prereq-label">前置：</span>
                  <ul className="prereq-list">
                    {s.meta.prerequisites.map((p, i) => (
                      <li key={i} className="badge badge-outline text-xs">{p}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="series-card-footer">
                <Link href={`/series/${s.id}`} className="btn btn-primary btn-sm w-full">
                  <Target className="w-4 h-4" />
                  开始学习
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {series.length === 0 && (
        <div className="empty-state">
          <GitBranch className="w-16 h-16 text-foreground-subtle mb-4" />
          <h3 className="text-lg font-medium mb-2">暂无系列教程</h3>
          <p className="text-foreground-muted">敬请期待更多精彩系列内容</p>
        </div>
      )}
    </div>
  );
}