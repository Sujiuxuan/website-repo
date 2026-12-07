/**
 * Content Layer Types & Query Functions
 * 这里定义内容层的类型和查询函数
 * 实际项目中由 contentlayer 自动生成类型
 */

// ============================================================================
// Types
// ============================================================================

export interface DocFrontMatter {
  title: string;
  slug: string;
  category: string;
  tags: string[];
  series?: string;
  order?: number;
  path?: string;
  pathOrder?: number;
  description?: string;
  cover?: string;
  author: string;
  date?: string;
  updated?: string;
  draft: boolean;
  encrypt: boolean;
  password?: string;
  toc: boolean;
  math: boolean;
  mermaid: boolean;
}

export interface DocComputedFields {
  url: string;
  readingTime: string;
  wordCount: number;
  headings: Array<{ level: number; text: string }>;
}

export type DocDocument = {
  _raw: {
    sourceFilePath: string;
    sourceFileName: string;
    sourceFileDir: string;
    contentType: 'mdx';
    flattenedPath: string;
  };
  body: {
    rawContent: string;
    code: string;
  };
} & DocFrontMatter & DocComputedFields;

export interface NoteFrontMatter {
  title: string;
  slug: string;
  category: string;
  tags: string[];
  description?: string;
  author: string;
  date?: string;
  updated?: string;
  draft: boolean;
}

export interface NoteComputedFields {
  url: string;
}

export type NoteDocument = {
  _raw: {
    sourceFilePath: string;
    sourceFileName: string;
    sourceFileDir: string;
    contentType: 'mdx';
    flattenedPath: string;
  };
  body: {
    rawContent: string;
    code: string;
  };
} & NoteFrontMatter & NoteComputedFields;

export interface SeriesDocument {
  _raw: {
    sourceFilePath: string;
    sourceFileName: string;
    sourceFileDir: string;
    contentType: 'data';
    flattenedPath: string;
  };
  id: string;
  title: string;
  description: string;
  cover?: string;
  order: string[];
  meta?: {
    difficulty?: 'beginner' | 'intermediate' | 'advanced';
    estimatedHours?: number;
    prerequisites?: string[];
  };
}

export interface PathDocument {
  _raw: {
    sourceFilePath: string;
    sourceFileName: string;
    sourceFileDir: string;
    contentType: 'data';
    flattenedPath: string;
  };
  id: string;
  title: string;
  description?: string;
  cover?: string;
  phases: Array<{
    id: string;
    title: string;
    items: Array<{
      type: 'doc' | 'series';
      id: string;
    }>;
  }>;
}

export interface CategoryDocument {
  _raw: {
    sourceFilePath: string;
    sourceFileName: string;
    sourceFileDir: string;
    contentType: 'data';
    flattenedPath: string;
  };
  categories: Array<{
    id: string;
    label: string;
    description?: string;
    icon?: string;
    order?: number;
  }>;
}

export interface TagsDocument {
  _raw: {
    sourceFilePath: string;
    sourceFileName: string;
    sourceFileDir: string;
    contentType: 'data';
    flattenedPath: string;
  };
  tags: Array<{
    id: string;
    label: string;
    description?: string;
    color?: string;
  }>;
}

export interface AuthorsDocument {
  _raw: {
    sourceFilePath: string;
    sourceFileName: string;
    sourceFileDir: string;
    contentType: 'data';
    flattenedPath: string;
  };
  authors: Array<{
    id: string;
    name: string;
    avatar?: string;
    bio?: string;
    links?: {
      github?: string;
      twitter?: string;
      website?: string;
    };
  }>;
}

// ============================================================================
// Mock Data (开发阶段使用，实际由 contentlayer 提供)
// ============================================================================

export const allDocs: DocDocument[] = [
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'mdx', flattenedPath: '' },
    body: { rawContent: '', code: '' },
    title: 'React 入门指南',
    slug: 'getting-started',
    category: 'frontend/react',
    tags: ['react', 'beginner', 'hooks'],
    series: 'react-basics',
    order: 1,
    path: 'frontend-engineer',
    pathOrder: 3,
    description: '从零开始学习 React，掌握组件、Props、State 等核心概念',
    author: 'xunmeng',
    date: '2026-01-15',
    updated: '2026-03-20',
    draft: false,
    encrypt: false,
    toc: true,
    math: false,
    mermaid: false,
    url: '/docs/frontend/react/getting-started',
    readingTime: '15 min read',
    wordCount: 3200,
    headings: [
      { level: 2, text: '什么是 React' },
      { level: 2, text: '创建第一个组件' },
      { level: 3, text: '函数组件 vs 类组件' },
      { level: 2, text: 'Props 与 State' },
      { level: 2, text: '事件处理' },
    ],
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'mdx', flattenedPath: '' },
    body: { rawContent: '', code: '' },
    title: 'React Hooks 深度解析',
    slug: 'hooks-deep-dive',
    category: 'frontend/react',
    tags: ['react', 'hooks', 'advanced'],
    series: 'react-basics',
    order: 2,
    path: 'frontend-engineer',
    pathOrder: 4,
    description: '深入理解 useState、useEffect、useContext 等核心 Hooks 的工作原理',
    author: 'xunmeng',
    date: '2026-02-10',
    updated: '2026-03-25',
    draft: false,
    encrypt: false,
    toc: true,
    math: false,
    mermaid: true,
    url: '/docs/frontend/react/hooks-deep-dive',
    readingTime: '25 min read',
    wordCount: 5800,
    headings: [
      { level: 2, text: 'Hooks 设计动机' },
      { level: 2, text: 'useState 状态管理' },
      { level: 2, text: 'useEffect 副作用处理' },
      { level: 3, text: '依赖数组的陷阱' },
      { level: 2, text: '自定义 Hooks' },
    ],
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'mdx', flattenedPath: '' },
    body: { rawContent: '', code: '' },
    title: 'React 性能优化实战',
    slug: 'performance-optimization',
    category: 'frontend/react',
    tags: ['react', 'performance', 'optimization'],
    series: 'react-advanced',
    order: 1,
    path: 'frontend-engineer',
    pathOrder: 8,
    description: 'memo、useMemo、useCallback、虚拟列表等优化技巧全解析',
    author: 'xunmeng',
    date: '2026-03-01',
    updated: '2026-03-28',
    draft: false,
    encrypt: false,
    toc: true,
    math: false,
    mermaid: false,
    url: '/docs/frontend/react/performance-optimization',
    readingTime: '30 min read',
    wordCount: 7200,
    headings: [
      { level: 2, text: '性能分析工具' },
      { level: 2, text: 'React.memo 与 PureComponent' },
      { level: 2, text: 'useMemo 与 useCallback' },
      { level: 3, text: '何时使用 useMemo' },
      { level: 2, text: '虚拟滚动与窗口化' },
    ],
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'mdx', flattenedPath: '' },
    body: { rawContent: '', code: '' },
    title: 'Vue 3 Composition API 实战',
    slug: 'composition-api',
    category: 'frontend/vue',
    tags: ['vue', 'composition-api', 'typescript'],
    series: 'vue-basics',
    order: 1,
    description: '从 Options API 迁移到 Composition API 的完整指南',
    author: 'xunmeng',
    date: '2026-01-20',
    updated: '2026-02-15',
    draft: false,
    encrypt: false,
    toc: true,
    math: false,
    mermaid: false,
    url: '/docs/frontend/vue/composition-api',
    readingTime: '20 min read',
    wordCount: 4500,
    headings: [
      { level: 2, text: 'setup() 函数' },
      { level: 2, text: '响应式基础：ref 与 reactive' },
      { level: 2, text: '计算属性与侦听器' },
      { level: 2, text: '生命周期钩子' },
    ],
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'mdx', flattenedPath: '' },
    body: { rawContent: '', code: '' },
    title: 'TypeScript 类型体操进阶',
    slug: 'typescript-advanced-types',
    category: 'frontend/typescript',
    tags: ['typescript', 'types', 'advanced'],
    series: 'typescript-mastery',
    order: 2,
    description: '条件类型、映射类型、模板字面量类型等高级类型技巧',
    author: 'xunmeng',
    date: '2026-02-15',
    updated: '2026-03-10',
    draft: false,
    encrypt: false,
    toc: true,
    math: false,
    mermaid: false,
    url: '/docs/frontend/typescript/typescript-advanced-types',
    readingTime: '35 min read',
    wordCount: 8500,
    headings: [
      { level: 2, text: '条件类型与 infer' },
      { level: 2, text: '映射类型实战' },
      { level: 2, text: '模板字面量类型' },
      { level: 2, text: '递归类型与类型级编程' },
    ],
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'mdx', flattenedPath: '' },
    body: { rawContent: '', code: '' },
    title: 'Docker 从入门到实战',
    slug: 'docker-practical',
    category: 'devops/docker',
    tags: ['docker', 'container', 'devops'],
    series: 'devops-fundamentals',
    order: 1,
    path: 'backend-engineer',
    pathOrder: 3,
    description: 'Docker 核心概念、Dockerfile 最佳实践、多阶段构建、Compose 编排',
    author: 'xunmeng',
    date: '2026-01-10',
    updated: '2026-03-05',
    draft: false,
    encrypt: false,
    toc: true,
    math: false,
    mermaid: true,
    url: '/docs/devops/docker/docker-practical',
    readingTime: '40 min read',
    wordCount: 9800,
    headings: [
      { level: 2, text: '核心概念：镜像、容器、仓库' },
      { level: 2, text: '编写高效 Dockerfile' },
      { level: 3, text: '多阶段构建' },
      { level: 2, text: 'Docker Compose 编排' },
      { level: 2, text: '生产环境最佳实践' },
    ],
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'mdx', flattenedPath: '' },
    body: { rawContent: '', code: '' },
    title: 'Kubernetes 核心概念与实战',
    slug: 'kubernetes-fundamentals',
    category: 'devops/kubernetes',
    tags: ['kubernetes', 'k8s', 'orchestration'],
    series: 'devops-fundamentals',
    order: 2,
    path: 'backend-engineer',
    pathOrder: 4,
    description: 'Pod、Service、Deployment、ConfigMap、Ingress 核心资源详解',
    author: 'xunmeng',
    date: '2026-02-01',
    updated: '2026-03-12',
    draft: false,
    encrypt: false,
    toc: true,
    math: false,
    mermaid: true,
    url: '/docs/devops/kubernetes/kubernetes-fundamentals',
    readingTime: '45 min read',
    wordCount: 11200,
    headings: [
      { level: 2, text: '集群架构概览' },
      { level: 2, text: '核心资源对象' },
      { level: 3, text: 'Pod 与容器设计模式' },
      { level: 2, text: '服务发现与负载均衡' },
      { level: 2, text: '配置管理与秘钥' },
    ],
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'mdx', flattenedPath: '' },
    body: { rawContent: '', code: '' },
    title: 'LeetCode 热题 100 刷题指南',
    slug: 'leetcode-top100',
    category: 'algorithms/leetcode',
    tags: ['algorithms', 'leetcode', 'interview'],
    series: 'algorithm-interview',
    order: 1,
    description: '精选高频面试题，分类讲解思路与代码模板',
    author: 'xunmeng',
    date: '2026-01-05',
    updated: '2026-03-30',
    draft: false,
    encrypt: false,
    toc: true,
    math: true,
    mermaid: false,
    url: '/docs/algorithms/leetcode/leetcode-top100',
    readingTime: '60 min read',
    wordCount: 15000,
    headings: [
      { level: 2, text: '数组与双指针' },
      { level: 2, text: '滑动窗口' },
      { level: 2, text: '二叉树遍历' },
      { level: 2, text: '动态规划入门' },
      { level: 2, text: '图论基础' },
    ],
  },
];

export const allSeries: SeriesDocument[] = [
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'data', flattenedPath: '' },
    id: 'react-basics',
    title: 'React 基础入门系列',
    description: '从零开始系统学习 React，掌握核心概念与最佳实践',
    cover: '/series/react-basics.jpg',
    order: ['getting-started', 'hooks-deep-dive'],
    meta: {
      difficulty: 'beginner',
      estimatedHours: 8,
      prerequisites: ['javascript-es6', 'html-css-fundamentals'],
    },
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'data', flattenedPath: '' },
    id: 'react-advanced',
    title: 'React 进阶实战系列',
    description: '性能优化、架构模式、测试策略、TypeScript 集成',
    cover: '/series/react-advanced.jpg',
    order: ['performance-optimization'],
    meta: {
      difficulty: 'intermediate',
      estimatedHours: 12,
      prerequisites: ['react-basics'],
    },
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'data', flattenedPath: '' },
    id: 'vue-basics',
    title: 'Vue 3 从入门到精通',
    description: 'Composition API、Pinia、Vue Router、组件库开发',
    cover: '/series/vue-basics.jpg',
    order: ['composition-api'],
    meta: {
      difficulty: 'beginner',
      estimatedHours: 10,
      prerequisites: ['javascript-es6', 'html-css-fundamentals'],
    },
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'data', flattenedPath: '' },
    id: 'typescript-mastery',
    title: 'TypeScript 类型系统深度掌握',
    description: '从基础类型到高级类型体操，构建类型安全的应用',
    cover: '/series/typescript-mastery.jpg',
    order: ['typescript-advanced-types'],
    meta: {
      difficulty: 'intermediate',
      estimatedHours: 15,
      prerequisites: ['javascript-es6'],
    },
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'data', flattenedPath: '' },
    id: 'devops-fundamentals',
    title: 'DevOps 基础设施实战',
    description: 'Docker、Kubernetes、CI/CD、监控告警全链路实战',
    cover: '/series/devops-fundamentals.jpg',
    order: ['docker-practical', 'kubernetes-fundamentals'],
    meta: {
      difficulty: 'intermediate',
      estimatedHours: 20,
      prerequisites: ['linux-basics', 'network-basics'],
    },
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'data', flattenedPath: '' },
    id: 'algorithm-interview',
    title: '算法面试突击训练营',
    description: 'LeetCode 热题精讲、核心算法模板、模拟面试实战',
    cover: '/series/algorithm-interview.jpg',
    order: ['leetcode-top100'],
    meta: {
      difficulty: 'intermediate',
      estimatedHours: 30,
      prerequisites: ['data-structures-basics'],
    },
  },
];

export const allPaths: PathDocument[] = [
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'data', flattenedPath: '' },
    id: 'frontend-engineer',
    title: '前端工程师成长路线图',
    description: '从零基础到资深前端的完整学习路径，覆盖基础、框架、工程化、架构',
    cover: '/paths/frontend-engineer.jpg',
    phases: [
      {
        id: 'phase-1',
        title: 'Phase 1: 基础夯实期 (4-6周)',
        items: [
          { type: 'doc', id: 'html-css-fundamentals' },
          { type: 'doc', id: 'javascript-es6' },
          { type: 'doc', id: 'typescript-basics' },
          { type: 'series', id: 'react-basics' },
        ],
      },
      {
        id: 'phase-2',
        title: 'Phase 2: 框架进阶期 (6-8周)',
        items: [
          { type: 'series', id: 'react-advanced' },
          { type: 'doc', id: 'state-management' },
          { type: 'doc', id: 'testing-strategies' },
          { type: 'doc', id: 'build-tools' },
        ],
      },
      {
        id: 'phase-3',
        title: 'Phase 3: 工程化与架构期 (8-12周)',
        items: [
          { type: 'doc', id: 'micro-frontends' },
          { type: 'doc', id: 'design-system' },
          { type: 'doc', id: 'performance-engineering' },
          { type: 'doc', id: 'frontend-architecture' },
        ],
      },
    ],
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'data', flattenedPath: '' },
    id: 'backend-engineer',
    title: '后端工程师成长路线图',
    description: '从基础语言到分布式系统，构建高可用、高并发的后端服务',
    cover: '/paths/backend-engineer.jpg',
    phases: [
      {
        id: 'phase-1',
        title: 'Phase 1: 语言与基础设施 (6-8周)',
        items: [
          { type: 'doc', id: 'go-fundamentals' },
          { type: 'doc', id: 'linux-basics' },
          { type: 'doc', id: 'network-basics' },
          { type: 'series', id: 'devops-fundamentals' },
        ],
      },
      {
        id: 'phase-2',
        title: 'Phase 2: 数据存储与中间件 (6-8周)',
        items: [
          { type: 'doc', id: 'mysql-advanced' },
          { type: 'doc', id: 'redis-practical' },
          { type: 'doc', id: 'message-queue' },
          { type: 'doc', id: 'database-design' },
        ],
      },
      {
        id: 'phase-3',
        title: 'Phase 3: 分布式系统与架构 (8-12周)',
        items: [
          { type: 'doc', id: 'distributed-systems' },
          { type: 'doc', id: 'microservices' },
          { type: 'doc', id: 'system-design' },
          { type: 'doc', id: 'observability' },
        ],
      },
    ],
  },
  {
    _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'data', flattenedPath: '' },
    id: 'fullstack-engineer',
    title: '全栈工程师进阶之路',
    description: '前后端通吃，独立开发完整产品的能力模型',
    cover: '/paths/fullstack-engineer.jpg',
    phases: [
      {
        id: 'phase-1',
        title: 'Phase 1: 前端核心 (同前端路线 Phase 1-2)',
        items: [
          { type: 'path', id: 'frontend-engineer' }, // 引用
        ],
      },
      {
        id: 'phase-2',
        title: 'Phase 2: 后端核心 (同后端路线 Phase 1-2)',
        items: [
          { type: 'path', id: 'backend-engineer' },
        ],
      },
      {
        id: 'phase-3',
        title: 'Phase 3: 产品化落地',
        items: [
          { type: 'doc', id: 'product-development' },
          { type: 'doc', id: 'deployment-operations' },
          { type: 'doc', id: 'business-modeling' },
        ],
      },
    ],
  },
];

export const allCategories: CategoryDocument = {
  _raw: { sourceFilePath: '', sourceFileName: '', sourceFileDir: '', contentType: 'data', flattenedPath: '' },
  categories: [
    { id: 'frontend/react', label: 'React', description: 'React 生态教程与最佳实践', icon: '⚛️', order: 1 },
    { id: 'frontend/vue', label: 'Vue', description: 'Vue 3 Composition API 实战', icon: '💚', order: 2 },
    { id: 'frontend/css', label: 'CSS', description: '现代 CSS 布局与动画', icon: '🎨', order: 3 },
    { id: 'frontend/javascript', label: 'JavaScript', description: 'ES6+ 核心特性与进阶', icon: '💛', order: 4 },
    { id: 'frontend/typescript', label: 'TypeScript', description: '类型系统与工程化实践', icon: '🔷', order: 5 },
    { id: 'frontend/build-tools', label: '构建工具', description: 'Vite、Webpack、Rollup 配置优化', icon: '📦', order: 6 },
    { id: 'frontend/testing', label: '测试', description: '单元测试、E2E 测试策略', icon: '🧪', order: 7 },
    { id: 'backend/nodejs', label: 'Node.js', description: 'Node.js 后端开发实战', icon: '🟢', order: 10 },
    { id: 'backend/go', label: 'Go', description: 'Go 语言微服务开发', icon: '🐹', order: 11 },
    { id: 'backend/python', label: 'Python', description: 'Python 后端与数据处理', icon: '🐍', order: 12 },
    { id: 'backend/database', label: '数据库', description: 'MySQL、PostgreSQL、Redis 实战', icon: '🗄️', order: 13 },
    { id: 'backend/architecture', label: '架构设计', description: '微服务、DDD、分布式系统', icon: '🏗️', order: 14 },
    { id: 'devops/docker', label: 'Docker', description: '容器化部署与最佳实践', icon: '🐳', order: 20 },
    { id: 'devops/kubernetes', label: 'Kubernetes', description: 'K8s 集群管理与运维', icon: '☸️', order: 21 },
    { id: 'devops/ci-cd', label: 'CI/CD', description: 'GitHub Actions、GitLab CI、ArgoCD', icon: '🔄', order: 22 },
    { id: 'devops/linux', label: 'Linux', description: '系统运维、Shell 脚本、性能调优', icon: '🐧', order: 23 },
    { id: 'algorithms/data-structures', label: '数据结构', description: '栈、队列、树、图、堆', icon: '📊', order: 30 },
    { id: 'algorithms/leetcode', label: 'LeetCode', description: '算法题分类精讲与模板', icon: '💻', order: 31 },
    { id: 'algorithms/system-design', label: '系统设计', description: '高并发、高可用架构设计', icon: '🏛️', order: 32 },
    { id: 'tools/git', label: 'Git', description: '版本控制、工作流、协作规范', icon: '📝', order: 40 },
    { id: 'tools/vscode', label: 'VS Code', description: '编辑器配置、插件推荐、调试技巧', icon: '💙', order: 41 },
    { id: 'tools/productivity', label: '效率工具', description: '终端、笔记、自动化脚本', icon: '⚡', order: 42 },
  ],
};

// ============================================================================
// Query Functions (实际项目中由 contentlayer 提供)
// ============================================================================

/**
 * 获取所有文档 (按日期倒序)
 */
export function getAllDocs(): DocDocument[] {
  return [...allDocs].sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());
}

/**
 * 根据 slug 获取文档
 */
export function getDocBySlug(category: string, slug: string): DocDocument | undefined {
  return allDocs.find((doc) => doc.category === category && doc.slug === slug);
}

/**
 * 根据分类获取文档
 */
export function getDocsByCategory(category: string): DocDocument[] {
  return allDocs
    .filter((doc) => doc.category === category)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
}

/**
 * 根据系列获取文档
 */
export function getDocsBySeries(seriesId: string): DocDocument[] {
  const series = allSeries.find((s) => s.id === seriesId);
  if (!series) return [];
  return series.order
    .map((slug) => allDocs.find((doc) => doc.slug === slug))
    .filter((doc): doc is DocDocument => doc !== undefined);
}

/**
 * 获取系列信息
 */
export function getSeriesById(id: string): SeriesDocument | undefined {
  return allSeries.find((s) => s.id === id);
}

/**
 * 获取所有系列
 */
export function getAllSeries(): SeriesDocument[] {
  return allSeries;
}

/**
 * 获取学习路径
 */
export function getPathById(id: string): PathDocument | undefined {
  return allPaths.find((p) => p.id === id);
}

/**
 * 获取所有学习路径
 */
export function getAllPaths(): PathDocument[] {
  return allPaths;
}

/**
 * 根据标签获取文档
 */
export function getDocsByTag(tag: string): DocDocument[] {
  return allDocs.filter((doc) => doc.tags.includes(tag));
}

/**
 * 获取所有标签及计数
 */
export function getAllTagsWithCount(): Array<{ tag: string; count: number }> {
  const tagCount = new Map<string, number>();
  allDocs.forEach((doc) => {
    doc.tags.forEach((tag) => {
      tagCount.set(tag, (tagCount.get(tag) || 0) + 1);
    });
  });
  return Array.from(tagCount.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * 获取相关文档 (基于标签、分类、系列)
 */
export function getRelatedDocs(doc: DocDocument, limit = 5): DocDocument[] {
  const scored = allDocs
    .filter((d) => d.slug !== doc.slug)
    .map((d) => {
      let score = 0;
      // 同系列权重最高
      if (doc.series && d.series === doc.series) score += 10;
      // 同分类
      if (d.category === doc.category) score += 5;
      // 共同标签
      const commonTags = d.tags.filter((t) => doc.tags.includes(t)).length;
      score += commonTags * 3;
      // 同学习路径
      if (doc.path && d.path === doc.path) score += 3;
      return { doc: d, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.doc);

  return scored;
}

/**
 * 获取上一篇/下一篇 (系列内或分类内)
 */
export function getAdjacentDocs(doc: DocDocument): { prev: DocDocument | null; next: DocDocument | null } {
  let siblings: DocDocument[] = [];

  if (doc.series) {
    siblings = getDocsBySeries(doc.series);
  } else {
    siblings = getDocsByCategory(doc.category);
  }

  const index = siblings.findIndex((d) => d.slug === doc.slug);
  if (index === -1) return { prev: null, next: null };

  return {
    prev: index > 0 ? siblings[index - 1] : null,
    next: index < siblings.length - 1 ? siblings[index + 1] : null,
  };
}

/**
 * 搜索文档 (标题、描述、标签、内容)
 */
export function searchDocs(query: string): DocDocument[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return [];

  return allDocs
    .filter((doc) => {
      if (doc.draft) return false;
      const searchable = [
        doc.title,
        doc.description || '',
        ...doc.tags,
        doc.category,
        doc.body?.rawContent || '',
      ].join(' ').toLowerCase();
      return searchable.includes(lowerQuery);
    })
    .slice(0, 20);
}

/**
 * 构建知识图谱数据
 */
export interface GraphNode {
  id: string;
  label: string;
  type: 'doc' | 'series' | 'tag' | 'category';
  category?: string;
  tags?: string[];
  series?: string;
  path?: string;
  value: number; // 节点大小 (连接数)
  color?: string;
  url?: string;
}

export interface GraphLink {
  source: string;
  target: string;
  type: 'belongs-to' | 'tagged' | 'in-series' | 'in-path' | 'references';
  value: number;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

export function buildGraphData(): GraphData {
  const nodes: GraphNode[] = [];
  const links: GraphLink[] = [];
  const nodeMap = new Map<string, GraphNode>();

  // 添加文档节点
  allDocs.forEach((doc) => {
    const id = `doc:${doc.category}:${doc.slug}`;
    const node: GraphNode = {
      id,
      label: doc.title,
      type: 'doc',
      category: doc.category,
      tags: doc.tags,
      series: doc.series,
      path: doc.path,
      value: 5,
      url: doc.url,
    };
    nodes.push(node);
    nodeMap.set(id, node);
  });

  // 添加系列节点
  allSeries.forEach((series) => {
    const id = `series:${series.id}`;
    const node: GraphNode = {
      id,
      label: series.title,
      type: 'series',
      value: series.order.length * 2,
      color: '#8b5cf6',
    };
    nodes.push(node);
    nodeMap.set(id, node);

    // 系列 -> 文档 连接
    series.order.forEach((slug) => {
      const doc = allDocs.find((d) => d.slug === slug);
      if (doc) {
        const docId = `doc:${doc.category}:${doc.slug}`;
        links.push({ source: id, target: docId, type: 'in-series', value: 2 });
      }
    });
  });

  // 添加标签节点
  const tagCounts = new Map<string, number>();
  allDocs.forEach((doc) => {
    doc.tags.forEach((tag) => {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    });
  });

  tagCounts.forEach((count, tag) => {
    if (count < 2) return; // 只显示至少关联 2 篇文档的标签
    const id = `tag:${tag}`;
    const node: GraphNode = {
      id,
      label: tag,
      type: 'tag',
      value: count * 3,
      color: '#22c55e',
    };
    nodes.push(node);
    nodeMap.set(id, node);
  });

  // 文档 -> 标签 连接
  allDocs.forEach((doc) => {
    const docId = `doc:${doc.category}:${doc.slug}`;
    doc.tags.forEach((tag) => {
      const tagId = `tag:${tag}`;
      if (nodeMap.has(tagId)) {
        links.push({ source: docId, target: tagId, type: 'tagged', value: 1 });
      }
    });
  });

  // 文档 -> 分类 连接
  const categoryNodes = new Map<string, GraphNode>();
  allDocs.forEach((doc) => {
    const catId = `category:${doc.category}`;
    if (!categoryNodes.has(catId)) {
      const catNode: GraphNode = {
        id: catId,
        label: doc.category.split('/').pop() || doc.category,
        type: 'category',
        value: 10,
        color: '#3b82f6',
      };
      categoryNodes.set(catId, catNode);
      nodes.push(catNode);
    }
    const docId = `doc:${doc.category}:${doc.slug}`;
    links.push({ source: catId, target: docId, type: 'belongs-to', value: 1 });
  });

  // 学习路径节点
  allPaths.forEach((path) => {
    const pathId = `path:${path.id}`;
    const pathNode: GraphNode = {
      id: pathId,
      label: path.title,
      type: 'category', // 复用 category 样式
      value: 15,
      color: '#f59e0b',
    };
    nodes.push(pathNode);
    nodeMap.set(pathId, pathNode);

    // 路径 -> 文档/系列 连接 (简化)
    path.phases.forEach((phase) => {
      phase.items.forEach((item) => {
        if (item.type === 'doc') {
          const doc = allDocs.find((d) => d.slug === item.id);
          if (doc) {
            const docId = `doc:${doc.category}:${doc.slug}`;
            links.push({ source: pathId, target: docId, type: 'in-path', value: 1 });
          }
        } else if (item.type === 'series') {
          const seriesId = `series:${item.id}`;
          links.push({ source: pathId, target: seriesId, type: 'in-path', value: 2 });
        }
      });
    });
  });

  return { nodes, links };
}