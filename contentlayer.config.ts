import { defineDocumentType, makeSource } from 'contentlayer2/source-files';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeKatex from 'rehype-katex';
import remarkGfm from 'remark-gfm';

export const Doc = defineDocumentType(() => ({
  name: 'Doc',
  filePathPattern: `docs/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    slug: { type: 'string', required: true },
    category: { type: 'string', required: true },
    tags: { type: 'list', of: { type: 'string' }, required: true },
    series: { type: 'string', required: false },
    order: { type: 'number', required: false },
    path: { type: 'string', required: false },
    pathOrder: { type: 'number', required: false },
    description: { type: 'string', required: false },
    cover: { type: 'string', required: false },
    author: { type: 'string', required: false, default: 'xunmeng' },
    date: { type: 'date', required: false },
    updated: { type: 'date', required: false },
    draft: { type: 'boolean', required: false, default: false },
    encrypt: { type: 'boolean', required: false, default: false },
    password: { type: 'string', required: false },
    toc: { type: 'boolean', required: false, default: true },
    math: { type: 'boolean', required: false, default: false },
    mermaid: { type: 'boolean', required: false, default: false },
  },
  computedFields: {
    url: { type: 'string', resolve: (doc) => `/docs/${doc.category}/${doc.slug}` },
    readingTime: { 
      type: 'string', 
      resolve: (doc) => {
        try {
          const content = doc.body?.rawContent || '';
          return `${Math.ceil(content.length / 500)} min read`;
        } catch {
          return '0 min read';
        }
      } 
    },
    wordCount: { 
      type: 'number', 
      resolve: (doc) => {
        try {
          const content = doc.body?.rawContent || '';
          return content.split(/\s+/).length;
        } catch {
          return 0;
        }
      } 
    },
    headings: { 
      type: 'json', 
      resolve: (doc) => {
        try {
          const content = doc.body?.rawContent || '';
          const regex = /^(#{2,4})\s+(.+)$/gm;
          const headings = [];
          let match;
          while ((match = regex.exec(content)) !== null) {
            headings.push({ level: match[1]?.length ?? 0, text: match[2]?.trim() ?? '' });
          }
          return headings;
        } catch {
          return [];
        }
      } 
    },
  },
}));

export const Note = defineDocumentType(() => ({
  name: 'Note',
  filePathPattern: `notes/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    slug: { type: 'string', required: true },
    category: { type: 'string', required: true },
    tags: { type: 'list', of: { type: 'string' }, required: true },
    description: { type: 'string', required: false },
    author: { type: 'string', required: false, default: 'xunmeng' },
    date: { type: 'date', required: false },
    updated: { type: 'date', required: false },
    draft: { type: 'boolean', required: false, default: false },
  },
  computedFields: {
    url: { type: 'string', resolve: (doc) => `/notes/${doc.category}/${doc.slug}` },
  },
}));

export const Series = defineDocumentType(() => ({
  name: 'Series',
  filePathPattern: `series/*.json`,
  contentType: 'data',
  fields: {
    id: { type: 'string', required: true },
    title: { type: 'string', required: true },
    description: { type: 'string', required: true },
    cover: { type: 'string', required: false },
    order: { type: 'list', of: { type: 'string' }, required: true },
    meta: {
      type: 'json',
      required: false,
    },
  },
}));

export const Path = defineDocumentType(() => ({
  name: 'Path',
  filePathPattern: `paths/*.json`,
  contentType: 'data',
  fields: {
    id: { type: 'string', required: true },
    title: { type: 'string', required: true },
    description: { type: 'string', required: false },
    cover: { type: 'string', required: false },
    phases: {
      type: 'json',
      required: true,
    },
  },
}));

export const Category = defineDocumentType(() => ({
  name: 'Category',
  filePathPattern: `meta/categories.json`,
  contentType: 'data',
  fields: {
    categories: { type: 'json', required: true },
  },
}));

export const Tags = defineDocumentType(() => ({
  name: 'Tags',
  filePathPattern: `meta/tags.json`,
  contentType: 'data',
  fields: {
    tags: { type: 'json', required: true },
  },
}));

export const Authors = defineDocumentType(() => ({
  name: 'Authors',
  filePathPattern: `meta/authors.json`,
  contentType: 'data',
  fields: {
    authors: { type: 'json', required: true },
  },
}));

export default makeSource({
  contentDirPath: 'content',
  documentTypes: [Doc, Note, Series, Path, Category, Tags, Authors],
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: 'wrap' }],
      rehypeKatex,
    ],
  },
  onSuccess: async (importData: any) => {
    try {
      const count = importData?.documents?.length ?? importData?.allDocuments?.length ?? 0;
      console.log(`Contentlayer built successfully: ${count} documents`);
    } catch {
      console.log('Contentlayer built successfully');
    }
  },
});
