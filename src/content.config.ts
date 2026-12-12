import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      '机场推荐与购买指南',
      'IEPL/IPLC线路知识',
      'VPN与代理协议',
      'AI工具热门搜索',
      'Windows与macOS教程',
      'Linux与移动设备教程',
      '代理客户端与常见问题',
    ]),
    tags: z.array(z.string()).default([]),
    publishedAt: z.string(),
    updatedAt: z.string(),
    featured: z.boolean().default(false),
    readingMinutes: z.number().default(6),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
  }),
});

const airports = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/airports' }),
  schema: z.object({
    airportSlug: z.string(),
    title: z.string(),
    description: z.string(),
    updatedAt: z.string(),
    highlights: z.array(z.string()).default([]),
    suitableFor: z.array(z.string()).default([]),
    cautions: z.array(z.string()).default([]),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
  }),
});

const aiTools = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/ai-tools' }),
  schema: z.object({
    toolSlug: z.string(),
    name: z.string(),
    developer: z.string(),
    officialUrl: z.string(),
    category: z.enum([
      'AI对话',
      'AI搜索',
      'AI写作',
      'AI办公',
      'AI绘画',
      'AI视频',
      'AI编程',
      'AI智能体',
      'AI自动化',
      'AI数据分析',
      'AI音乐',
      'AI翻译',
      'AI教育',
      'AI设计',
    ]),
    platforms: z.array(z.string()).default([]),
    pricingModel: z.string(),
    startingPrice: z.string(),
    summary: z.string(),
    updatedAt: z.string(),
    featured: z.boolean().default(false),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
  }),
});

const softwareArticles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/software' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    columnSlug: z.string(),
    os: z.string(),
    topic: z.string(),
    updatedAt: z.string(),
    officialSource: z.string(),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { articles, airports, aiTools, softwareArticles };
