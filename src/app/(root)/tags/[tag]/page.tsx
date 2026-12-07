import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDocsByTag, getAllTagsWithCount } from '@/lib/content';
import { TagDetailPage } from '@/components/tags/TagDetailPage';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

interface PageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const { getAllTagsWithCount } = await import('@/lib/content');
  return getAllTagsWithCount().map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tag } = await params;
  return {
    title: `标签: ${tag}`,
    description: `浏览所有标记为 "${tag}" 的技术文档`,
  };
}

export default async function TagPage({ params }: PageProps) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const docs = getDocsByTag(decodedTag);
  const allTags = getAllTagsWithCount();

  if (!allTags.find(t => t.tag === decodedTag)) {
    notFound();
  }

  return (
    <div className="tag-page">
      <Breadcrumb
        items={[
          { label: '首页', href: '/' },
          { label: '标签', href: '/tags' },
          { label: decodedTag, href: `/tags/${decodedTag}` },
        ]}
      />

      <TagDetailPage tag={decodedTag} docs={docs} />
    </div>
  );
}