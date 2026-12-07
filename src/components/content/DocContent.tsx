'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface DocContentProps {
  content: string;
  rawContent: string;
  headings: Array<{ level: number; text: string; id: string }>;
  math?: boolean;
  mermaid?: boolean;
}

export function DocContent({ content, rawContent, headings, math, mermaid }: DocContentProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [mermaidInitialized, setMermaidInitialized] = useState(false);

  // 渲染 Mermaid 图表
  useEffect(() => {
    if (!mermaid || mermaidInitialized) return;

    const initMermaid = async () => {
      try {
        const mermaidModule = await import('mermaid');
        mermaidModule.default.initialize({
          startOnLoad: false,
          theme: 'base',
          themeVariables: {
            primaryColor: 'var(--color-primary)',
            primaryTextColor: 'var(--color-fg)',
            primaryBorderColor: 'var(--color-border)',
            lineColor: 'var(--color-fg-muted)',
            secondaryColor: 'var(--color-bg-muted)',
            tertiaryColor: 'var(--color-bg-elevated)',
            background: 'var(--color-bg)',
            mainBkg: 'var(--color-bg)',
            secondBkg: 'var(--color-bg-muted)',
            tertiaryBkg: 'var(--color-bg-elevated)',
          },
        });

        const elements = contentRef.current?.querySelectorAll('.mermaid');
        if (elements?.length) {
          await mermaidModule.default.run({
            nodes: Array.from(elements),
          });
        }
        setMermaidInitialized(true);
      } catch (error) {
        console.warn('Mermaid initialization failed:', error);
      }
    };

    initMermaid();
  }, [mermaid, mermaidInitialized]);

  // 渲染 KaTeX 数学公式
  useEffect(() => {
    if (!math) return;

    const renderMath = async () => {
      try {
        const katex = await import('katex');
        const elements = contentRef.current?.querySelectorAll('.katex-display, .katex-inline');
        // KaTeX 通常在构建时由 rehype-katex 渲染，这里仅处理客户端动态内容
      } catch (error) {
        console.warn('KaTeX rendering failed:', error);
      }
    };

    renderMath();
  }, [math]);

  // 处理代码块复制功能
  useEffect(() => {
    const codeBlocks = contentRef.current?.querySelectorAll('pre code');
    codeBlocks?.forEach((block) => {
      if (block.parentElement && !block.parentElement.querySelector('.code-copy-btn')) {
        const pre = block.parentElement;
        const btn = document.createElement('button');
        btn.className = 'code-copy-btn';
        btn.textContent = '复制';
        btn.setAttribute('aria-label', '复制代码');
        btn.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(block.textContent || '');
            btn.textContent = '已复制!';
            btn.classList.add('copied');
            setTimeout(() => {
              btn.textContent = '复制';
              btn.classList.remove('copied');
            }, 2000);
          } catch (error) {
            btn.textContent = '失败';
            setTimeout(() => {
              btn.textContent = '复制';
            }, 2000);
          }
        });
        pre.style.position = 'relative';
        pre.appendChild(btn);
      }
    });
  }, [content]);

  return (
    <div
      ref={contentRef}
      className={cn('prose prose-lg max-w-none', 'doc-content')}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}