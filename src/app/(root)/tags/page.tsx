import { Metadata } from 'next';
import { getAllDocs, getAllTagsWithCount } from '@/lib/content';
import { TagsPage } from '@/components/tags/TagsPage';

export const metadata: Metadata = {
  title: '标签云',
  description: '按技术标签浏览所有文档，快速定位感兴趣的技术领域',
};

export default function TagsIndexPage() {
  const tags = getAllTagsWithCount();
  const totalDocs = getAllDocs().length;
  return <TagsPage tags={tags} totalDocs={totalDocs} />;
}