'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, BookOpen, CheckCircle, Clock } from 'lucide-react';

interface SeriesNavProps {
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
  currentSlug: string;
  allDocs: Array<{ slug: string; title: string; url: string }>;
}

export function SeriesNav({ series, currentSlug, allDocs }: SeriesNavProps) {
  const currentIndex = series.order.findIndex((slug) => slug === currentSlug);
  if (currentIndex === -1) return null;

  const total = series.order.length;
  const progress = ((currentIndex + 1) / total) * 100;

  const prevSlug = currentIndex > 0 ? series.order[currentIndex - 1] : null;
  const nextSlug = currentIndex < total - 1 ? series.order[currentIndex + 1] : null;

  const prevDoc = prevSlug ? allDocs.find((d) => d.slug === prevSlug) : null;
  const nextDoc = nextSlug ? allDocs.find((d) => d.slug === nextSlug) : null;

  const completedCount = currentIndex; // 简化：当前之前的都视为已完成

  return (
    <nav className="series-nav-header" aria-label={`系列教程：${series.title}`}>
      <Link href={`/series/${series.id}`} className="series-nav-link">
        <div className="series-nav-header-main">
          <div className="series-nav-icon">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="series-nav-info">
            <span className="series-nav-label">系列教程</span>
            <span className="series-nav-title">{series.title}</span>
          </div>
        </div>
        <div className="series-nav-progress">
          <div className="series-nav-progress-bar" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="系列进度">
            <div
              className="series-nav-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="series-nav-progress-text">
            {currentIndex + 1} / {total} ({completedCount} 已完成)
          </span>
        </div>
      </Link>

      <div className="series-nav-actions">
        {prevDoc && (
          <Link href={prevDoc.url} className="series-nav-action prev">
            <ChevronLeft className="w-4 h-4" />
            <span>
              <span className="series-nav-action-label">上一篇</span>
              <span className="series-nav-action-title">{prevDoc.title}</span>
            </span>
          </Link>
        )}

        <Link href={`/series/${series.id}`} className="series-nav-action overview">
          <BookOpen className="w-4 h-4" />
          <span>系列概览</span>
        </Link>

        {nextDoc && (
          <Link href={nextDoc.url} className="series-nav-action next">
            <span>
              <span className="series-nav-action-label">下一篇</span>
              <span className="series-nav-action-title">{nextDoc.title}</span>
            </span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </nav>
  );
}