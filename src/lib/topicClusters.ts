import topicData from '../data/topic-clusters.json';

export interface SecondaryTopic {
  name: string;
  url: string;
}

export interface PillarTopic {
  id: string;
  slug: string;
  name: string;
  title: string;
  pillarUrl: string;
  isNewTopicPage: boolean;
  isProxyRelevant: boolean;
  description: string;
  secondaryTopics: SecondaryTopic[];
  faqs?: Array<{ question: string; answer: string }>;
}

export const ALL_PILLARS: PillarTopic[] = topicData.pillars as PillarTopic[];

const pillarById = new Map(ALL_PILLARS.map((p) => [p.id, p]));

const PROXY_RELEVANT_SOFTWARE_SLUGS = new Set([
  'clash-verge-rev-setup',
  'clash-verge-rev-script',
  'clash-verge-rev-win-troubleshooting',
  'clash-meta-core',
  'clash-meta-systemd',
  'clash-meta-windows-kernel',
  'sing-box-intro',
  'sing-box-linux-server',
  'sing-box-troubleshooting',
  'sing-box-windows-config',
  'os-windows-network-reset',
  'win11-proxy-disconnect-fix',
  'win-wsl2-dns-network-fix',
  'win-system-proxy-vs-tun-mode',
  'win-terminal-proxy-env-setup',
  'win-browser-doh-uwp-loopback',
  'win-wintun-driver-conflict-fix',
  'win-clash-verge-rev-rules-workflow',
  'os-linux-ops',
  'os-macos-permissions',
  'os-ios-appstore-safety',
  'os-android-install-battery',
  'git-setup-proxy',
]);

export function resolveArticleCluster(slug: string, category: string): {
  pillar: PillarTopic;
  isProxyRelevant: boolean;
  pitch: string;
} {
  if (slug === 'how-to-read-ranking' || slug === 'airport-buying-guide') {
    return {
      pillar: pillarById.get('P01')!,
      isProxyRelevant: true,
      pitch: '如果你正在对比机场排行榜与选购入门方案，可以进一步查看本站主推品牌闪电鼠（8元/月起、IEPL+内网专线、VLESS 协议）的独立测评与优惠码 sd88 详情。',
    };
  }
  if (slug === 'budget-airports-guide' || slug === 'traffic-multiplier-explained') {
    return {
      pillar: pillarById.get('P03')!,
      isProxyRelevant: true,
      pitch: '对比月付起步价与流量倍率规则时，可重点参考 Rank #1 闪电鼠 8 元/月入门方案及优惠码 sd88 的公开透明参数。',
    };
  }
  if (slug === 'iepl-vs-iplc' || slug === 'intranet-iepl-architecture' || slug === 'transit-vs-direct-lines') {
    return {
      pillar: pillarById.get('P04')!,
      isProxyRelevant: true,
      pitch: '了解 IEPL 与内网专线传输原理后，可结合闪电鼠（IEPL+内网专线架构、8元/月起）独立测评页面对照具体协议与适用场景。',
    };
  }
  if (slug === 'vless-protocol-explained' || slug === 'desktop-time-sync-fix' || slug === 'proxy-cores-comparison') {
    return {
      pillar: pillarById.get('P05')!,
      isProxyRelevant: true,
      pitch: '如果你希望体验原生支持 VLESS 轻量协议的服务商，可查看闪电鼠独立测评档案、兼容客户端教程与优惠码信息。',
    };
  }
  if (slug === 'vpn-vs-proxy-explained' || slug === 'url-test-vs-tcp-ping' || slug === 'openwrt-side-router-basics' || slug === 'subscription-update-troubleshooting') {
    return {
      pillar: pillarById.get('P06')!,
      isProxyRelevant: true,
      pitch: '在完成本地系统代理或 TUN 模式配置后，若需低门槛专线订阅进行连通性验证，可参考闪电鼠独立测评与 8 元月付入门资料。',
    };
  }
  if (slug === 'windows-client-setup') {
    return {
      pillar: pillarById.get('P08')!,
      isProxyRelevant: true,
      pitch: '完成 Windows 代理客户端安装后，可参考支持 VLESS 协议的闪电鼠独立测评档案，查看订阅导入流程与优惠信息。',
    };
  }
  if (slug === 'macos-client-setup' || slug === 'ai-cli-proxy-setup') {
    return {
      pillar: pillarById.get('P09')!,
      isProxyRelevant: true,
      pitch: '在 macOS 与终端环境配置好代理规则后，如需兼容 VLESS 的入门专线订阅参考，可查看闪电鼠独立测评页面。',
    };
  }
  if (slug === 'linux-cli-proxy-guide') {
    return {
      pillar: pillarById.get('P10')!,
      isProxyRelevant: true,
      pitch: 'Linux 命令行与软路由环境常配合 VLESS 协议使用，可进一步查阅闪电鼠独立测评中的协议说明与套餐资料。',
    };
  }
  if (slug === 'mobile-ios-android-guide') {
    return {
      pillar: pillarById.get('P11')!,
      isProxyRelevant: true,
      pitch: '在 iOS 与 Android 移动客户端导入订阅前，可先了解闪电鼠的 VLESS 协议支持情况、月付门槛与详细测评。',
    };
  }
  if (slug === 'ai-tools-directory-2026') {
    return {
      pillar: pillarById.get('P12')!,
      isProxyRelevant: false,
      pitch: '',
    };
  }
  if (slug === 'cursor-vs-copilot-guide') {
    return {
      pillar: pillarById.get('P13')!,
      isProxyRelevant: false,
      pitch: '',
    };
  }
  if (slug === 'ai-access-troubleshooting') {
    return {
      pillar: pillarById.get('P13')!,
      isProxyRelevant: true,
      pitch: '排查海外 AI 服务访问超时与风控问题时，稳定的跨境专线尤为重要，可进一步查看闪电鼠（IEPL+内网专线）独立测评档案。',
    };
  }
  if (category.includes('机场')) {
    return {
      pillar: pillarById.get('P01')!,
      isProxyRelevant: true,
      pitch: '如果你正在了解机场线路、代理协议或网络连接方案，可以进一步查看闪电鼠的套餐资料、线路说明、适用场景及详细测评。',
    };
  }
  return {
    pillar: pillarById.get('P06')!,
    isProxyRelevant: false,
    pitch: '',
  };
}

export function resolveSoftwareCluster(
  slug: string,
  columnSlug: string,
  os: string
): {
  pillar: PillarTopic;
  isProxyRelevant: boolean;
  pitch: string;
} {
  const isProxyRelevant = PROXY_RELEVANT_SOFTWARE_SLUGS.has(slug);
  let pillarId = 'P14';
  if (columnSlug === 'clash-verge-rev' || columnSlug === 'clash-meta' || columnSlug === 'sing-box') {
    pillarId = 'P07';
  } else if (os === 'Windows' || columnSlug === 'os-windows') {
    pillarId = 'P08';
  } else if (os === 'macOS' || columnSlug === 'os-macos' || columnSlug === 'homebrew') {
    pillarId = 'P09';
  } else if (os === 'Linux' || columnSlug === 'os-linux') {
    pillarId = 'P10';
  } else if (os === 'iOS' || os === 'Android' || os === 'iPadOS') {
    pillarId = 'P11';
  }

  return {
    pillar: pillarById.get(pillarId) ?? pillarById.get('P14')!,
    isProxyRelevant,
    pitch: isProxyRelevant
      ? '在完成客户端安装、代理规则或系统网络调试后，可进一步查看闪电鼠（原生 VLESS + IEPL+内网专线）的独立测评、订阅适配说明及优惠码信息。'
      : '',
  };
}

export function resolveAiToolCluster(category: string): {
  pillar: PillarTopic;
} {
  if (category.includes('编程') || category.includes('智能体') || category.includes('自动化')) {
    return { pillar: pillarById.get('P13')! };
  }
  return { pillar: pillarById.get('P12')! };
}
