export interface QualityMetrics {
  cjkCount: number;
  totalChars: number;
  headingCount: number;
  h2Headings: string[];
  firstParagraph: string;
  lastParagraph: string;
}

export function stripFrontmatter(raw: string): string {
  return raw.replace(/^---[\s\S]*?---\s*/, '').trim();
}

export function extractFrontmatter(raw: string): Record<string, string> {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const result: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx > 0) {
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
      result[key] = val;
    }
  }
  return result;
}

export function countCjkChars(markdownBody: string): number {
  const matches = markdownBody.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

export function getParagraphs(markdownBody: string): string[] {
  return markdownBody
    .split(/\r?\n\s*\r?\n/)
    .map((p) => p.replace(/^#+\s+.*$/gm, '').replace(/[`*_>\[\]()]/g, '').trim())
    .filter((p) => p.length > 20);
}

export function getH2Headings(markdownBody: string): string[] {
  return [...markdownBody.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim());
}

export function analyzeMarkdownQuality(raw: string): QualityMetrics {
  const body = stripFrontmatter(raw);
  const paragraphs = getParagraphs(body);
  const h2Headings = getH2Headings(body);
  return {
    cjkCount: countCjkChars(body),
    totalChars: body.length,
    headingCount: h2Headings.length,
    h2Headings,
    firstParagraph: paragraphs[0] ?? '',
    lastParagraph: paragraphs[paragraphs.length - 1] ?? '',
  };
}

export function bigrams(text: string): Set<string> {
  const cleaned = text.replace(/[^\u4e00-\u9fffA-Za-z0-9]/g, '').toLowerCase();
  const set = new Set<string>();
  for (let i = 0; i < cleaned.length - 1; i++) {
    set.add(cleaned.slice(i, i + 2));
  }
  return set;
}

export function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const item of a) {
    if (b.has(item)) intersection++;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}
