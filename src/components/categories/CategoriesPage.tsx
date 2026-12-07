'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { FolderOpen, BookOpen, ChevronRight } from 'lucide-react';

interface Category {
  id: string;
  label: string;
  description?: string;
  icon?: string;
  order?: number;
}

interface CategoriesPageProps {
  categories: Category[];
}

export function CategoriesPage({ categories }: CategoriesPageProps) {
  // 按大分类分组 (frontend, backend, devops, algorithms, tools)
  const grouped = categories.reduce((acc, cat) => {
    const topLevel = cat.id.split('/')[0];
    if (!acc[topLevel]) acc[topLevel] = [];
    acc[topLevel].push(cat);
    return acc;
  }, {} as Record<string, Category[]>);

  const topLevelOrder = ['frontend', 'backend', 'devops', 'algorithms', 'tools'];
  const topLevelLabels: Record<string, string> = {
    frontend: '前端开发',
    backend: '后端开发',
    devops: 'DevOps 与运维',
    algorithms: '算法与数据结构',
    tools: '工具与效率',
  };

  const topLevelIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    frontend: BookOpen,
    backend: FolderOpen,
    devops: FolderOpen,
    algorithms: FolderOpen,
    tools: FolderOpen,
  };

  return (
    <div className="categories-page">
      <header className="page-header">
        <h1 className="page-title">分类目录</h1>
        <p className="page-description">
          按技术领域分类浏览，构建系统化知识体系
        </p>
        <div className="page-stats">
          <span>{categories.length} 个分类</span>
        </div>
      </header>

      <div className="categories-content">
        {topLevelOrder.map((topLevel) => {
          const cats = grouped[topLevel];
          if (!cats || cats.length === 0) return null;
          
          const Icon = topLevelIcons[topLevel] || FolderOpen;
          
          return (
            <section key={topLevel} className="category-group">
              <header className="category-group-header">
                <div className="category-group-icon">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="category-group-title">{topLevelLabels[topLevel] || topLevel}</h2>
                  <p className="category-group-count">{cats.length} 个子分类</p>
                </div>
                <ChevronRight className="w-5 h-5 text-foreground-subtle" />
              </header>
              
              <div className="category-cards">
                {cats
                  .sort((a, b) => (a.order || 99) - (b.order || 99))
                  .map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/categories/${cat.id}`}
                      className="category-card card"
                    >
                      <div className="category-card-icon">
                        {cat.icon || <BookOpen className="w-5 h-5" />}
                      </div>
                      <div className="category-card-content">
                        <h3 className="category-card-title">{cat.label}</h3>
                        {cat.description && (
                          <p className="category-card-description">{cat.description}</p>
                        )}
                      </div>
                      <ChevronRight className="w-5 h-5 text-foreground-subtle" />
                    </Link>
                  ))}
              </div>
            </section>
          );
        })}
      </div>

      {categories.length === 0 && (
        <div className="empty-state">
          <FolderOpen className="w-16 h-16 text-foreground-subtle mb-4" />
          <h3 className="text-lg font-medium mb-2">暂无分类</h3>
          <p className="text-foreground-muted">敬请期待更多技术分类内容</p>
        </div>
      )}
    </div>
  );
}