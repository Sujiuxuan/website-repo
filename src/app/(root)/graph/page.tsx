'use client';

import { useEffect, useRef, useState } from 'react';
import { Metadata } from 'next';
import { cn } from '@/lib/utils';
import { buildGraphData, GraphData } from '@/lib/content';
import { Search, Filter, Layers, Maximize, Minimize, Download, RotateCcw, Target, Tag, FolderGit2, BookOpen, ArrowRight } from 'lucide-react';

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

const NODE_SIZES = {
  doc: 4,
  series: 8,
  tag: 6,
  category: 10,
  path: 12,
};

export default function GraphPage() {
  const graphRef = useRef<HTMLDivElement>(null);
  const graphInstanceRef = useRef<any>(null);
  const [graphData, setGraphData] = useState<GraphData | null>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [filter, setFilter] = useState<{ type?: string; search: string }>({ search: '' });
  const [layout, setLayout] = useState<'3d' | '2d'>('3d');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [THREE, setTHREE] = useState<any>(null);
  const [ForceGraphLib, setForceGraphLib] = useState<any>(null);

  // 加载图谱数据
  useEffect(() => {
    const data = buildGraphData();
    setGraphData(data);
  }, []);

  // 加载动态库
  useEffect(() => {
    const loadLibs = async () => {
      const [threeModule, forceGraphModule] = await Promise.all([
        import('three'),
        layout === '3d' ? import('3d-force-graph') : import('force-graph'),
      ]);
      setTHREE(threeModule.default || threeModule);
      setForceGraphLib(forceGraphModule.default || forceGraphModule);
    };
    loadLibs();
  }, [layout]);

  // 初始化图谱
  useEffect(() => {
    if (!graphRef.current || !graphData || !THREE || !ForceGraphLib) return;

    const graph = ForceGraphLib()(graphRef.current)
      .graphData(graphData)
      .nodeId('id')
      .nodeLabel('label')
      .nodeColor((node: any) => node.color || NODE_COLORS[node.type as keyof typeof NODE_COLORS] || '#6366f1')
      .nodeVal((node: any) => node.value || NODE_SIZES[node.type as keyof typeof NODE_SIZES] || 4)
      .nodeThreeObject((node: any) => {
        const sprite = new THREE.Sprite(
          new THREE.SpriteMaterial({
            color: node.color || NODE_COLORS[node.type as keyof typeof NODE_COLORS] || '#6366f1',
            transparent: true,
            opacity: 0.9,
          })
        );
        sprite.scale.set(node.value * 2, node.value * 2, 1);
        return sprite;
      })
      .linkColor('#64748b')
      .linkOpacity(0.3)
      .linkWidth(1)
      .linkDirectionalArrowLength(4)
      .linkDirectionalArrowColor('#94a3b8')
      .linkDirectionalArrowRelPos(1)
      .onNodeClick((node: any) => {
        setSelectedNode(node);
        if (node.url) {
          window.open(node.url, '_blank');
        }
      })
      .onNodeHover((node: any) => {
        graphRef.current!.style.cursor = node ? 'pointer' : 'default';
      })
      .backgroundColor('#0a0a0a')
      .showNavInfo(false)
      .enableNodeDrag(true)
      .enableNavigationControls(true)
      .enablePointerInteraction(true);

    if (layout === '3d') {
      graph.nodeThreeObjectExtend(true).enableNavigationControls(true);
    }

    graphInstanceRef.current = graph;

    setTimeout(() => {
      graph.zoomToFit(100, 500);
    }, 500);

    return () => {
      graphInstanceRef.current = null;
    };
  }, [graphRef.current, graphData, THREE, ForceGraphLib, layout]);

  // 过滤节点
  useEffect(() => {
    if (!graphInstanceRef.current || !graphData) return;

    const filteredNodes = graphData.nodes.filter((node) => {
      const matchesSearch = node.label.toLowerCase().includes(filter.search.toLowerCase());
      const matchesType = !filter.type || node.type === filter.type;
      return matchesSearch && matchesType;
    });

    const filteredLinks = graphData.links.filter((link) => {
      const sourceExists = filteredNodes.some((n) => n.id === link.source);
      const targetExists = filteredNodes.some((n) => n.id === link.target);
      return sourceExists && targetExists;
    });

    graphInstanceRef.current.graphData({
      nodes: filteredNodes,
      links: filteredLinks,
    });
  }, [filter, graphData]);

  const handleFullscreen = () => {
    if (graphRef.current) {
      if (!isFullscreen) {
        graphRef.current.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  const resetView = () => {
    graphInstanceRef.current?.zoomToFit(100, 500);
  };

  const exportData = () => {
    if (!graphData) return;
    const blob = new Blob([JSON.stringify(graphData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `knowledge-graph-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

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
          <div className="graph-controls">
            <div className="control-group">
              <label htmlFor="graph-search" className="sr-only">搜索节点</label>
              <div className="search-input-wrapper">
                <Search className="search-input-icon" />
                <input
                  id="graph-search"
                  type="search"
                  className="search-input"
                  placeholder="搜索节点..."
                  value={filter.search}
                  onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                />
              </div>
            </div>
            <div className="control-group">
              <label htmlFor="graph-filter" className="sr-only">按类型筛选</label>
              <select
                id="graph-filter"
                className="filter-select"
                value={filter.type || ''}
                onChange={(e) => setFilter({ ...filter, type: e.target.value || undefined })}
              >
                <option value="">全部类型</option>
                <option value="doc">文档</option>
                <option value="series">系列</option>
                <option value="tag">标签</option>
                <option value="category">分类</option>
                <option value="path">路径</option>
              </select>
            </div>
            <button className="control-btn" onClick={resetView} title="重置视角">
              <RotateCcw className="w-4 h-4" />
            </button>
            <button className="control-btn" onClick={handleFullscreen} title={isFullscreen ? '退出全屏' : '全屏'}>
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
            <button className="control-btn" onClick={exportData} title="导出数据">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="graph-container-wrapper">
        <div
          ref={graphRef}
          className={cn('graph-container', isFullscreen && 'fullscreen')}
          role="application"
          aria-label="知识图谱可视化"
        />

        <div className="graph-legend" role="legend" aria-label="图例">
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: NODE_COLORS.doc }} />
            <span>文档 ({stats.docs})</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: NODE_COLORS.series }} />
            <span>系列 ({stats.series})</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: NODE_COLORS.tag }} />
            <span>标签 ({stats.tags})</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: NODE_COLORS.category }} />
            <span>分类 ({stats.categories})</span>
          </div>
          <div className="legend-item">
            <span className="legend-color" style={{ backgroundColor: NODE_COLORS.path }} />
            <span>路径 ({stats.paths})</span>
          </div>
        </div>

        {selectedNode && (
          <div className="node-detail-panel" role="dialog" aria-label="节点详情">
            <div className="node-detail-header">
              <h3 className="node-detail-title">{selectedNode.label}</h3>
              <button
                className="node-detail-close"
                onClick={() => setSelectedNode(null)}
                aria-label="关闭"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
            <div className="node-detail-content">
              <span className={cn('badge', `badge-${selectedNode.type}`)}>
                {selectedNode.type === 'doc' ? '文档' :
                 selectedNode.type === 'series' ? '系列' :
                 selectedNode.type === 'tag' ? '标签' :
                 selectedNode.type === 'category' ? '分类' : '路径'}
              </span>
              {selectedNode.category && (
                <span className="badge badge-outline">
                  <FolderGit2 className="w-3 h-3 mr-1" />
                  {selectedNode.category}
                </span>
              )}
              {selectedNode.tags && selectedNode.tags.length > 0 && (
                <div className="node-tags">
                  {selectedNode.tags.map((tag: string) => (
                    <span key={tag} className="badge badge-outline">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {selectedNode.url && (
                <a href={selectedNode.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm mt-4">
                  查看详情
                  <ArrowRight className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="graph-instructions">
        <h3>操作说明</h3>
        <ul>
          <li><kbd>鼠标拖拽</kbd> 旋转视角 (3D) / 平移 (2D)</li>
          <li><kbd>滚轮</kbd> 缩放</li>
          <li><kbd>点击节点</kbd> 选中并跳转详情页</li>
          <li><kbd>悬停节点</kbd> 查看标签</li>
          <li><kbd>拖拽节点</kbd> 重新布局</li>
        </ul>
      </div>
    </div>
  );
}