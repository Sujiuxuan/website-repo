import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDocsByCategory, allCategories } from '@/lib/content';
import { CategoryDetailPage } from '@/components/categories/CategoryDetailPage';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const { allCategories } = await import('@/lib/content');
  return allCategories.categories.map((cat) => ({ category: cat.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = allCategories.categories.find(c => c.id === category);
  return {
    title: `分类: ${cat?.label || category}`,
    description: cat?.description || `浏览 ${cat?.label || category} 分类下的所有技术文档`,
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const cat = allCategories.categories.find(c => c.id === category);

  if (!cat) {
    notFound();
  }

  const docs = getDocsByCategory(category);

  return (
    <div className="category-page">
      <Breadcrumb
        items={[
          { label: '首页', href: '/' },
          { label: '分类', href: '/categories' },
          { label: cat.label, href: `/categories/${category}` },
        ]}
      />

      <CategoryDetailPage category={cat} docs={docs} />
    </div>
  );
}