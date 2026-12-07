import { Metadata } from 'next';
import { getAllDocs, allCategories } from '@/lib/content';
import { DocsListPage } from '@/components/docs/DocsListPage';

export const metadata: Metadata = {
  title: '技术文档',
  description: '浏览所有技术文档与教程，涵盖前端、后端、DevOps、算法等核心技术栈',
};

export default function DocsIndexPage() {
  const docs = getAllDocs().filter(doc => !doc.draft);
  return <DocsListPage docs={docs} title="全部文档" description="浏览所有技术文档与教程" />;
}