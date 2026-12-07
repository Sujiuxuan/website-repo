'use client';

import { cn } from '@/lib/utils';
import { GitHub, ExternalLink } from 'lucide-react';

interface EditLinkProps {
  category: string;
  slug: string;
  repoUrl: string;
  className?: string;
}

export function EditLink({ category, slug, repoUrl, className }: EditLinkProps) {
  const editUrl = `${repoUrl}/edit/main/content/docs/${category}/${slug}.mdx`;

  return (
    <a
      href={editUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('edit-link', className)}
    >
      <GitHub className="w-4 h-4" aria-hidden="true" />
      <span>在 GitHub 上编辑此页</span>
      <ExternalLink className="w-3 h-3" aria-hidden="true" />
    </a>
  );
}