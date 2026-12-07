'use client';

import Link from 'next/link';
import { cn, formatDate } from '@/lib/utils';
import { Target, BookOpen, Clock, Users, ArrowRight, CheckCircle } from 'lucide-react';

interface PathsListPageProps {
  paths: Array<{
    id: string;
    title: string;
    description?: string;
    cover?: string;
    phases: Array<{
      id: string;
      title: string;
      items: Array<{ type: string; id: string }>;
    }>;
  }>;
}

export function PathsListPage({ paths }: PathsListPageProps) {
  const totalItems = paths.reduce((acc, p) => 
    acc + p.phases.reduce((sum, ph) => sum + ph.items.length, 0), 0);

  return (
    <div className="paths-list-page">
      <header className="page-header">
        <h1 className="page-title">学习路径</h1>
        <p className="page-description">
          明确的阶段目标，避免迷茫与绕路，从零基础到资深工程师的完整路线图
        </p>
        <div className="page-stats">
          <span>{paths.length} 条路径</span>
          <span>{paths.length} 个阶段</span>
          <span>{totalItems} 个学习项</span>
        </div>
      </header>

      <div className="paths-grid">
        {paths.map((path) => (
          <article key={path.id} className="path-card card">
            {path.cover && (
              <div className="path-card-cover">
                <img src={path.cover} alt={path.title} loading="lazy" />
              </div>
            )}
            <div className="path-card-content">
              <div className="path-card-header">
                <div className="path-card-icon">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="path-card-title">
                    <Link href={`/paths/${path.id}`}>{path.title}</Link>
                  </h3>
                  {path.description && (
                    <p className="path-card-description">{path.description}</p>
                  )}
                </div>
              </div>
              
              <div className="path-card-phases">
                {path.phases.map((phase, i) => (
                  <div key={phase.id} className="path-phase">
                    <div className="phase-header">
                      <span className="phase-number">{i + 1}</span>
                      <div className="phase-info">
                        <span className="phase-title">{phase.title}</span>
                        <span className="phase-items">{phase.items.length} 个学习项</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Link href={`/paths/${path.id}`} className="path-card-link btn btn-secondary btn-sm w-full">
                查看完整路线
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {paths.length === 0 && (
        <div className="empty-state">
          <Target className="w-16 h-16 text-foreground-subtle mb-4" />
          <h3 className="text-lg font-medium mb-2">暂无学习路径</h3>
          <p className="text-foreground-muted">敬请期待更多职业成长路线图</p>
        </div>
      )}
    </div>
  );
}