'use client';

import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
  className?: string;
}

export function Pagination({ currentPage, totalPages, baseUrl, className }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <nav className={cn('pagination', className)} aria-label="分页导航">
      <a
        href={`${baseUrl}?page=${currentPage - 1}`}
        className={cn('pagination-btn', currentPage === 1 && 'disabled')}
        aria-disabled={currentPage === 1}
        aria-label="上一页"
      >
        <ChevronLeft className="w-4 h-4" />
      </a>

      {pages.map((page, index) => (
        <a
          key={page}
          href={`${baseUrl}?page=${page}`}
          className={cn('pagination-btn', page === currentPage && 'active')}
          aria-current={page === currentPage ? 'page' : undefined}
          aria-label={`第 ${page} 页`}
        >
          {page === '...' ? (
            <span className="pagination-ellipsis" aria-hidden="true">...</span>
          ) : (
            page
          )}
        </a>
      ))}

      <a
        href={`${baseUrl}?page=${currentPage + 1}`}
        className={cn('pagination-btn', currentPage === totalPages && 'disabled')}
        aria-disabled={currentPage === totalPages}
        aria-label="下一页"
      >
        <ChevronRight className="w-4 h-4" />
      </a>
    </nav>
  );
}

function getPageNumbers(current: number, total: number): (number | '...')[] {
  const pages: (number | '...')[] = [];
  const delta = 2; // 当前页前后显示的页数

  if (total <= 7) {
    // 总页数少，全部显示
    for (let i = 1; i <= total; i++) pages.push(i);
    return pages;
  }

  pages.push(1);

  let start = Math.max(2, current - delta);
  let end = Math.min(total - 1, current + delta);

  if (start > 2) pages.push('...');

  for (let i = start; i <= end; i++) pages.push(i);

  if (end < total - 1) pages.push('...');

  pages.push(total);

  return pages;
}