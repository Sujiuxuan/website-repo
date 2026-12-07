'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface Heading {
  level: number;
  text: string;
  id: string;
}

interface DocTOCProps {
  headings: Heading[];
  className?: string;
}

export function DocTOC({ headings, className }: DocTOCProps) {
  const [activeId, setActiveId] = useState<string>('');
  const observerRef = useRef<IntersectionObserver | null>(null);
  const tocRef = useRef<HTMLDivElement>(null);
  const activeElementRef = useRef<HTMLAnchorElement>(null);

  // 过滤有效标题 (h2-h4)
  const validHeadings = headings.filter((h) => h.level >= 2 && h.level <= 4);

  if (validHeadings.length === 0) return null;

  // 设置 IntersectionObserver 监听滚动
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // 找到最接近视口顶部的标题
        const visibleEntries = entries.filter((e) => e.isIntersecting);
        if (visibleEntries.length > 0) {
          // 取第一个（最接近顶部的）
          setActiveId(visibleEntries[0].target.id);
        }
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
  useEffect(() => {
    if (activeElementRef.current && tocRef.current) {
      activeElementRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeId]);

  // 构建嵌套结构
  const buildNestedHeadings = (items: Heading[]): Array<Heading & { children: Heading[] }> => {
    const result: Array<Heading & { children: Heading[] }> = [];
    const stack: Array<{ level: number; children: Array<Heading & { children: Heading[] }> }> = [
      { level: 1, children: result },
    ];

    for (const heading of items) {
      const node = { ...heading, children: [] as Array<Heading & { children: Heading[] }> };

      // 找到合适的父级
      while (stack.length > 0 && stack[stack.length - 1].level >= heading.level) {
        stack.pop();
      }

      stack[stack.length - 1].children.push(node);
      stack.push({ level: heading.level, children: node.children });
    }

    return result;
  };

  const nestedHeadings = buildNestedHeadings(validHeadings);

  const renderTocItems = (items: Array<Heading & { children: Heading[] }>): React.ReactNode => {
    if (items.length === 0) return null;

    return (
      <ul className="toc-list" role="list">
        {items.map((heading) => (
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
            {heading.children.length > 0 && (
              <ul className="toc-sublist">
                {renderTocItems(heading.children)}
              </ul>
            )}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <nav
      ref={tocRef}
      className={cn('toc', className)}
      aria-label="文章目录"
    >
      <div className="toc-header">
        <h3 className="font-semibold text-foreground mb-3">目录</h3>
      </div>
      <div className="toc-content">
        {renderTocItems(nestedHeadings)}
      </div>
    </nav>
  );
}