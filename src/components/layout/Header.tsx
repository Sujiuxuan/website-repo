'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sun, Moon, Search, Github, LayoutDashboard, BookOpen, GitBranch, Network } from 'lucide-react';
import { useTheme } from '@/lib/theme';
import { cn } from '@/lib/utils';

export function Header() {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLHeaderElement>(null);

  // 检测滚动
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 关闭移动端菜单当路由变化
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // 处理键盘快捷键 Cmd/Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigation = [
    { href: '/', label: '首页', icon: LayoutDashboard },
    { href: '/docs', label: '文档', icon: BookOpen },
    { href: '/series', label: '系列', icon: GitBranch },
    { href: '/paths', label: '学习路径', icon: Network },
    { href: '/graph', label: '知识图谱', icon: Network },
  ];

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          'header',
          scrolled && 'shadow-md',
          mobileMenuOpen && 'lg:static'
        )}
      >
        <div className="header-content">
          {/* Left: Logo + Mobile Menu + Desktop Navigation */}
          <div className="header-left">
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <Link href="/" className="header-logo" aria-label="寻梦人 - 首页">
              <BookOpen className="w-6 h-6 text-primary" />
              <span className="hidden sm:block">寻梦人</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1" aria-label="主导航">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'header-action px-3 py-2 rounded-md text-sm font-medium transition-colors',
                      isActive
                        ? 'text-primary bg-primary-muted'
                        : 'text-foreground-muted hover:text-foreground hover:bg-background-muted'
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <Icon className="w-4 h-4 mr-1.5" aria-hidden="true" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Center: Search (Desktop) */}
          <div className="header-center">
            <button
              className="w-full header-action px-4 py-2.5 rounded-lg text-left gap-2 justify-start"
              onClick={() => setSearchOpen(true)}
              aria-label="搜索 (⌘K)"
            >
              <Search className="w-4 h-4 text-foreground-subtle" aria-hidden="true" />
              <span className="text-sm text-foreground-muted">搜索文档、系列、笔记...</span>
              <kbd className="search-shortcut">⌘K</kbd>
            </button>
          </div>

          {/* Right: Theme Toggle, GitHub, Search (Mobile) */}
          <div className="header-right">
            {/* Theme Toggle */}
            <button
              className="theme-toggle header-action"
              onClick={toggleTheme}
              aria-label={`当前: ${theme === 'system' ? '跟随系统' : theme === 'dark' ? '深色' : '浅色'}，点击切换`}
              title={`当前: ${theme === 'system' ? '跟随系统' : theme === 'dark' ? '深色' : '浅色'}，点击切换`}
            >
              <Sun className="theme-toggle-icon moon" aria-hidden="true" />
              <Moon className="theme-toggle-icon sun" aria-hidden="true" />
            </button>

            {/* GitHub Link */}
            <a
              href="https://github.com/xunmeng/xun-meng-ren-react"
              target="_blank"
              rel="noopener noreferrer"
              className="header-action"
              aria-label="GitHub 仓库"
            >
              <Github className="w-5 h-5" aria-hidden="true" />
            </a>

            {/* Mobile Search Button */}
            <button
              className="header-action lg:hidden"
              onClick={() => setSearchOpen(true)}
              aria-label="搜索 (⌘K)"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <>
            <div
              className="sidebar-overlay"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <aside className="sidebar mobile-open" role="navigation" aria-label="移动端导航">
              <div className="sidebar-header">
                <span className="font-medium">导航菜单</span>
                <button
                  className="p-2 rounded-lg hover:bg-background-muted"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="关闭菜单"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="sidebar-content">
                <nav className="space-y-1">
                  {navigation.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          'sidebar-link',
                          isActive && 'active'
                        )}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        <Icon className="sidebar-icon" aria-hidden="true" />
                        <span className="sidebar-label">{item.label}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </aside>
          </>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <SearchModal onClose={() => setSearchOpen(false)} />
      )}
    </>
  );
}

/* Search Modal Component */
function SearchModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="search-modal" role="dialog" aria-modal="true" aria-label="搜索">
      <div className="search-modal-backdrop" onClick={handleBackdropClick} />
      <div className="search-modal-content">
        <div className="search-input-wrapper">
          <Search className="search-input-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            className="search-input"
            placeholder="搜索文档、系列、笔记、标签..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
            aria-label="搜索内容"
          />
          <kbd className="search-shortcut">Esc 关闭</kbd>
        </div>
        <div className="search-results">
          {query.trim() ? (
            <SearchResults query={query} />
          ) : (
            <div className="search-empty">
              <p>输入关键词开始搜索</p>
              <p className="text-xs mt-1">支持标题、标签、分类、内容全文搜索</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* Search Results Component (简化版，实际应接入 Pagefind) */
function SearchResults({ query }: { query: string }) {
  // TODO: 接入 Pagefind 搜索结果
  return (
    <div className="p-4 text-center text-foreground-muted">
      <p>搜索功能开发中...</p>
      <p className="text-xs mt-1">查询: "{query}"</p>
    </div>
  );
}