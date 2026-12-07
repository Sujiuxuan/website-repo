import { Metadata } from 'next';
import { getAllPaths } from '@/lib/content';
import { PathsListPage } from '@/components/paths/PathsListPage';

export const metadata: Metadata = {
  title: '学习路径',
  description: '职业成长路线图：前端、后端、全栈工程师的完整学习路径规划',
};

export default function PathsIndexPage() {
  const paths = getAllPaths();
  return <PathsListPage paths={paths} />;
}