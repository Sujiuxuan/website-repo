'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  if (items.length === 0) return null;

  return (
    <nav
      className={cn('breadcrumb', className)}
      aria-label="面包屑导航"
    >
      <ol className="breadcrumb-list" role="list">
        {items.map((item, index) => (
          <li key={item.href} className="breadcrumb-item">
            {index > 0 && (
              <ChevronRight
                className="breadcrumb-separator"
                aria-hidden="true"
                width={16}
                height={16}
              />
            )}
            {index === items.length - 1 ? (
              <span
                className="breadcrumb-current"
                aria-current="page"
              >
                {item.label}
              </span>
            ) : (
              <Link href={item.href} className="breadcrumb-link">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}