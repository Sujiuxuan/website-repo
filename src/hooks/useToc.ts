'use client';

import { useEffect, useState, useRef, useCallback } from 'react';

interface Heading {
  level: number;
  text: string;
  id: string;
}

/**
 * 目录 Hook：监听滚动，高亮当前标题
 */
export function useToc(headings: Heading[]) {
  const [activeId, setActiveId] = useState<string>('');
  const observerRef = useRef<IntersectionObserver | null>(null);

  // 过滤有效标题 (h2-h4)
  const validHeadings = headings.filter((h) => h.level >= 2 && h.level <= 4);

  // 设置 IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // 找到最接近视口顶部的可见标题
        const visibleEntries = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        
        if (visibleEntries.length > 0) {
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
      history.replaceState(null, '', `#${id}`);
    }
  }, []);

  return { activeId, handleClick, validHeadings };
}