import { Metadata } from 'next';
import { allCategories } from '@/lib/content';
import { CategoriesPage } from '@/components/categories/CategoriesPage';

export const metadata: Metadata = {
  title: '分类目录',
  description: '按技术分类浏览所有文档，构建系统化知识体系',
};

export default function CategoriesIndexPage() {
  return <CategoriesPage categories={allCategories.categories} />;
}