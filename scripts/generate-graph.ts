#!/usr/bin/env tsx

import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { buildGraphData, allDocs, allSeries, allPaths } from '../src/lib/content';

const OUTPUT_DIR = join(process.cwd(), 'public', 'data');
const OUTPUT_FILE = join(OUTPUT_DIR, 'graph.json');

function main() {
  console.log('📊 Generating knowledge graph data...\n');

  // 确保输出目录存在
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // 构建图谱数据
  const graphData = buildGraphData();

  // 添加元数据
  const output = {
    meta: {
      generatedAt: new Date().toISOString(),
      version: '1.0',
      stats: {
        nodes: graphData.nodes.length,
        links: graphData.links.length,
        docs: graphData.nodes.filter((n) => n.type === 'doc').length,
        series: graphData.nodes.filter((n) => n.type === 'series').length,
        tags: graphData.nodes.filter((n) => n.type === 'tag').length,
        categories: graphData.nodes.filter((n) => n.type === 'category').length,
        paths: graphData.nodes.filter((n) => n.type === 'path').length,
      },
    },
    nodes: graphData.nodes,
    links: graphData.links,
  };

  // 写入文件
  writeFileSync(OUTPUT_FILE, JSON.stringify(output, null, 2));

  console.log(`✅ Graph data generated: ${OUTPUT_FILE}`);
  console.log(`   Nodes: ${output.meta.stats.nodes}`);
  console.log(`   Links: ${output.meta.stats.links}`);
  console.log(`   Docs: ${output.meta.stats.docs}`);
  console.log(`   Series: ${output.meta.stats.series}`);
  console.log(`   Tags: ${output.meta.stats.tags}`);
  console.log(`   Categories: ${output.meta.stats.categories}`);
  console.log(`   Paths: ${output.meta.stats.paths}`);
}

main();