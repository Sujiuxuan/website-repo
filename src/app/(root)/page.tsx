import Link from 'next/link';
import { BookOpen, GitBranch, Target, Network, Zap, Shield, Code, Terminal, Users } from 'lucide-react';
import { getAllDocs, getAllSeries, getAllPaths, getAllTagsWithCount } from '@/lib/content';
import { formatDate, cn } from '@/lib/utils';

const features = [
  {
    icon: BookOpen,
    title: '系统化文档',
    desc: '涵盖前端、后端、DevOps、算法等核心技术栈，从入门到进阶的完整教程体系',
    href: '/docs',
  },
  {
    icon: GitBranch,
    title: '系列化教程',
    desc: '按主题组织的系列课程，循序渐进，每个系列包含完整的学习路径与实战项目',
    href: '/series',
  },
  {
    icon: Target,
    title: '成长路线图',
    desc: '前端、后端、全栈三大职业路线，分阶段规划，明确学习目标与里程碑',
    href: '/paths',
  },
  {
    icon: Network,
    title: '知识图谱',
    desc: '可视化知识关联网络，发现技术点之间的隐性联系，构建立体知识体系',
    href: '/graph',
  },
  {
    icon: Zap,
    title: '极速搜索',
    desc: '基于 Pagefind 的纯静态全文搜索，毫秒级响应，支持离线使用',
    href: '/search',
  },
  {
    icon: Shield,
    title: '内容版本化',
    desc: '所有内容基于 Git 管理，支持 PR 协作、历史回溯、多版本维护',
    href: 'https://github.com/xunmeng/xun-meng-ren-react',
    external: true,
  },
];

const stats = [
  { value: '50+', label: '高质量文档' },
  { value: '8+', label: '系列教程' },
  { value: '3', label: '职业成长路线' },
  { value: '100%', label: '开源免费' },
];

export default function HomePage() {
  const docs = getAllDocs();
  const series = getAllSeries();
  const paths = getAllPaths();
  const tags = getAllTagsWithCount().slice(0, 12);

  const recentDocs = docs.slice(0, 6);
  const featuredSeries = series.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <h1 id="hero-title" className="hero-title">
            寻梦人 <span className="text-primary">·</span> IT 学习笔记与实战指南
          </h1>
          <p className="hero-description">
            专注前端、后端、DevOps、算法等技术领域的系统性学习资料站。
            基于 Git 版本控制，支持系列化教程、成长路线图、知识图谱可视化。
          </p>
          <div className="hero-actions">
            <Link href="/docs/getting-started" className="btn btn-primary btn-lg">
              <BookOpen className="w-5 h-5" />
              开始学习
            </Link>
            <Link href="/series" className="btn btn-secondary btn-lg">
              <GitBranch className="w-5 h-5" />
              浏览系列
            </Link>
            <a
              href="https://github.com/xunmeng/xun-meng-ren-react"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-lg"
            >
              <Code className="w-5 h-5" />
              查看源码
            </a>
          </div>
          <div className="hero-stats" role="list" aria-label="站点统计">
            {stats.map((stat, i) => (
              <div key={i} className="stat-item" role="listitem">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="code-preview">
            <div className="code-preview-header">
              <div className="code-preview-dots">
                <span className="dot error" />
                <span className="dot warning" />
                <span className="dot success" />
              </div>
              <span className="code-preview-filename">learning-path.ts</span>
            </div>
            <pre className="code-preview-content"><code>{`const learningPath = {
  frontend: [
    "HTML/CSS/JS 基础",
    "TypeScript 类型系统",
    "React/Vue 框架进阶",
    "工程化与性能优化",
    "架构设计与微前端"
  ],
  backend: [
    "Go/Node.js 核心",
    "数据库设计与优化",
    "分布式系统原理",
    "微服务架构落地",
    "可观测性建设"
  ],
  mindset: [
    "持续学习 · 深度思考",
    "开源贡献 · 技术分享",
    "解决问题 · 创造价值"
  ]
};`}</code></pre>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" aria-labelledby="features-title">
        <div className="section-header">
          <h2 id="features-title" className="section-title">核心特性</h2>
          <p className="section-description">为开发者成长设计的现代化学习平台</p>
        </div>
        <div className="features-grid" role="list">
          {features.map((feature, i) => (
            <article key={i} className="feature-card card" role="listitem">
              <div className="feature-icon">
                <feature.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.desc}</p>
              <Link
                href={feature.href}
                className="feature-link"
                target={feature.external ? '_blank' : undefined}
                rel={feature.external ? 'noopener noreferrer' : undefined}
              >
                了解更多
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Series */}
      <section className="series-section" aria-labelledby="series-title">
        <div className="section-header">
          <div>
            <h2 id="series-title" className="section-title">精选系列教程</h2>
            <p className="section-description">系统化的学习路径，从入门到实战</p>
          </div>
          <Link href="/series" className="btn btn-ghost">
            查看全部系列
            <GitBranch className="w-4 h-4" />
          </Link>
        </div>
        <div className="series-grid" role="list">
          {featuredSeries.map((s) => (
            <article key={s.id} className="series-card card" role="listitem">
              {s.cover && (
                <div className="series-cover">
                  <img src={s.cover} alt="" loading="lazy" />
                </div>
              )}
              <div className="series-content">
                <div className="series-meta">
                  <span className="badge badge-primary">{s.meta?.difficulty || 'beginner'}</span>
                  <span className="badge badge-outline">{s.meta?.estimatedHours}h</span>
                </div>
                <h3 className="series-title">
                  <Link href={`/series/${s.id}`}>{s.title}</Link>
                </h3>
                <p className="series-description">{s.description}</p>
                <div className="series-footer">
                  <span className="series-count">{s.order.length} 篇文档</span>
                  <Link href={`/series/${s.id}`} className="series-link">
                    开始学习 →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Learning Paths */}
      <section className="paths-section" aria-labelledby="paths-title">
        <div className="section-header">
          <h2 id="paths-title" className="section-title">职业成长路线图</h2>
          <p className="section-description">明确的阶段目标，避免迷茫与绕路</p>
        </div>
        <div className="paths-grid" role="list">
          {paths.map((path) => (
            <article key={path.id} className="path-card card" role="listitem">
              <div className="path-header">
                <div className="path-icon">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="path-title">
                    <Link href={`/paths/${path.id}`}>{path.title}</Link>
                  </h3>
                  <p className="path-description">{path.description}</p>
                </div>
              </div>
              <div className="path-phases">
                {path.phases.map((phase, i) => (
                  <div key={phase.id} className="path-phase">
                    <span className="phase-number">{i + 1}</span>
                    <div className="phase-info">
                      <span className="phase-title">{phase.title}</span>
                      <span className="phase-items">{phase.items.length} 个学习项</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link href={`/paths/${path.id}`} className="path-link btn btn-secondary btn-sm w-full">
                查看完整路线
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Popular Tags */}
      <section className="tags-section" aria-labelledby="tags-title">
        <div className="section-header">
          <h2 id="tags-title" className="section-title">热门技术标签</h2>
          <p className="section-description">快速定位感兴趣的技术领域</p>
        </div>
        <div className="tags-cloud" role="list">
          {tags.map((tag) => (
            <Link
              key={tag.tag}
              href={`/tags/${tag.tag}`}
              className="tag-link badge badge-outline"
              role="listitem"
            >
              {tag.tag}
              <span className="tag-count ml-1">{tag.count}</span>
            </Link>
          ))}
        </div>
        <Link href="/tags" className="btn btn-ghost mt-6">
          查看所有标签 ({tags.length}+)
          <Network className="w-4 h-4" />
        </Link>
      </section>

      {/* Latest Updates */}
      <section className="latest-section" aria-labelledby="latest-title">
        <div className="section-header">
          <div>
            <h2 id="latest-title" className="section-title">最新更新</h2>
            <p className="section-description">持续迭代的技术内容</p>
          </div>
          <Link href="/docs" className="btn btn-ghost">
            查看所有文档
            <BookOpen className="w-4 h-4" />
          </Link>
        </div>
        <div className="latest-grid" role="list">
          {recentDocs.map((doc) => (
            <article key={doc.slug} className="latest-card card" role="listitem">
              <div className="latest-meta">
                <span className="badge badge-primary">{doc.category.split('/').pop()}</span>
                <time className="latest-date" dateTime={doc.date || ''}>
                  {doc.date ? formatDate(doc.date) : ''}
                </time>
              </div>
              <h3 className="latest-title">
                <Link href={doc.url}>{doc.title}</Link>
              </h3>
              <p className="latest-description">{doc.description}</p>
              <div className="latest-footer">
                <div className="latest-tags">
                  {doc.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="badge badge-outline">{tag}</span>
                  ))}
                </div>
                <Link href={doc.url} className="latest-read-more">
                  阅读全文 →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" aria-labelledby="cta-title">
        <div className="cta-card card">
          <h2 id="cta-title" className="cta-title">开始你的技术成长之旅</h2>
          <p className="cta-description">
            加入数千名开发者，系统化提升技术能力，构建核心竞争力
          </p>
          <div className="cta-actions">
            <Link href="/paths/frontend-engineer" className="btn btn-primary btn-lg">
              <Target className="w-5 h-5" />
              选择学习路线
            </Link>
            <Link href="/series" className="btn btn-secondary btn-lg">
              <GitBranch className="w-5 h-5" />
              浏览系列教程
            </Link>
          </div>
          <p className="cta-note">
            完全开源 · 免费永久 · 社区驱动
            <a href="https://github.com/xunmeng/xun-meng-ren-react" target="_blank" rel="noopener noreferrer" className="underline">
              参与贡献
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}