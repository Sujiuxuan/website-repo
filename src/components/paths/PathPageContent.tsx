'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronRight, Target, CheckCircle, Circle, Lock, BookOpen, GitBranch, Clock, ArrowRight } from 'lucide-react';

interface PathPageContentProps {
  path: {
    id: string;
    title: string;
    description?: string;
    cover?: string;
    phases: Array<{
      id: string;
      title: string;
      items: Array<{
        type: 'doc' | 'series' | 'path';
        id: string;
      }>;
    }>;
  };
  allPaths: Array<{ id: string; title: string; phases: Array<{ items: Array<{ type: string; id: string }> }> }>;
}

export function PathPageContent({ path, allPaths }: PathPageContentProps) {
  const [expandedPhases, setExpandedPhases] = useState<Set<string>>(
    new Set(path.phases.map((p) => p.id))
  );

  const totalItems = path.phases.reduce((acc, phase) => acc + phase.items.length, 0);
  const completedItems = 0; // 实际应从 localStorage 读取
  const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  const togglePhase = (phaseId: string) => {
    setExpandedPhases((prev) => {
      const next = new Set(prev);
      if (next.has(phaseId)) next.delete(phaseId);
      else next.add(phaseId);
      return next;
    });
  };

  const isPhaseExpanded = (phaseId: string) => expandedPhases.has(phaseId);

  return (
    <div className="path-page-content">
      {/* Path Header */}
      <header className="path-header">
        {path.cover && (
          <div className="path-cover" style={{ backgroundImage: `url(${path.cover})` }} />
        )}
        <div className="path-header-content">
          <div className="path-meta-badges">
            <span className="badge badge-primary">
              <Target className="w-3 h-3 mr-1" />
              学习路径
            </span>
            <span className="badge badge-outline">
              <Clock className="w-3 h-3 mr-1" />
              {path.phases.length} 个阶段
            </span>
            <span className="badge badge-outline">
              <BookOpen className="w-3 h-3 mr-1" />
              {totalItems} 个学习项
            </span>
          </div>
          <h1 className="path-title">{path.title}</h1>
          {path.description && <p className="path-description">{path.description}</p>}

          {/* Progress Bar */}
          <div className="path-progress" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="学习路径进度">
            <div className="path-progress-bar">
              <div className="path-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="path-progress-stats">
              <span>{completedItems} / {totalItems} 已完成</span>
              <span>{Math.round(progress)}%</span>
            </div>
          </div>

          <div className="path-actions">
            {path.phases[0]?.items[0] && (
              <Link href={`/${path.phases[0].items[0].type === 'doc' ? 'docs' : path.phases[0].items[0].type === 'series' ? 'series' : 'paths'}/${path.phases[0].items[0].id}`} className="btn btn-primary btn-lg">
                <Target className="w-5 h-5" />
                开始学习
              </Link>
            )}
            <Link href="/paths" className="btn btn-secondary btn-lg">
              <ChevronRight className="w-5 h-5" />
              浏览其他路径
            </Link>
          </div>
        </div>
      </header>

      {/* Phases */}
      <section className="path-phases" aria-labelledby="phases-title">
        <h2 id="phases-title" className="phases-title">学习阶段</h2>
        <ol className="phases-list" role="list">
          {path.phases.map((phase, phaseIndex) => (
            <li key={phase.id} className="phase-card card">
              <button
                className="phase-header"
                onClick={() => togglePhase(phase.id)}
                aria-expanded={isPhaseExpanded(phase.id)}
              >
                <div className="phase-header-main">
                  <div className="phase-number">
                    <span className="number-circle">{phaseIndex + 1}</span>
                  </div>
                  <div className="phase-info">
                    <h3 className="phase-title">{phase.title}</h3>
                    <span className="phase-items-count">{phase.items.length} 个学习项</span>
                  </div>
                </div>
                <div className="phase-toggle">
                  {isPhaseExpanded(phase.id) ? (
                    <ChevronDown className="w-5 h-5" />
                  ) : (
                    <ChevronRight className="w-5 h-5" />
                  )}
                </div>
              </button>

              <div
                className={cn('phase-content', isPhaseExpanded(phase.id) ? 'open' : 'closed')}
                role="region"
                aria-label={`${phase.title} 内容`}
              >
                <ol className="phase-items" role="list">
                  {phase.items.map((item, itemIndex) => (
                    <PathItem key={`${item.type}-${item.id}`} item={item} index={itemIndex} />
                  ))}
                </ol>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Related Paths */}
      <section className="related-paths" aria-labelledby="related-paths-title">
        <h2 id="related-paths-title" className="related-paths-title">推荐学习路径</h2>
        <div className="related-paths-grid">
          {allPaths
            .filter((p) => p.id !== path.id)
            .slice(0, 2)
            .map((p) => (
              <Link key={p.id} href={`/paths/${p.id}`} className="related-path-card card">
                <div className="related-path-icon">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="related-path-title">{p.title}</h3>
                <p className="related-path-count">
                  {p.phases.length} 阶段 · {p.phases.reduce((acc, ph) => acc + ph.items.length, 0)} 项
                </p>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}

function PathItem({ item, index }: { item: { type: 'doc' | 'series' | 'path'; id: string }; index: number }) {
  const icons = {
    doc: BookOpen,
    series: GitBranch,
    path: Target,
  };

  const labels = {
    doc: '文档',
    series: '系列',
    path: '路径',
  };

  const Icon = icons[item.type];

  // 实际应根据类型生成正确的链接
  const href = `/${item.type === 'doc' ? 'docs' : item.type}s/${item.id}`;

  return (
    <li className="phase-item">
      <div className="phase-item-indicator">
        <span className={cn('phase-item-circle', index === 0 ? 'first' : '')} />
        <div className="phase-item-line" />
      </div>
      <div className="phase-item-content">
        <div className="phase-item-header">
          <span className="phase-item-type badge badge-outline">
            <Icon className="w-3 h-3 mr-1" />
            {labels[item.type]}
          </span>
          <Link href={href} className="phase-item-title">
            {item.id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
          </Link>
        </div>
        <p className="phase-item-description">
          点击查看详细内容与学习指南
        </p>
      </div>
      <Link href={href} className="phase-item-action btn btn-ghost btn-sm">
        查看
        <ArrowRight className="w-3 h-3" />
      </Link>
    </li>
  );
}