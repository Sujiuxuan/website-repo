'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, ChevronDown, FolderOpen, Folder, FileText, BookOpen, GitBranch, Target, Network } from 'lucide-react';
import { cn } from '@/lib/utils';
import { allDocs, allSeries, allPaths, allCategories } from '@/lib/content';

interface NavItem {
  type: 'category' | 'doc' | 'series' | 'path';
  id: string;
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
  children?: NavItem[];
  count?: number;
}

export function Sidebar() {
  const pathname = usePathname();
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigationTree = useMemo(() => buildNavigationTree(), []);

  const toggleSection = (id: string) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(href + '/');
  };

  const isSectionActive = (section: NavItem) => {
    if (isActive(section.href)) return true;
    return section.children?.some((child) => isActive(child.href)) ?? false;
  };

  return (
    <>
      <button
        className="lg:hidden fixed bottom-6 right-6 z-40 p-3 rounded-full bg-primary text-white shadow-lg"
        onClick={() => setMobileOpen(true)}
        aria-label="打开侧边栏"
      >
        <BookOpen className="w-6 h-6" />
      </button>

      {mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'sidebar',
          mobileOpen && 'mobile-open'
        )}
        role="navigation"
        aria-label="文档导航"
      >
        <div className="sidebar-header">
          <h2 className="font-medium text-foreground">文档导航</h2>
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-background-muted"
            onClick={() => setMobileOpen(false)}
            aria-label="关闭侧边栏"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="sidebar-content">
          {navigationTree.map((section) => (
            <SidebarSection
              key={section.id}
              section={section}
              isOpen={!collapsedSections.has(section.id)}
              isActive={isSectionActive(section)}
              onToggle={() => toggleSection(section.id)}
            />
          ))}

          <div className="sidebar-section">
            <h3 className="sidebar-section-title">快捷入口</h3>
            <nav className="space-y-1">
              <Link href="/series" className={cn('sidebar-link', isActive('/series') && 'active')}>
                <GitBranch className="sidebar-icon" />
                <span className="sidebar-label">全部系列</span>
              </Link>
              <Link href="/paths" className={cn('sidebar-link', isActive('/paths') && 'active')}>
                <Target className="sidebar-icon" />
                <span className="sidebar-label">学习路径</span>
              </Link>
              <Link href="/tags" className={cn('sidebar-link', isActive('/tags') && 'active')}>
                <Network className="sidebar-icon" />
                <span className="sidebar-label">标签云</span>
              </Link>
              <Link href="/graph" className={cn('sidebar-link', isActive('/graph') && 'active')}>
                <Network className="sidebar-icon" />
                <span className="sidebar-label">知识图谱</span>
              </Link>
            </nav>
          </div>
        </div>

        <div className="sidebar-footer">
          <p className="text-xs text-foreground-subtle text-center">
            共 {allDocs.length} 篇文档 · {allSeries.length} 个系列 · {allPaths.length} 条路径
          </p>
        </div>
      </aside>
    </>
  );
}

function SidebarSection({
  section,
  isOpen,
  isActive,
  onToggle,
}: {
  section: NavItem;
  isOpen: boolean;
  isActive: boolean;
  onToggle: () => void;
}) {
  const hasChildren = section.children && section.children.length > 0;

  return (
    <div className="sidebar-section">
      {hasChildren ? (
        <button
          className={cn(
            'sidebar-link w-full justify-between',
            isActive && 'active'
          )}
          onClick={onToggle}
          aria-expanded={isOpen}
        >
          <div className="flex items-center gap-3">
            {section.icon && <section.icon className="sidebar-icon" />}
            <span className="sidebar-label">{section.label}</span>
            {section.count && (
              <span className="ml-auto text-xs text-foreground-subtle bg-background-muted px-1.5 py-0.5 rounded-full">
                {section.count}
              </span>
            )}
          </div>
          <ChevronDown
            className={cn('sidebar-chevron', isOpen && 'open')}
            aria-hidden="true"
          />
        </button>
      ) : (
        <Link
          href={section.href}
          className={cn('sidebar-link', isActive && 'active')}
        >
          {section.icon && <section.icon className="sidebar-icon" />}
          <span className="sidebar-label">{section.label}</span>
          {section.count && (
            <span className="ml-auto text-xs text-foreground-subtle bg-background-muted px-1.5 py-0.5 rounded-full">
              {section.count}
            </span>
          )}
        </Link>
      )}

      {hasChildren && (
        <div
          className={cn('sidebar-children', isOpen ? 'open' : 'closed')}
          role="group"
          aria-label={`${section.label} 子菜单`}
        >
          {section.children!.map((child) => (
            <Link
              key={child.id}
              href={child.href}
              className={cn('sidebar-child-link', isActive(child.href) && 'active')}
            >
              {child.icon && <child.icon className="w-4 h-4" />}
              <span>{child.label}</span>
              {child.count && (
                <span className="ml-auto text-xs text-foreground-subtle">
                  {child.count}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function buildNavigationTree(): NavItem[] {
  const categoryMap = new Map<string, NavItem>();

  // 按分类分组文档
  allDocs.forEach((doc) => {
    const cat = doc.category;
    if (!categoryMap.has(cat)) {
      categoryMap.set(cat, {
        type: 'category',
        id: cat,
        label: formatCategoryLabel(cat),
        href: `/categories/${cat}`,
        icon: Folder,
        children: [],
        count: 0,
      });
    }
    const category = categoryMap.get(cat)!;
    category.children!.push({
      type: 'doc',
      id: doc.slug,
      label: doc.title,
      href: `/docs/${cat}/${doc.slug}`,
      icon: FileText,
    });
    category.count!++;
  });

  // 添加系列分组
  const seriesCategory: NavItem = {
    type: 'category',
    id: 'series',
    label: '系列教程',
    href: '/series',
    icon: GitBranch,
    children: allSeries.map((s) => ({
      type: 'series',
      id: s.id,
      label: s.title,
      href: `/series/${s.id}`,
      icon: BookOpen,
      count: s.order.length,
    })),
    count: allSeries.length,
  };

  // 添加学习路径分组
  const pathsCategory: NavItem = {
    type: 'category',
    id: 'paths',
    label: '学习路径',
    href: '/paths',
    icon: Target,
    children: allPaths.map((p) => ({
      type: 'path',
      id: p.id,
      label: p.title,
      href: `/paths/${p.id}`,
      icon: Target,
    })),
    count: allPaths.length,
  };

  // 转换为数组并排序
  const categories = Array.from(categoryMap.values()).sort((a, b) =>
    a.label.localeCompare(b.label, 'zh-CN')
  );

  return [...categories, seriesCategory, pathsCategory];
}

function formatCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    'frontend/react': 'React',
    'frontend/vue': 'Vue',
    'frontend/css': 'CSS',
    'frontend/javascript': 'JavaScript',
    'frontend/typescript': 'TypeScript',
    'frontend/build-tools': '构建工具',
    'frontend/testing': '测试',
    'backend/nodejs': 'Node.js',
    'backend/go': 'Go',
    'backend/python': 'Python',
    'backend/database': '数据库',
    'backend/architecture': '架构设计',
    'devops/docker': 'Docker',
    'devops/kubernetes': 'Kubernetes',
    'devops/ci-cd': 'CI/CD',
    'devops/linux': 'Linux',
    'algorithms/data-structures': '数据结构',
    'algorithms/leetcode': 'LeetCode',
    'algorithms/system-design': '系统设计',
    'tools/git': 'Git',
    'tools/vscode': 'VS Code',
    'tools/productivity': '效率工具',
  };
  return labels[category] || category.split('/').pop() || category;
}