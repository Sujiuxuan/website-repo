# 寻梦人 · IT 学习笔记与实战指南

> 专注前端、后端、DevOps、算法等技术领域的系统性学习资料站。
> 基于 Git 版本控制，支持系列化教程、成长路线图、知识图谱可视化。

[![Deploy Status](https://github.com/xunmeng/xun-meng-ren-react/workflows/Sync%20Content%20%26%20Deploy/badge.svg)](https://github.com/xunmeng/xun-meng-ren-react/actions)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## ✨ 核心特性

| 特性 | 描述 |
|------|------|
| 📚 **系统化文档** | 涵盖前端、后端、DevOps、算法等核心技术栈，从入门到进阶 |
| 🔗 **系列化教程** | 按主题组织的系列课程，循序渐进，包含完整学习路径与实战项目 |
| 🗺️ **成长路线图** | 前端、后端、全栈三大职业路线，分阶段规划，明确学习目标 |
| 🕸️ **知识图谱** | 可视化技术知识关联网络，发现隐性联系，构建立体知识体系 |
| ⚡ **极速搜索** | 基于 Pagefind 的纯静态全文搜索，毫秒级响应，支持离线使用 |
| 🌙 **双主题模式** | 浅色/深色/跟随系统，无闪烁切换，代码高亮完美适配 |
| 📝 **Git 内容管理** | 所有内容基于 Markdown + Git，支持 PR 协作、历史回溯、多版本维护 |
| 🚀 **零运维部署** | GitHub Actions 自动同步 + Vercel/Cloudflare Pages 零配置部署 |

## 🛠 技术栈

- **框架**: Next.js 14 (App Router) + React 18 + TypeScript 5
- **样式**: Tailwind CSS 3.4 + CSS Variables (设计令牌)
- **内容层**: Contentlayer 2 (类型安全的 MDX 处理)
- **语法高亮**: Shiki (双主题，零运行时)
- **搜索**: Pagefind (纯静态，< 50KB)
- **图表**: Mermaid + KaTeX (客户端渲染)
- **知识图谱**: 3d-force-graph / force-graph
- **部署**: GitHub Actions + Vercel / Cloudflare Pages
- **包管理**: pnpm 9

## 🚀 快速开始

### 环境要求
- Node.js 20+
- pnpm 9+

### 安装依赖
```bash
pnpm install
```

### 开发模式
```bash
pnpm dev
```
访问 http://localhost:3000

### 构建生产版本
```bash
pnpm build
```

### 预览生产构建
```bash
pnpm start
```

### 验证内容
```bash
pnpm validate:content
```

### 生成知识图谱数据
```bash
pnpm generate:graph
```

## 📁 项目结构

```
xun-meng-ren-react/
├── .github/
│   └── workflows/          # GitHub Actions 工作流
├── content/                # 内容目录 (由内容仓库同步)
│   ├── docs/               # 技术文档/教程
│   │   ├── frontend/
│   │   ├── backend/
│   │   ├── devops/
│   │   └── algorithms/
│   ├── notes/              # 碎片化笔记
│   ├── paths/              # 学习路径 (JSON)
│   ├── series/             # 系列元数据 (JSON)
│   └── meta/               # 全局配置 (分类、标签、作者)
├── public/
│   ├── data/               # 生成的图谱数据
│   ├── fonts/              # 自托管字体
│   └── images/
├── src/
│   ├── app/                # Next.js App Router 页面
│   │   ├── (root)/         # 根布局组
│   │   │   ├── docs/       # 文档页面
│   │   │   ├── series/     # 系列页面
│   │   │   ├── paths/      # 学习路径页面
│   │   │   ├── graph/      # 知识图谱页面
│   │   │   ├── search/     # 搜索页面
│   │   │   └── page.tsx    # 首页
│   │   ├── api/            # API 路由
│   │   ├── sitemap.ts      # 站点地图生成
│   │   ├── robots.ts       # robots.txt 生成
│   │   └── feed.xml/       # RSS 订阅
│   ├── components/
│   │   ├── layout/         # 布局组件 (Header, Sidebar, TOC, Footer)
│   │   ├── content/        # 内容渲染组件
│   │   ├── navigation/     # 导航组件
│   │   ├── series/         # 系列页面组件
│   │   └── paths/          # 路径页面组件
│   ├── lib/
│   │   ├── content.ts      # 内容查询 API (含 Mock 数据)
│   │   ├── theme.ts        # 主题系统
│   │   ├── utils.ts        # 工具函数
│   │   └── schemas.ts      # Zod 验证 Schema
│   ├── hooks/              # 自定义 Hooks
│   └── styles/             # 全局样式
├── scripts/
│   ├── validate-frontmatter.ts  # Front Matter 验证
│   └── generate-graph.ts        # 图谱数据生成
├── contentlayer.config.ts  # Contentlayer 配置
├── tailwind.config.ts      # Tailwind 配置
├── next.config.js          # Next.js 配置
└── package.json
```

## 📝 内容编写规范

### 文档 Front Matter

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
author: "xunmeng"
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

### 系列配置 (JSON)

```json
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
```

### 学习路径配置 (JSON)

```json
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

## 🔄 GitHub Actions 工作流

### 双仓库架构
```
┌─────────────────┐     Push/Schedule      ┌──────────────────┐
│  content-repo   │ ─────────────────────> │  website-repo    │
│  (存放 MD/JSON) │   GitHub Actions       │  (Next.js 源码)  │
└─────────────────┘                        └──────────────────┘
```

### 自动同步流程
1. **内容仓库** 推送内容变更 → 触发 `repository_dispatch`
2. **网站仓库** 接收事件 → 克隆内容仓库 → 验证 Front Matter
3. **构建** Next.js 静态站点 → 生成搜索索引、图谱数据
4. **部署** 到 Vercel / Cloudflare Pages / GitHub Pages

### 所需 Secrets
| Secret | 说明 |
|--------|------|
| `PAT_TOKEN` | GitHub Personal Access Token (repo 权限) |
| `CONTENT_REPO` | 内容仓库名 (如: `xunmeng/xun-meng-ren-content`) |
| `VERCEL_TOKEN` | Vercel 部署 Token (可选) |
| `VERCEL_ORG_ID` | Vercel 组织 ID (可选) |
| `VERCEL_PROJECT_ID` | Vercel 项目 ID (可选) |

## 🎨 主题定制

通过 CSS Variables 定义设计令牌，支持浅/深色模式无缝切换：

```css
:root {
  --color-primary: #0066cc;
  --color-bg: #ffffff;
  --color-fg: #171717;
  /* ... 更多令牌 */
}

[data-theme="dark"] {
  --color-primary: #60a5fa;
  --color-bg: #0a0a0a;
  --color-fg: #fafafa;
  /* ... 深色令牌 */
}
```

## 🤝 贡献指南

1. Fork 内容仓库 `xunmeng/xun-meng-ren-content`
2. 创建特性分支: `git checkout -b feat/new-tutorial`
3. 添加/修改 Markdown 文件，遵循 Front Matter 规范
4. 提交 PR，等待 CI 验证通过
5. 合并后自动触发网站重新部署

详见 [CONTRIBUTING.md](CONTRIBUTING.md)

## 📄 许可证

MIT License © 2024 寻梦人

内容采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 许可。

## 🔗 相关链接

- **在线预览**: https://xunmeng.dev
- **内容仓库**: https://github.com/xunmeng/xun-meng-ren-content
- **问题反馈**: https://github.com/xunmeng/xun-meng-ren-react/issues
- **更新日志**: https://github.com/xunmeng/xun-meng-ren-react/releases