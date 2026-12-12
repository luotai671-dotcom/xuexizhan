import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getRankedAirports } from '../lib/siteData';
import softwareData from '../data/software-columns.json';

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles');
  const aiTools = await getCollection('aiTools');
  const swArticles = await getCollection('softwareArticles');
  const airports = getRankedAirports();

  const index = [
    ...airports.map((a) => ({
      title: `${a.name}（Rank #${a.rank} · ${a.startingPrice}）`,
      description: a.summary,
      url: a.reviewPath,
      type: '机场测评',
      keywords: [a.name, a.slug, a.lineType, a.protocol, a.coupon, a.startingPrice],
    })),
    ...aiTools.map((t) => ({
      title: `${t.data.name}（${t.data.category}）`,
      description: t.data.summary,
      url: `/ai-tools/${t.data.toolSlug}/`,
      type: 'AI工具教程',
      keywords: [t.data.name, t.data.toolSlug, t.data.developer, t.data.category, ...t.data.platforms],
    })),
    ...softwareData.platforms.map((p) => ({
      title: `${p.name} 软件与网络专题`,
      description: p.description,
      url: `/software/${p.slug}/`,
      type: '系统专题',
      keywords: [p.name, p.slug, ...p.topics],
    })),
    ...softwareData.columns.map((c) => ({
      title: `${c.name} 独立专栏`,
      description: c.description,
      url: `/software/${c.slug}/`,
      type: '软件专栏',
      keywords: [c.name, c.slug, c.tagline, ...c.platforms],
    })),
    ...swArticles.map((s) => ({
      title: s.data.title,
      description: s.data.description,
      url: `/software/article/${s.id}/`,
      type: '软件教程',
      keywords: [s.data.columnSlug, s.data.os, s.data.topic],
    })),
    ...articles.map((art) => ({
      title: art.data.title,
      description: art.data.description,
      url: `/articles/${art.id}/`,
      type: art.data.category,
      keywords: [art.data.category, ...art.data.tags],
    })),
  ];

  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
