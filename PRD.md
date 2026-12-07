# 静态IT学习资料网站 - 产品需求文档 (PRD)

> **项目代号**：xun-meng-ren-react  
> **版本**：v1.0  
> **创建日期**：2026-12-07  
> **技术栈**：React 18 + Next.js 14 (App Router) + TypeScript + Tailwind CSS  
> **部署方案**：Trae IDE / Qoder 内置一键部署插件  
> **内容同步**：GitHub Actions 自动化工作流

---

## 1. 项目概述

### 1.1 核心目标
构建一个**高性能、易维护、可扩展**的静态IT学习资料网站，支持：
- 📚 **混合内容形态**：技术文档、教程、笔记、面试题库、学习路径
- 🔄 **GitHub 为中心的内容管理**：MD 文件版本控制 + Actions 自动部署
- 🎨 **极简技术风设计**：参考 Vercel/Next.js/Docusaurus，专注阅读体验
- 🔍 **多维度内容组织**：分类+标签+系列+学习路径+知识图谱并存

### 1.2 目标用户
- 自学成才的前端/全栈工程师
- 想要系统化学习路径的转行者
- 需要快速查阅的在职开发者
- 知识管理爱好者（Obsidian/Notion 用户）

### 1.3 核心价值主张
| 维度 | 传统方案 | 本项目优势 |
|------|---------|-----------|
| 写作体验 | CMS 后台 / 本地编辑器 | **VS Code + Git 工作流**，原生 Markdown |
| 版本控制 | 无 / 数据库回滚 | **Git 原子提交**，PR Review 机制 |
| 部署运维 | 服务器维护 / 手动构建 | **零运维**，推即上线 |
| 扩展性 | 插件系统耦合 | **React 组件化**，按需引入 |
| 数据所有权 | 平台锁定 | **文件即数据**，随时迁移 |

---

## 2. 功能需求规格

### 2.1 核心阅读体验 (P0 - 必须有)

| 功能点 | 验收标准 | 优先级 |
|--------|---------|--------|
| **响应式布局** | 320px-1920px 无横向滚动，侧边栏自适应折叠 | P0 |
| **代码高亮** | Shiki 双主题(浅/深)，行号、复制、语言标签、行高亮 | P0 |
| **目录导航** | 右侧浮动 TOC，滚动高亮当前标题，移动端抽屉 | P0 |
| **主题切换** | 浅/深/跟随系统，localStorage 持久化，无闪烁 | P0 |
| **阅读进度** | 顶部进度条 + 滚动位置恢复 (History API) | P0 |
| **内容加密** | Front Matter `password` 字段，客户端 AES 加密 | P1 |
| **打印/导出** | `@media print` 样式优化，支持 PDF 导出 | P2 |

### 2.2 内容管理系统 (P0 - 核心差异化)

#### 2.2.1 文件规范
```
content/
├── docs/           # 技术文档/教程
│   ├── frontend/
│   │   ├── react/
│   │   │   ├── 01-getting-started.md
│   │   │   └── 02-hooks-deep-dive.md
│   │   └── vue/
│   ├── backend/
│   └── devops/
├── notes/          # 碎片化笔记
│   ├── interview/
│   └── pitfalls/
├── paths/          # 学习路径 (JSON)
│   └── frontend-engineer.json
├── series/         # 系列元数据
│   └── react-practical.json
└── meta/           # 全局配置
    ├── categories.json
    ├── tags.json
    └── authors.json
```

#### 2.2.2 Front Matter 规范
```yaml
---
# 必填
title: "React Hooks 深度解析"
slug: "react-hooks-deep-dive"
category: "frontend/react"
tags: ["hooks", "performance", "best-practice"]
series: "react-practical"        # 可选：系列 ID
order: 2                         # 系列内排序
path: "frontend-engineer"        # 可选：所属学习路径
pathOrder: 5                     # 路径内顺序

# 可选增强
description: "SEO description & 卡片摘要"
cover: "/covers/react-hooks.jpg" # 封面图
author: "xunmeng"                # 作者 ID
date: "2026-01-15"
updated: "2026-03-20"
draft: false                     # 草稿不构建
encrypt: false                   # 是否加密
password: "hint"                 # 加密提示
toc: true                        # 显示目录
math: true                       # KaTeX 数学公式
mermaid: true                    # Mermaid 图表
---

# 正文内容...
```

#### 2.2.3 系列/学习路径数据结构
```json
// series/react-practical.json
{
  "id": "react-practical",
  "title": "React 实战进阶系列",
  "description": "从 Hooks 到架构设计的完整实战指南",
  "cover": "/series/react-practical.jpg",
  "order": ["react-hooks-deep-dive", "react-patterns", "react-testing"],
  "meta": {
    "difficulty": "intermediate",
    "estimatedHours": 12,
    "prerequisites": ["javascript-es6", "react-basics"]
  }
}

// paths/frontend-engineer.json
{
  "id": "frontend-engineer",
  "title": "前端工程师成长路线图",
  "phases": [
    {
      "id": "phase-1",
      "title": "基础夯实期",
      "items": [
        { "type": "doc", "id": "html-css-fundamentals" },
        { "type": "doc", "id": "javascript-es6" },
        { "type": "series", "id": "react-basics" }
      ]
    }
  ]
}
```

### 2.3 多维度内容组织 (P0)

| 维度 | 页面 | 交互 |
|------|------|------|
| **分类浏览** | `/categories` → `/categories/frontend/react` | 树形导航、面包屑 |
| **标签聚合** | `/tags` → `/tags/hooks` | 标签云、文章数统计 |
| **系列阅读** | `/series/react-practical` | 进度条、上/下篇、完成标记 |
| **学习路径** | `/paths/frontend-engineer` | 阶段解锁、进度追踪、打卡 |
| **知识图谱** | `/graph` | 力导向图、节点搜索、邻域展开 |
| **全文搜索** | `Cmd+K` / `/search` | Algolia DocSearch / Pagefind 本地索引 |

### 2.4 GitHub Actions 自动同步工作流 (P0)

#### 2.4.1 仓库架构
```
┌─────────────────┐     Push/Schedule      ┌──────────────────┐
│  content-repo   │ ─────────────────────> │  website-repo    │
│  (私有/公开)    │   GitHub Actions       │  (Next.js 源码)  │
│  仅存 MD + JSON │                        │  构建部署        │
└─────────────────┘                        └──────────────────┘
```

#### 2.4.2 工作流定义
```yaml
# .github/workflows/sync-content.yml (website-repo)
name: Sync Content & Deploy
on:
  repository_dispatch:
    types: [content-updated]
  schedule:
    - cron: '0 */6 * * *'  # 每6小时兜底同步
  workflow_dispatch:       # 手动触发

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          token: ${{ secrets.PAT_TOKEN }}
      - name: Pull content repo
        run: |
          git clone --depth=1 https://${{ secrets.PAT_TOKEN }}@github.com/${{ secrets.CONTENT_REPO }}.git ./content-temp
          rsync -av --delete ./content-temp/content/ ./content/
      - name: Validate front matter
        run: pnpm run validate:content
      - name: Build & Deploy
        run: |
          pnpm install
          pnpm run build
          # 部署由 Trae/Qoder 插件接管，或配置 Vercel/Cloudflare
```

```yaml
# .github/workflows/trigger-sync.yml (content-repo)
name: Trigger Website Rebuild
on:
  push:
    paths: ['content/**']
  workflow_dispatch:

jobs:
  trigger:
    runs-on: ubuntu-latest
    steps:
      - name: Dispatch to website repo
        uses: peter-evans/repository-dispatch@v2
        with:
          token: ${{ secrets.PAT_TOKEN }}
          repository: ${{ secrets.WEBSITE_REPO }}
          event-type: content-updated
```

### 2.5 交互增强 (P1)

| 功能 | 方案 | 备注 |
|------|------|------|
| **全文搜索** | Pagefind (本地零配置) + Algolia DocSearch (备选) | 离线可用、无外部依赖 |
| **评论系统** | Giscus (GitHub Discussions) | 无需第三方、数据自有 |
| **编辑建议** | 页脚 "Edit on GitHub" 链接直达 content-repo 对应文件 | 降低贡献门槛 |
| **阅读统计** | Vercel Analytics / Umami (自托管) | 隐私友好、无 Cookie |
| **RSS/订阅** | `/feed.xml` 自动生成 | 支持系列/分类订阅 |

### 2.6 学习辅助 (P2 - 规划中)

| 功能 | 设计思路 |
|------|---------|
| **学习进度** | localStorage 记录阅读位置、完成状态，可导出/同步到 GitHub Gist |
| **个人笔记** | 选中文字 → 右键 "加入笔记" → 本地 IndexedDB 存储 |
| **闪卡复习** | 从笔记/高亮自动生成 Anki 格式导出 |
| **阅读时长** | 页面可见性 API 统计，周/月报表可视化 |

---

## 3. 技术架构设计

### 3.1 技术栈选型理由

| 层级 | 选择 | 理由 |
|------|------|------|
| **框架** | Next.js 14 (App Router) | RSC、流式渲染、ISR、Metadata API、Server Actions |
| **语言** | TypeScript 5+ | 类型安全、IDE 支持、重构友好 |
| **样式** | Tailwind CSS 3.4 + CSS Variables | 原子化、暗色模式原生、包体积小 |
| **内容层** | contentlayer2 / gray-matter + unified | 类型安全的 MD 处理、增量构建 |
| **语法高亮** | Shiki (双主题) | 无运行时、完美主题切换、WASM 加速 |
| **搜索** | Pagefind | 纯静态、< 50KB、多语言、按需加载 |
| **图表** | Mermaid (客户端) + KaTeX | 零依赖渲染、主题自适应 |
| **部署** | Trae/Qoder 插件 → Vercel/Cloudflare | 零配置、边缘网络、预览部署 |

### 3.2 目录结构
```
xun-meng-ren-react/
├── .github/
│   └── workflows/
│       ├── sync-content.yml
│       └── validate-content.yml
├── content/                    # Git submodule 或 Actions 拉取
│   ├── docs/
│   ├── notes/
│   ├── paths/
│   ├── series/
│   └── meta/
├── public/
│   ├── fonts/                  # 自托管字体
│   ├── images/
│   └── favicon.ico
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (root)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx        # 首页
│   │   │   ├── globals.css
│   │   │   └── providers.tsx   # Theme/Context Providers
│   │   ├── docs/
│   │   │   ├── [category]/
│   │   │   │   └── [slug]/
│   │   │   │       ├── page.tsx
│   │   │   │       └── loading.tsx
│   │   │   └── layout.tsx
│   │   ├── series/
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── paths/
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── tags/
│   │   │   └── [tag]/
│   │   │       └── page.tsx
│   │   ├── categories/
│   │   │   └── [category]/
│   │   │       └── page.tsx
│   │   ├── graph/
│   │   │   └── page.tsx
│   │   ├── search/
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   └── search/
│   │   │       └── route.ts
│   │   ├── rss.xml/
│   │   │   └── route.ts
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── ui/                 # 基础 UI 组件 (Button, Card, Input...)
│   │   ├── layout/             # Header, Sidebar, Footer, TOC
│   │   ├── content/            # MDXContent, CodeBlock, Callout, Table
│   │   ├── navigation/         # Breadcrumbs, Pagination, SeriesNav
│   │   ├── graph/              # GraphCanvas, GraphControls
│   │   └── search/             # SearchModal, SearchResults
│   ├── lib/
│   │   ├── content.ts          # contentlayer 配置 & 查询函数
│   │   ├── utils.ts            # cn(), formatDate, slugify...
│   │   ├── theme.ts            # ThemeContext, 色彩令牌
│   │   ├── search.ts           # Pagefind 初始化
│   │   ├── graph.ts            # 图谱数据构建
│   │   └── encryption.ts       # AES 加密工具
│   ├── hooks/
│   │   ├── useTheme.ts
│   │   ├── useToc.ts
│   │   ├── useReadingProgress.ts
│   │   └── useLocalStorage.ts
│   ├── styles/
│   │   ├── globals.css
│   │   ├── variables.css       # CSS Variables 设计令牌
│   │   └── prose.css           # @tailwindcss/typography 扩展
│   └── types/
│       ├── content.d.ts        # Front Matter 类型
│       └── graph.d.ts
├── scripts/
│   ├── validate-frontmatter.ts
│   ├── generate-graph.ts
│   └── build-search-index.ts
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
├── package.json
├── pnpm-lock.yaml
└── README.md
```

### 3.3 数据流设计

```
┌─────────────┐     Build Time      ┌──────────────┐
│  content/   │ ──────────────────> │ contentlayer │
│  (.md/.json)│   类型检查 + 解析    │  (生成 .d.ts) │
└─────────────┘                     └──────┬───────┘
                                           │
                    ┌──────────────────────┼──────────────────────┐
                    ▼                      ▼                      ▼
            ┌─────────────┐         ┌─────────────┐         ┌─────────────┐
            │  页面组件    │         │  搜索索引    │         │  图谱数据    │
            │ getStaticProps│        │ (Pagefind)  │         │ (force-graph)│
            └─────────────┘         └─────────────┘         └─────────────┘
                    │                      │                      │
                    ▼                      ▼                      ▼
            ┌─────────────────────────────────────────────────────────────┐
            │                    Next.js Build Output                     │
            │  .next/  (静态 HTML + JSON + JS chunks + 搜索索引 + 图谱)   │
            └─────────────────────────────────────────────────────────────┘
                                           │
                                           ▼
                              ┌────────────────────────┐
                              │   Trae/Qoder 一键部署   │
                              │   → Vercel / Cloudflare │
                              └────────────────────────┘
```

---

## 4. UI/UX 设计规范

### 4.1 设计原则
1. **内容优先** - UI 为内容服务，不喧宾夺主
2. **极简主义** - 留白充足，视觉层级清晰
3. **一致性** - 设计令牌统一，组件库标准化
4. **可访问性** - WCAG AA 级，语义化 HTML，键盘可达
5. **性能感知** - 骨架屏、渐进增强、零布局偏移

### 4.2 色彩系统 (CSS Variables)

```css
/* src/styles/variables.css */
:root {
  /* === 基础色板 === */
  --color-bg: #ffffff;
  --color-bg-elevated: #fafafa;
  --color-bg-muted: #f5f5f5;
  --color-border: #e5e5e5;
  --color-border-strong: #d4d4d4;
  
  --color-fg: #171717;
  --color-fg-muted: #525252;
  --color-fg-subtle: #a3a3a3;
  
  /* === 品牌色 === */
  --color-primary: #0066cc;
  --color-primary-hover: #0052a3;
  --color-primary-muted: #e6f0fa;
  
  /* === 语义色 === */
  --color-success: #166534;
  --color-success-bg: #f0fdf4;
  --color-warning: #854d0e;
  --color-warning-bg: #fefce8;
  --color-error: #991b1b;
  --color-error-bg: #fef2f2;
  
  /* === 代码高亮 (Shiki github-light/github-dark 对应) === */
  --shiki-token-comment: #6a737d;
  --shiki-token-keyword: #d73a49;
  --shiki-token-function: #6f42c1;
  --shiki-token-string: #032f62;
  --shiki-token-number: #005cc5;
  --shiki-token-type: #22863a;
  
  /* === 间距/圆角/阴影 === */
  --space-unit: 4px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  
  /* === 字体 === */
  --font-sans: 'Geist', 'Inter', system-ui, sans-serif;
  --font-mono: 'Geist Mono', 'JetBrains Mono', monospace;
  --font-serif: 'Charter', 'Georgia', serif;
  
  /* === 容器宽度 === */
  --container-narrow: 640px;   /* 文章正文 */
  --container-wide: 960px;     /* 列表页 */
  --container-full: 1280px;    /* 图谱/全屏 */
  
  /* === 过渡 === */
  --transition-fast: 120ms ease;
  --transition-normal: 200ms ease;
}

[data-theme="dark"] {
  --color-bg: #0a0a0a;
  --color-bg-elevated: #171717;
  --color-bg-muted: #262626;
  --color-border: #2e2e2e;
  --color-border-strong: #404040;
  
  --color-fg: #fafafa;
  --color-fg-muted: #a3a3a3;
  --color-fg-subtle: #737373;
  
  --color-primary: #60a5fa;
  --color-primary-hover: #93c5fd;
  --color-primary-muted: #1e3a5f;
  
  /* Shiki dark tokens */
  --shiki-token-comment: #8b949e;
  --shiki-token-keyword: #f97583;
  --shiki-token-function: #d2a8ff;
  --shiki-token-string: #a5d6ff;
  --shiki-token-number: #79c0ff;
  --shiki-token-type: #7ee787;
}
```

### 4.3 组件设计规范

| 组件 | 变体 | 状态 | 关键规范 |
|------|------|------|----------|
| **Button** | primary/secondary/ghost/link | default/hover/active/disabled/loading | 最小高度 36px，圆角 6px |
| **Card** | default/outlined/elevated | - | 内边距 24px，阴影分层 |
| **CodeBlock** | inline/block | copyable/line-numbers/highlight-lines | Shiki 集成，Tab 大小 2 |
| **Callout** | info/warning/danger/tip/note | - | 左侧 4px 色条，图标语义化 |
| **Sidebar** | collapsible/mobile-drawer | open/closed | 宽度 280px，嵌套缩进 16px |
| **TOC** | sticky/floating | active-item | 滚动监听 IntersectionObserver |
| **SearchModal** | Cmd+K 触发 | open/closing | <kbd>⌘</kbd>+<kbd>K</kbd> 快捷键 |

### 4.4 页面布局模板

#### 4.4.1 文档页 (核心)
```
┌─────────────────────────────────────────────────────────────┐
│ Header: Logo | 搜索(Cmd+K) | 主题切换 | GitHub链接            │
├──────────────┬─────────────────────────────────┬─────────────┤
│              │                                 │             │
│   Sidebar    │        Main Content             │   TOC       │
│  (导航树)    │  ┌─────────────────────────┐    │  (右侧固定)  │
│  宽度:280px  │  │ 文章标题 + Meta 信息     │    │  宽度:240px  │
│              │  ├─────────────────────────┤    │              │
│  - 分类树    │  │ 正文 (prose 样式)        │    │  - 当前高亮  │
│  - 系列列表  │  │ - 代码块/表格/图表       │    │  - 滚动同步  │
│  - 学习路径  │  │ - Callout/引用           │    │              │
│              │  └─────────────────────────┘    │              │
│              │  系列导航 | 编辑链接 | 评论区     │              │
└──────────────┴─────────────────────────────────┴─────────────┘
```

#### 4.4.2 列表页 (系列/标签/分类/路径)
```
┌─────────────────────────────────────────────────────────────┐
│ Header                                                      │
├──────────────┬──────────────────────────────────────────────┤
│              │                                              │
│   Sidebar    │  页面标题 + 描述 + 统计信息                   │
│              │  ┌────────────────────────────────────────┐  │
│              │  │ 卡片网格 / 列表项                       │  │
│              │  │ - 封面 + 标题 + 摘要 + 标签 + 进度       │  │
│              │  └────────────────────────────────────────┘  │
│              │  分页器                                       │
└──────────────┴──────────────────────────────────────────────┘
```

#### 4.4.3 知识图谱页
```
┌─────────────────────────────────────────────────────────────┐
│ Header | 搜索节点 | 布局切换(力导向/环形/层级) | 图例/筛选    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                    Graph Canvas (全屏)                       │
│  - 节点: 文章/系列/标签 (大小=连接数)                       │
│  - 边: 引用/所属/相关                                        │
│  - 交互: 拖拽/缩放/点击展开/搜索高亮/邻域聚焦                 │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. 开发里程碑与交付物

### Phase 1: 基础设施与核心阅读 (Week 1-2) ✅ MVP
| 任务 | 产出 | 验收 |
|------|------|------|
| 项目初始化 | Next.js + TS + Tailwind + ESLint/Prettier | `pnpm dev` 正常启动 |
| Contentlayer 集成 | 类型安全的内容查询 API | `getDocBySlug()` 类型推导正确 |
| MDX 渲染管线 | 代码高亮、KaTeX、Mermaid、Callout | 示例文档完美渲染 |
| 布局系统 | Header/Sidebar/TOC/ Footer | 响应式断点无异常 |
| 主题系统 | 浅/深/跟随系统 + 持久化 | 无闪烁、切换即时 |
| 文档页路由 | `[category]/[slug]` 动态路由 | 404 处理、元数据生成 |

### Phase 2: 内容组织与导航 (Week 2-3)
| 任务 | 产出 | 验收 |
|------|------|------|
| 分类/标签/系列页面 | 聚合列表 + 面包屑 + 分页 | 数据正确、SEO meta 完整 |
| 学习路径页面 | 阶段展开/折叠、进度可视化 | localStorage 进度持久化 |
| 侧边栏导航树 | 多级折叠、当前项高亮、键盘导航 | 完全键盘可操作 |
| 系列阅读体验 | 上/下篇、进度条、完成标记 | 状态跨页面同步 |

### Phase 3: 搜索与图谱 (Week 3-4)
| 任务 | 产出 | 验收 |
|------|------|------|
| Pagefind 集成 | 构建时生成索引、客户端懒加载 | `< 50KB`、搜索 < 100ms |
| Cmd+K 搜索模态框 | 快捷键、键盘选择、最近搜索 | 无障碍焦点管理 |
| 知识图谱页面 | force-graph 3D/2D 切换、筛选 | 500+ 节点 60fps |
| 反向链接/关联推荐 | 文章底部 "相关阅读" | 基于标签/引用/共现 |

### Phase 4: GitHub Actions 自动化 (Week 4)
| 任务 | 产出 | 验收 |
|------|------|------|
| 内容校验 Action | Front Matter schema 校验、链接检查 | PR 阻断无效内容 |
| 同步触发 Action | content-repo → website-repo | 推送 5 分钟内部署完成 |
| 定时同步兜底 | 每 6 小时 | 手动触发也可用 |
| 部署集成 | Trae/Qoder 插件配置 | 一键部署成功 |

### Phase 5: 体验打磨与上线 (Week 5)
| 任务 | 产出 | 验收 |
|------|------|------|
| SEO 完善 | sitemap.xml、robots.txt、JSON-LD、OG 标签 | Lighthouse SEO 100 |
| 性能优化 | 字体子集化、图片优化、代码分包 | Lighthouse Performance > 95 |
| 无障碍审计 | axe-core、键盘测试、屏幕阅读器 | WCAG AA 通过 |
| 文档站点 | README、贡献指南、写作规范 | 新贡献者 10 分钟上手 |
| 域名配置 | 自定义域名、SSL、CDN 缓存策略 | 全球访问 < 200ms |

---

## 6. 非功能性需求

| 指标 | 目标 | 测量方式 |
|------|------|----------|
| **首屏加载 (FCP)** | < 1.2s (P75) | Vercel Analytics / Web Vitals |
| **交互就绪 (TTI)** | < 2.0s | Lighthouse CI |
| **构建时间** | < 3min (500 篇文章) | GitHub Actions 日志 |
| **增量构建** | < 30s (单文件修改) | contentlayer 缓存 |
| **包体积 (JS gzip)** | < 120KB 首屏 | webpack-bundle-analyzer |
| **可用性** | 99.9% | Vercel/Cloudflare SLA |
| **无障碍评分** | 100/100 | Lighthouse Accessibility |

---

## 7. 运维与扩展规划

### 7.1 监控告警
- **Vercel Analytics** - 真实用户性能指标
- **Sentry** (可选) - 前端错误追踪
- **GitHub Actions 状态** - 部署失败通知 (邮件/Slack/DingTalk)

### 7.2 备份策略
- **内容仓库** - Git 历史即完整备份
- **网站仓库** - 代码 + 配置版本控制
- **部署产物** - Vercel 保留最近 100 次部署

### 7.3 扩展性预留
| 方向 | 预留接口 |
|------|----------|
| **多语言** | `content/{locale}/` + `next-intl` 集成 |
| **插件系统** | `components/extensions/` 动态导入 |
| **主题商店** | CSS Variables 主题包标准化 |
| **协作编辑** | 集成 ProseMirror / BlockNote |
| **AI 助手** | RAG 检索 + 流式回答组件预留 |

---

## 8. 风险评估与对策

| 风险 | 影响 | 概率 | 对策 |
|------|------|------|------|
| Contentlayer 升级破坏 | 构建失败 | 中 | 锁定版本、单元测试覆盖核心查询 |
| GitHub Actions 分钟数不足 | 部署延迟 | 低 | 自托管 Runner / 迁移 Cloudflare Pages |
| 大量内容构建超时 | 部署失败 | 中 | 增量构建、分片、升级 Runner 规格 |
| Shiki 主题切换闪烁 | 体验差 | 低 | CSS Variables + 内联脚本预设主题 |
| 知识图谱性能瓶颈 | 卡顿 | 中 | Canvas/WebGL、节点聚类、视口剔除 |
| Trae/Qoder 插件不稳定 | 部署受阻 | 中 | 备选 Vercel CLI / GitHub Actions 直部署 |

---

## 9. 附录

### 9.1 关键依赖清单
```json
{
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "contentlayer2": "^0.5.0",
    "next-contentlayer2": "^0.5.0",
    "shiki": "^1.10.0",
    "pagefind": "^1.1.0",
    "mermaid": "^10.9.0",
    "katex": "^0.16.0",
    "force-graph": "^1.47.0",
    "date-fns": "^3.6.0",
    "zod": "^3.23.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0",
    "lucide-react": "^0.378.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/node": "^20.14.0",
    "typescript": "^5.5.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.57.0",
    "prettier": "^3.3.0",
    "prettier-plugin-tailwindcss": "^0.6.0"
  }
}
```

### 9.2 环境变量
```env
# .env.local
NEXT_PUBLIC_SITE_URL=https://xunmeng.dev
NEXT_PUBLIC_SITE_NAME="寻梦人 · IT学习笔记"
NEXT_PUBLIC_GITHUB_CONTENT_REPO=username/content-repo
NEXT_PUBLIC_GITHUB_WEBSITE_REPO=username/website-repo
NEXT_PUBLIC_ALGOLIA_APP_ID=xxx          # 可选
NEXT_PUBLIC_ALGOLIA_SEARCH_KEY=xxx      # 可选
NEXT_PUBLIC_GISCUS_REPO=username/website-repo
NEXT_PUBLIC_GISCUS_REPO_ID=xxx
NEXT_PUBLIC_GISCUS_CATEGORY=Announcements
NEXT_PUBLIC_GISCUS_CATEGORY_ID=xxx
```

### 9.3 写作规范速查
- **标题层级**：H1 仅文档标题，正文从 H2 开始
- **代码块**：必须标注语言，长代码用文件名注释 `// file: xxx.ts`
- **图片**：放 `public/images/`，引用绝对路径 `/images/xxx.png`
- **内链**：相对路径 `[文档](./slug)` 或系列内 `[下一篇](../next-slug)`
- **Callout**：`> [!NOTE] 标题\n> 内容` 语法
- **数学公式**：行内 `$E=mc^2$`，块级 `$$...$$`
- **Mermaid**：代码块标记 `mermaid`，主题自动适配

---

## 10. 确认签字

| 角色 | 姓名 | 确认日期 | 签名 |
|------|------|----------|------|
| 产品负责人 | | | |
| 技术负责人 | | | |
| 设计负责人 | | | |

---

> **文档维护**：本文档随项目迭代更新，重大变更需评审通过。  
> **下一步**：进入 Phase 1 开发，搭建项目脚手架与内容层。