import { MetadataRoute } from 'next';
import { getAllDocs, getAllSeries, getAllPaths, allCategories } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://xunmeng.dev';
  const lastModified = new Date();

  // 静态页面
  const staticPages = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/docs`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/series`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/paths`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tags`,
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/categories`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: `${baseUrl}/graph`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/search`,
      lastModified,
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    },
  ];

  // 文档页面
  const docPages = getAllDocs()
    .filter((doc) => !doc.draft)
    .map((doc) => ({
      url: `${baseUrl}${doc.url}`,
      lastModified: doc.updated ? new Date(doc.updated) : new Date(doc.date || lastModified),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));

  // 系列页面
  const seriesPages = getAllSeries().map((series) => ({
    url: `${baseUrl}/series/${series.id}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // 学习路径页面
  const pathPages = getAllPaths().map((path) => ({
    url: `${baseUrl}/paths/${path.id}`,
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  // 分类页面
  const categoryPages = allCategories.categories.map((cat) => ({
    url: `${baseUrl}/categories/${cat.id}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // 标签页面 - 从文档中提取所有标签
  const allTags = new Set<string>();
  getAllDocs().forEach((doc) => {
    doc.tags.forEach((tag) => allTags.add(tag));
  });
  const tagPages = Array.from(allTags).map((tag) => ({
    url: `${baseUrl}/tags/${tag}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...docPages,
    ...seriesPages,
    ...pathPages,
    ...categoryPages,
    ...tagPages,
  ];
}