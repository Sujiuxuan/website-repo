'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface Heading {
  level: number;
  text: string;
  id: string;
}

interface TOCProps {
  headings: Heading[];
  className?: string;
}

export function TOC({ headings, className }: TOCProps) {
  const [activeId, setActiveId] = useState<string>('');
  const observerRef = useRef<IntersectionObserver | null>(null);
  const tocRef = useRef<HTMLDivElement>(null);

  // 过滤有效标题 (h2-h4)
  const validHeadings = headings.filter((h) => h.level >= 2 && h.level <= 4);

  if (validHeadings.length === 0) return null;

  // 设置 IntersectionObserver 监听滚动
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-100px 0px -66% 0px',
        threshold: [0, 0.5, 1],
      }
    );

    validHeadings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) observer.observe(element);
    });

    observerRef.current = observer;
    return () => observer.disconnect();
  }, [validHeadings]);

  // 点击标题平滑滚动
  const handleClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
      // 更新 URL hash 不触发滚动
      history.replaceState(null, '', `#${id}`);
    }
  }, []);

  // 滚动到当前激活项
  const activeElementRef = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (activeElementRef.current && tocRef.current) {
      activeElementRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeId]);

  return (
    <nav
      ref={tocRef}
      className={cn('toc', className)}
      aria-label="文章目录"
    >
      <div className="toc-header">
        <h3 className="font-semibold text-foreground mb-3">目录</h3>
      </div>
      <ul className="toc-list" role="list">
        {renderTocItems(validHeadings, 0)}
      </ul>
    </nav>
  );

  function renderTocItems(items: Heading[], depth: number): React.ReactNode {
    if (items.length === 0) return null;

    return (
      <ul className={cn('toc-sublist', depth === 0 && 'toc-list')}>
        {items.map((heading, index) => {
          const isLast = index === items.length - 1;
          const nextHeading = items[index + 1];
          const children = nextHeading && nextHeading.level > heading.level
            ? items.slice(index + 1).takeWhile((h) => h.level > heading.level)
            : [];

          return (
            <li key={heading.id} className="toc-item">
              <a
                ref={activeId === heading.id ? activeElementRef : undefined}
                href={`#${heading.id}`}
                onClick={(e) => handleClick(e, heading.id)}
                className={cn('toc-link', activeId === heading.id && 'active')}
                aria-current={activeId === heading.id ? 'location' : undefined}
              >
                {heading.text}
              </a>
              {children.length > 0 && (
                <ul className="toc-sublist">
                  {renderTocItems(children, depth + 1)}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    );
  }
}

// Helper for takeWhile
Array.prototype.takeWhile = function<T>(predicate: (value: T, index: number, array: T[]) => boolean): T[] {
  const result: T[] = [];
  for (let i = 0; i < this.length; i++) {
    if (predicate(this[i], i, this)) {
      result.push(this[i]);
    } else {
      break;
    }
  }
  return result;
};