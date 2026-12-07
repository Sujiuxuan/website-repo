'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Metadata } from 'next';
import { cn } from '@/lib/utils';
import { Search, X, Filter, Tag, BookOpen, GitBranch, Clock, ArrowRight, Loader2 } from 'lucide-react';

export const metadata: Metadata = {
  title: '全文搜索',
  description: '搜索文档、系列教程、学习路径、标签等所有内容',
};

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // 初始化 Pagefind
  useEffect(() => {
    const initSearch = async () => {
      try {
        const pagefind = await import('pagefind');
        await pagefind.default.init();
        window.pagefind = pagefind.default;
      } catch (error) {
        console.warn('Pagefind initialization failed:', error);
      }
    };
    initSearch();
  }, []);

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      // 使用 Pagefind 搜索
      if (window.pagefind) {
        const searchResult = await window.pagefind.search(searchQuery, { limit: 20 });
        setResults(searchResult.results || []);
      } else {
        // 降级到本地搜索
        const { searchDocs } = await import('@/lib/content');
        const localResults = searchDocs(searchQuery);
        setResults(localResults.map((doc) => ({
          url: doc.url,
          title: doc.title,
          excerpt: doc.description || '',
          meta: {
            category: doc.category,
            tags: doc.tags,
            readingTime: doc.readingTime,
          },
        })));
      }
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      performSearch(query);
      setShowResults(true);
      setSelectedIndex(0);
    }, 150);

    return () => clearTimeout(debounceTimer);
  }, [query, performSearch]);

  // 键盘导航
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!showResults || results.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (results[selectedIndex]?.url) {
          window.location.href = results[selectedIndex].url;
        }
      } else if (e.key === 'Escape') {
        setShowResults(false);
        inputRef.current?.blur();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showResults, results, selectedIndex]);

  // 点击外部关闭
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (inputRef.current && !inputRef.current.contains(e.target as Node) &&
          resultsRef.current && !resultsRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const clearQuery = () => {
    setQuery('');
    setResults([]);
    setShowResults(false);
    inputRef.current?.focus();
  };

  return (
    <div className="search-page">
      <div className="search-page-header">
        <h1 className="search-page-title">全文搜索</h1>
        <p className="search-page-description">
          搜索文档、系列教程、学习路径、标签等所有内容。支持标题、描述、标签、正文全文检索。
        </p>
      </div>

      <div className="search-page-main">
        <div className="search-input-wrapper-large">
          <div className="search-input-inner">
            <Search className="search-input-icon-large" />
            <input
              ref={inputRef}
              type="search"
              className="search-input-large"
              placeholder="输入关键词搜索... (按 ⌘K 快速聚焦)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setShowResults(true)}
              autoComplete="off"
              aria-label="搜索内容"
              autoFocus
            />
            {query && (
              <button
                className="search-clear-btn"
                onClick={clearQuery}
                aria-label="清空搜索"
              >
                <X className="w-5 h-5" />
              </button>
            )}
            <kbd className="search-shortcut-large">⌘K</kbd>
          </div>
        </div>

        {showResults && (
          <div
            ref={resultsRef}
            className="search-results-panel"
            role="listbox"
            aria-label="搜索结果"
          >
            {loading && (
              <div className="search-loading">
                <Loader2 className="w-6 h-6 animate-spin" />
                <span>搜索中...</span>
              </div>
            )}

            {!loading && query.trim() && results.length === 0 && (
              <div className="search-empty">
                <div className="search-empty-icon">
                  <Filter className="w-12 h-12" />
                </div>
                <h3>未找到相关结果</h3>
                <p>尝试使用不同的关键词，或检查拼写</p>
              </div>
            )}

            {!loading && results.length > 0 && (
              <div className="search-results-list">
                <div className="search-results-header">
                  <span className="search-results-count">
                    找到约 {results.length} 个结果
                  </span>
                </div>
                <ul role="list" className="search-results-items">
                  {results.map((result, index) => (
                    <SearchResultItem
                      key={result.url}
                      result={result}
                      index={index}
                      isSelected={index === selectedIndex}
                      query={query}
                    />
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Search Tips */}
        <div className="search-tips">
          <h3>搜索技巧</h3>
          <ul>
            <li>
              <kbd>React Hooks</kbd> 精确匹配短语
            </li>
            <li>
              <kbd>type:series</kbd> 限定类型 (doc, series, path, tag)
            </li>
            <li>
              <kbd>tag:performance</kbd> 按标签筛选
            </li>
            <li>
              <kbd>category:frontend/react</kbd> 按分类筛选
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function SearchResultItem({
  result,
  index,
  isSelected,
  query,
}: {
  result: any;
  index: number;
  isSelected: boolean;
  query: string;
}) {
  const highlight = (text: string) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
  };

  const getTypeIcon = (meta: any) => {
    if (meta?.type === 'series') return <GitBranch className="w-4 h-4" />;
    if (meta?.type === 'path') return <Target className="w-4 h-4" />;
    return <BookOpen className="w-4 h-4" />;
  };

  return (
    <li
      role="option"
      aria-selected={isSelected}
      className={cn('search-result-item', isSelected && 'selected')}
      onClick={() => result.url && (window.location.href = result.url)}
    >
      <div className="search-result-icon">
        {getTypeIcon(result.meta)}
      </div>
      <div className="search-result-content">
        <div className="search-result-header">
          <a
            href={result.url}
            className="search-result-title"
            dangerouslySetInnerHTML={{ __html: highlight(result.title) }}
            onClick={(e) => e.stopPropagation()}
          />
          {result.meta?.category && (
            <span className="badge badge-outline">
              {result.meta.category.split('/').pop()}
            </span>
          )}
        </div>
        {result.excerpt && (
          <p className="search-result-excerpt" dangerouslySetInnerHTML={{ __html: highlight(result.excerpt) }} />
        )}
        <div className="search-result-meta">
          {result.meta?.readingTime && (
            <span className="search-result-meta-item">
              <Clock className="w-3 h-3" />
              {result.meta.readingTime}
            </span>
          )}
          {result.meta?.tags && result.meta.tags.slice(0, 3).map((tag: string) => (
            <span key={tag} className="badge badge-outline">
              <Tag className="w-3 h-3 mr-1" />
              {tag}
            </span>
          ))}
        </div>
      </div>
      {isSelected && <ArrowRight className="w-5 h-5 text-primary" />}
    </li>
  );
}

// 扩展 Window 接口
declare global {
  interface Window {
    pagefind: any;
  }
}