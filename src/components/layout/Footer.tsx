import Link from 'next/link';
import { Github, Twitter, Rss, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-content">
        <div className="footer-brand">
          <Link href="/" className="flex items-center gap-2 font-semibold text-foreground">
            <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
            <span>寻梦人</span>
          </Link>
          <p className="text-sm text-foreground-muted mt-1 max-w-xs">
            专注 IT 技术成长的学习笔记与实战指南
          </p>
        </div>

        <nav className="footer-links" aria-label="友情链接">
          <a
            href="https://github.com/xunmeng/xun-meng-ren-react"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link flex items-center gap-1"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href="https://twitter.com/xunmeng"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link flex items-center gap-1"
            aria-label="Twitter"
          >
            <Twitter className="w-4 h-4" />
            <span>Twitter</span>
          </a>
          <a
            href="/feed.xml"
            className="footer-link flex items-center gap-1"
            aria-label="RSS 订阅"
          >
            <Rss className="w-4 h-4" />
            <span>RSS</span>
          </a>
          <a
            href="mailto:hello@xunmeng.dev"
            className="footer-link flex items-center gap-1"
            aria-label="联系我们"
          >
            <Mail className="w-4 h-4" />
            <span>联系</span>
          </a>
        </nav>
      </div>

      <div className="mt-6 pt-6 border-t border-border text-center text-sm text-foreground-subtle">
        <p>
          © {currentYear} 寻梦人 · 基于 Next.js + TypeScript + Tailwind CSS 构建
        </p>
        <p className="mt-1">
          内容采用 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">CC BY-NC-SA 4.0</a> 许可
        </p>
      </div>
    </footer>
  );
}