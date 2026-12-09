'use client';

import { useEffect, useRef, useState } from 'react';
import { Metadata } from 'next';
import { cn } from '@/lib/utils';
import { buildGraphData, GraphData } from '@/lib/content';
import { Search, Filter, RotateCcw, Target, Tag, FolderGit2, BookOpen, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: '知识图谱',
  description: '可视化技术知识关联网络，发现隐性联系，构建立体知识体系',
};

const NODE_COLORS = {
  doc: '#3b82f6',
  series: '#8b5cf6',
  tag: '#22c55e',
  category: '#f59e0b',
  path: '#ec4899',
};

export default function GraphPage() {
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [filter, setFilter] = useState<{ type?: string; search: string }>({ search: '' });

  // 加载图谱数据
  useEffect(() => {
    const data = buildGraphData();
    setGraphData(data);
  }, []);

  if (!graphData) {
    return (
      <div className="graph-page-loading">
        <div className="loading-spinner" />
        <p>正在加载知识图谱...</p>
      </div>
    );
  }

  const stats = {
    nodes: graphData.nodes.length,
    links: graphData.links.length,
    docs: graphData.nodes.filter((n) => n.type === 'doc').length,
    series: graphData.nodes.filter((n) => n.type === 'series').length,
    tags: graphData.nodes.filter((n) => n.type === 'tag').length,
    categories: graphData.nodes.filter((n) => n.type === 'category').length,
    paths: graphData.nodes.filter((n) => n.type === 'path').length,
  };

  return (
    <div className="graph-page">
      <div className="graph-header">
        <div className="graph-header-left">
          <h1 className="graph-title">知识图谱</h1>
          <p className="graph-description">
            可视化 {stats.docs} 篇文档、{stats.series} 个系列、{stats.tags} 个标签的关联网络
          </p>
        </div>
        <div className="graph-header-right">
          <div className="graph-stats" role="list" aria-label="图谱统计">
            <div className="stat-item" role="listitem">
              <Target className="w-4 h-4" />
              <span>{stats.nodes} 节点</span>
            </div>
            <div className="stat-item" role="listitem">
              <RotateCcw className="w-4 h-4" />
              <span>{stats.links} 连接</span>
            </div>
          </div>
        </div>
      </div>

      <div className="graph-container-wrapper" style={{ minHeight: '600px' }}>
        <div className="bg-background-elevated border border-border flex items-center justify-center p-8">
          <p className="text-foreground-muted">知识图谱可视化功能正在完善中，请查看下方统计信息</p>
        </div>
      </div>

      <div className="mt-8 p-4 bg-background-muted rounded-lg">
        <h3 className="text-foreground font-semibold mb-4">图谱统计</h3>
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 bg-background p-4 rounded-lg">
            <p className="text-foreground-subtle text-sm">文档节点</p>
            <p className="text-primary text-xl font-bold">{stats.docs}</p>
          </div>
          <div className="flex-1 bg-background p-4 rounded-lg">
            <p className="text-foreground-subtle text-sm">系列节点</p>
            <p className="text-primary text-xl font-bold">{stats.series}</p>
          </div>
          <div className="flex-1 bg-background p-4 rounded-lg">
            <p className="text-foreground-subtle text-sm">标签节点</p>
            <p className="text-primary text-xl font-bold">{stats.tags}</p>
          </div>
          <div className="flex-1 bg-background p-4 rounded-lg">
            <p className="text-foreground-subtle text-sm">分类节点</p>
            <p className="text-primary text-xl font-bold">{stats.categories}</p>
          </div>
          <div className="flex-1 bg-background p-4 rounded-lg">
            <p className="text-foreground-subtle text-sm">路径节点</p>
            <p className="text-primary text-xl font-bold">{stats.paths}</p>
          </div>
        </div>
      </div>
    </div>
  );
}