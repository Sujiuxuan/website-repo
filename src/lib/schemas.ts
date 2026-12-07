import { z } from 'zod';

/**
 * Front Matter Schemas for Content Validation
 * 用于验证 Markdown/JSON 文件的 Front Matter 结构
 */

// 基础字段
const baseFields = {
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  category: z.string().min(1, 'Category is required'),
  tags: z.array(z.string()).min(1, 'At least one tag is required'),
  author: z.string().default('xunmeng'),
  date: z.string().optional(),
  updated: z.string().optional(),
  draft: z.boolean().default(false),
};

// 文档 Front Matter
export const docSchema = z.object({
  ...baseFields,
  series: z.string().optional(),
  order: z.number().int().positive().optional(),
  path: z.string().optional(),
  pathOrder: z.number().int().positive().optional(),
  description: z.string().optional(),
  cover: z.string().url().optional().or(z.string().startsWith('/')),
  encrypt: z.boolean().default(false),
  password: z.string().optional(),
  toc: z.boolean().default(true),
  math: z.boolean().default(false),
  mermaid: z.boolean().default(false),
});

// 笔记 Front Matter
export const noteSchema = z.object({
  ...baseFields,
  description: z.string().optional(),
});

// 系列配置
export const seriesSchema = z.object({
  id: z.string().min(1, 'Series ID is required').regex(/^[a-z0-9-]+$/, 'Series ID must be lowercase alphanumeric with hyphens'),
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  cover: z.string().url().optional().or(z.string().startsWith('/')),
  order: z.array(z.string().min(1)).min(1, 'Series must have at least one document'),
  meta: z.object({
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
    estimatedHours: z.number().int().positive().optional(),
    prerequisites: z.array(z.string()).optional(),
  }).optional(),
});

// 学习路径配置
export const pathSchema = z.object({
  id: z.string().min(1, 'Path ID is required').regex(/^[a-z0-9-]+$/, 'Path ID must be lowercase alphanumeric with hyphens'),
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  cover: z.string().url().optional().or(z.string().startsWith('/')),
  phases: z.array(z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    items: z.array(z.object({
      type: z.enum(['doc', 'series', 'path']),
      id: z.string().min(1),
    })).min(1),
  })).min(1, 'Path must have at least one phase'),
});

// 分类配置
export const categorySchema = z.object({
  categories: z.array(z.object({
    id: z.string().min(1),
    label: z.string().min(1),
    description: z.string().optional(),
    icon: z.string().optional(),
    order: z.number().int().optional(),
  })).min(1),
});

// 标签配置
export const tagsSchema = z.object({
  tags: z.array(z.object({
    id: z.string().min(1),
    label: z.string().min(1),
    description: z.string().optional(),
    color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
  })).min(1),
});

// 作者配置
export const authorsSchema = z.object({
  authors: z.array(z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    avatar: z.string().url().optional(),
    bio: z.string().optional(),
    links: z.object({
      github: z.string().url().optional(),
      twitter: z.string().url().optional(),
      website: z.string().url().optional(),
    }).optional(),
  })).min(1),
});

// 类型导出
export type DocFrontMatter = z.infer<typeof docSchema>;
export type NoteFrontMatter = z.infer<typeof noteSchema>;
export type SeriesConfig = z.infer<typeof seriesSchema>;
export type PathConfig = z.infer<typeof pathSchema>;
export type CategoryConfig = z.infer<typeof categorySchema>;
export type TagsConfig = z.infer<typeof tagsSchema>;
export type AuthorsConfig = z.infer<typeof authorsSchema>;