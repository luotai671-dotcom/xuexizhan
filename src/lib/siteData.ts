import servicesData from '../data/services.json';
import rankingData from '../data/ranking-order.json';

export interface AirportService {
  id: number;
  slug: string;
  name: string;
  featured: boolean;
  fixedRank: number | null;
  affiliateUrl: string;
  inviteCode: string;
  coupon: string;
  startingPrice: string;
  priceNumber: number;
  lineType: string;
  lineVerified: boolean;
  protocol: string;
  tier: string;
  summary: string;
  lastVerified: string;
}

export interface RankedAirport extends AirportService {
  rank: number;
  lockType: string;
  goPath: string;
  reviewPath: string;
}

export const SITE_INFO = {
  name: '机场学习站',
  domain: 'https://jichangxxz.homes',
  tagline: '机场推荐 · 独立测评 · IEPL/IPLC线路 · VLESS协议 · AI工具与全平台软件教程',
  description:
    '机场学习站（jichangxxz.homes）提供客观透明的23家机场资料库、固定排位榜单、IEPL/IPLC专线与VLESS协议知识、AI工具导航及全平台客户端软件教程。',
  lastUpdated: '2026-12-12',
};

export const MAIN_NAV = [
  { label: '首页', href: '/' },
  { label: '机场推荐', href: '/recommend/' },
  { label: '机场排行榜', href: '/ranking/' },
  { label: '机场测评', href: '/reviews/' },
  { label: '热门搜索', href: '/hot-search/' },
  { label: 'AI工具', href: '/ai-tools/' },
  { label: '软件教程', href: '/software/' },
  { label: '网络知识', href: '/knowledge/' },
  { label: '关于本站', href: '/about/' },
] as const;

export const LEFT_SIDEBAR_NAV = [
  { label: '机场推荐导航', href: '/recommend/', badge: '精选' },
  { label: '机场排行榜', href: '/ranking/', badge: '23家' },
  { label: '机场测评', href: '/reviews/', badge: '独立' },
  { label: '便宜机场', href: '/recommend/#budget', badge: '8元起' },
  { label: 'IEPL/IPLC知识', href: '/knowledge/#lines', badge: '专线' },
  { label: 'VLESS协议', href: '/knowledge/#vless', badge: '协议' },
  { label: 'VPN教程', href: '/knowledge/#vpn', badge: '基础' },
  { label: '客户端教程', href: '/topics/proxy-clients/', badge: '全平台' },
  { label: 'AI工具', href: '/ai-tools/', badge: '效率' },
  { label: '软件教程', href: '/software/', badge: '指南' },
] as const;

const serviceMap = new Map<string, AirportService>(
  (servicesData.services as AirportService[]).map((s) => [s.slug, s])
);

export function getRankedAirports(): RankedAirport[] {
  return rankingData.order
    .map((entry) => {
      const svc = serviceMap.get(entry.slug);
      if (!svc) return null;
      return {
        ...svc,
        rank: entry.rank,
        lockType: entry.lockType,
        goPath: `/go/${svc.slug}/`,
        reviewPath: `/airport/${svc.slug}/`,
      };
    })
    .filter((item): item is RankedAirport => item !== null);
}

export function getAirportBySlug(slug: string): RankedAirport | undefined {
  return getRankedAirports().find((item) => item.slug === slug);
}

export function getFeaturedAirport(): RankedAirport {
  const ranked = getRankedAirports();
  return ranked.find((a) => a.slug === 'shandianshu') ?? ranked[0];
}

export function getBudgetAirports(): RankedAirport[] {
  return getRankedAirports().filter((a) => a.priceNumber <= 15);
}

export function getRankingMeta() {
  return rankingData.meta;
}
