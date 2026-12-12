import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_INFO, getRankedAirports } from '../lib/siteData';
import softwareData from '../data/software-columns.json';
import windowsCenter from '../data/windows-center.json';
import softwareArch from '../data/software-architecture.json';
import topicClusters from '../data/topic-clusters.json';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const GET: APIRoute = async () => {
  const articles = await getCollection('articles');
  const aiTools = await getCollection('aiTools');
  const swArticles = await getCollection('softwareArticles');
  const airports = getRankedAirports();

  const tagSet = new Set<string>();
  for (const a of articles) {
    for (const t of a.data.tags) {
      tagSet.add(t);
    }
  }

  const staticPages: SitemapEntry[] = [
    { loc: '/', lastmod: SITE_INFO.lastUpdated, changefreq: 'daily', priority: '1.0' },
    { loc: '/recommend/', lastmod: SITE_INFO.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: '/ranking/', lastmod: SITE_INFO.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: '/reviews/', lastmod: SITE_INFO.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: '/hot-search/', lastmod: SITE_INFO.lastUpdated, changefreq: 'weekly', priority: '0.8' },
    { loc: '/ai-tools/', lastmod: SITE_INFO.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: '/software/', lastmod: SITE_INFO.lastUpdated, changefreq: 'weekly', priority: '0.9' },
    { loc: '/tutorials/', lastmod: SITE_INFO.lastUpdated, changefreq: 'weekly', priority: '0.8' },
    { loc: '/topics/', lastmod: SITE_INFO.lastUpdated, changefreq: 'weekly', priority: '0.8' },
    { loc: '/knowledge/', lastmod: SITE_INFO.lastUpdated, changefreq: 'weekly', priority: '0.8' },
    { loc: '/about/', lastmod: SITE_INFO.lastUpdated, changefreq: 'monthly', priority: '0.6' },
    { loc: '/privacy/', lastmod: SITE_INFO.lastUpdated, changefreq: 'monthly', priority: '0.4' },
    { loc: '/disclaimer/', lastmod: SITE_INFO.lastUpdated, changefreq: 'monthly', priority: '0.4' },
    { loc: '/contact/', lastmod: SITE_INFO.lastUpdated, changefreq: 'monthly', priority: '0.5' },
  ];

  const airportEntries: SitemapEntry[] = airports.map((a) => ({
    loc: a.reviewPath,
    lastmod: a.lastVerified,
    changefreq: 'weekly',
    priority: a.featured ? '0.9' : '0.8',
  }));

  const aiToolEntries: SitemapEntry[] = aiTools.map((t) => ({
    loc: `/ai-tools/${t.data.toolSlug}/`,
    lastmod: t.data.updatedAt,
    changefreq: 'weekly',
    priority: t.data.featured ? '0.8' : '0.7',
  }));

  const platformEntries: SitemapEntry[] = softwareData.platforms.map((p) => ({
    loc: `/software/${p.slug}/`,
    lastmod: SITE_INFO.lastUpdated,
    changefreq: 'weekly',
    priority: '0.8',
  }));

  const columnEntries: SitemapEntry[] = softwareData.columns.map((c) => ({
    loc: `/software/${c.slug}/`,
    lastmod: SITE_INFO.lastUpdated,
    changefreq: 'weekly',
    priority: '0.8',
  }));

  const swArticleEntries: SitemapEntry[] = swArticles.map((s) => ({
    loc: `/software/article/${s.id}/`,
    lastmod: s.data.updatedAt,
    changefreq: 'monthly',
    priority: '0.7',
  }));

  const articleEntries: SitemapEntry[] = articles.map((a) => ({
    loc: `/articles/${a.id}/`,
    lastmod: a.data.updatedAt,
    changefreq: 'monthly',
    priority: a.data.featured ? '0.8' : '0.7',
  }));

  const tagEntries: SitemapEntry[] = [...tagSet].sort().map((tag) => ({
    loc: `/tags/${encodeURIComponent(tag)}/`,
    lastmod: SITE_INFO.lastUpdated,
    changefreq: 'weekly',
    priority: '0.5',
  }));

  const pillarEntries: SitemapEntry[] = topicClusters.pillars
    .filter((p) => p.isNewTopicPage)
    .map((p) => ({
      loc: p.pillarUrl,
      lastmod: SITE_INFO.lastUpdated,
      changefreq: 'weekly',
      priority: '0.8',
    }));

  const windowsCatEntries: SitemapEntry[] = windowsCenter.categories.map((c) => ({
    loc: `/software/windows/${c.slug}/`,
    lastmod: SITE_INFO.lastUpdated,
    changefreq: 'weekly',
    priority: '0.8',
  }));

  const osCatEntries: SitemapEntry[] = softwareArch.platforms.flatMap((os) =>
    os.categories.map((c) => ({
      loc: `/software/${os.slug}/${c.slug}/`,
      lastmod: SITE_INFO.lastUpdated,
      changefreq: 'weekly',
      priority: '0.7',
    }))
  );

  const swCatEntries: SitemapEntry[] = softwareArch.software.flatMap((sw) =>
    sw.categories.map((c) => ({
      loc: `/software/${sw.slug}/${c.slug}/`,
      lastmod: SITE_INFO.lastUpdated,
      changefreq: 'weekly',
      priority: '0.7',
    }))
  );

  const allEntries = [
    ...staticPages,
    ...pillarEntries,
    ...airportEntries,
    ...aiToolEntries,
    ...platformEntries,
    ...windowsCatEntries,
    ...osCatEntries,
    ...columnEntries,
    ...swCatEntries,
    ...swArticleEntries,
    ...articleEntries,
    ...tagEntries,
  ].filter((e) => !e.loc.startsWith('/go/') && e.loc !== '/go.html');

  if (allEntries.length > 50000) {
    throw new Error(`Sitemap exceeds 50,000 URL protocol limit (${allEntries.length})`);
  }

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...allEntries.map(
      (e) =>
        `  <url>\n    <loc>${SITE_INFO.domain}${e.loc}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    ),
    '</urlset>',
  ].join('\n');

  return new Response(xml + '\n', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
