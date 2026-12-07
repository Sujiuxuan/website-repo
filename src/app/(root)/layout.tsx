import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Providers } from './providers';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Footer } from '@/components/layout/Footer';
import { ReadingProgress } from '@/components/layout/ReadingProgress';
import '@/styles/globals.css';

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: '寻梦人 · IT 学习笔记与实战指南',
    template: '%s | 寻梦人',
  },
  description: '专注前端、后端、DevOps、算法等技术领域的系统性学习资料站。提供 React、Vue、TypeScript、Docker、Kubernetes、LeetCode 等高质量教程与最佳实践。',
  keywords: ['React', 'Vue', 'TypeScript', 'Docker', 'Kubernetes', 'LeetCode', '前端', '后端', 'DevOps', '算法', '教程', '学习路径'],
  authors: [{ name: '寻梦人', url: 'https://github.com/xunmeng' }],
  creator: '寻梦人',
  publisher: '寻梦人',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://xunmeng.dev'),
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://xunmeng.dev',
    siteName: '寻梦人',
    title: '寻梦人 · IT 学习笔记与实战指南',
    description: '专注前端、后端、DevOps、算法等技术领域的系统性学习资料站',
    images: [
      {
        url: '/og-default.jpg',
        width: 1200,
        height: 630,
        alt: '寻梦人 - IT 学习笔记与实战指南',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '寻梦人 · IT 学习笔记与实战指南',
    description: '专注前端、后端、DevOps、算法等技术领域的系统性学习资料站',
    images: ['/og-default.jpg'],
    creator: '@xunmeng',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        {/* 防止主题闪烁的内联脚本 */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('xunmeng-theme');
                  var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var resolved = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;
                  if (resolved) {
                    document.documentElement.setAttribute('data-theme', resolved);
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
        data-theme="system"
      >
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-background focus:text-foreground"
          >
            跳转到主要内容
          </a>

          <Header />

          <div className="layout-wrapper">
            <Sidebar />

            <main
              id="main-content"
              className="main-content"
              role="main"
              tabIndex={-1}
            >
              {children}
            </main>

            <Footer />
          </div>

          <ReadingProgress />
        </Providers>
      </body>
    </html>
  );
}