import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPathById, getAllPaths } from '@/lib/content';
import { PathPageContent } from '@/components/paths/PathPageContent';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const { allPaths } = await import('@/lib/content');
  return allPaths.map((path) => ({ id: path.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const path = getPathById(id);

  if (!path) {
    return { title: '学习路径不存在' };
  }

  return {
    title: path.title,
    description: path.description,
    openGraph: {
      title: path.title,
      description: path.description,
      type: 'website',
      images: path.cover ? [path.cover] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: path.title,
      description: path.description,
      images: path.cover ? [path.cover] : [],
    },
  };
}

export default async function PathPage({ params }: PageProps) {
  const { id } = await params;
  const path = getPathById(id);

  if (!path) {
    notFound();
  }

  const allPaths = getAllPaths();

  return (
    <div className="path-page">
      <Breadcrumb
        items={[
          { label: '首页', href: '/' },
          { label: '学习路径', href: '/paths' },
          { label: path.title, href: `/paths/${id}` },
        ]}
      />

      <PathPageContent path={path} allPaths={allPaths} />
    </div>
  );
}