import fs from "node:fs";
import path from "node:path";

export interface BlogTag {
  name: string;
  slug: string;
}

export interface BlogPostSummary {
  id: string;
  slug: string;
  title: string;
  brief: string;
  publishedAt: string;
  readTimeInMinutes: number;
  coverImage?: {
    url: string;
  };
  canonicalUrl?: string;
  sourceUrl?: string;
  tags: BlogTag[];
}

export interface BlogPost extends BlogPostSummary {
  content: {
    markdown: string;
  };
}

export interface MarkdownHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function stripMarkdownFormatting(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[`*_~]/g, "")
    .replace(/\\([\\`*_{}[\]()#+\-.!])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function slugifyHeading(text: string): string {
  return stripMarkdownFormatting(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function extractMarkdownHeadings(markdown: string): MarkdownHeading[] {
  const headings: MarkdownHeading[] = [];
  const counts = new Map<string, number>();
  let inFence = false;

  for (const line of markdown.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (/^(`{3,}|~{3,})/.test(trimmed)) {
      inFence = !inFence;
      continue;
    }

    if (inFence) {
      continue;
    }

    const match = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
    if (!match) {
      continue;
    }

    const level = match[1].length as 2 | 3;
    const text = stripMarkdownFormatting(match[2]);
    if (!text) {
      continue;
    }

    const baseId = slugifyHeading(text) || `section-${headings.length + 1}`;
    const seen = counts.get(baseId) ?? 0;
    counts.set(baseId, seen + 1);
    const id = seen === 0 ? baseId : `${baseId}-${seen + 1}`;

    headings.push({ id, text, level });
  }

  return headings;
}

const DEFAULT_BLOG_DIR = path.join(process.cwd(), "blog");
const FRONTMATTER_REGEX = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

type FrontmatterData = Record<string, string | string[]>;

function unquoteYamlValue(rawValue: string): string {
  const value = rawValue.trim();

  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
    return value
      .slice(1, -1)
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, "\\");
  }

  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replace(/''/g, "'");
  }

  return value;
}

function parseInlineYamlArray(rawValue: string): string[] {
  const inner = rawValue.trim().slice(1, -1).trim();

  if (!inner) {
    return [];
  }

  const items: string[] = [];
  let current = "";
  let quote: '"' | "'" | null = null;

  for (let index = 0; index < inner.length; index += 1) {
    const char = inner[index];

    if (quote) {
      if (char === "\\" && quote === '"' && index + 1 < inner.length) {
        current += char + inner[index + 1];
        index += 1;
        continue;
      }

      current += char;

      if (char === quote) {
        quote = null;
      }
      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
      current += char;
      continue;
    }

    if (char === ",") {
      const normalized = unquoteYamlValue(current);
      if (normalized) {
        items.push(normalized);
      }
      current = "";
      continue;
    }

    current += char;
  }

  const trailing = unquoteYamlValue(current);
  if (trailing) {
    items.push(trailing);
  }

  return items;
}

export function parseFrontmatter(raw: string): {
  data: FrontmatterData;
  content: string;
} {
  const match = raw.match(FRONTMATTER_REGEX);

  if (!match) {
    return {
      data: {},
      content: raw.replace(/\r\n/g, "\n").trim(),
    };
  }

  const frontmatterBlock = match[1];
  const content = raw.slice(match[0].length).replace(/\r\n/g, "\n").trim();
  const data: FrontmatterData = {};
  let currentArrayKey: string | null = null;

  for (const rawLine of frontmatterBlock.split(/\r?\n/)) {
    const trimmed = rawLine.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      continue;
    }

    const listMatch = rawLine.match(/^\s*-\s+(.*)$/);
    if (listMatch && currentArrayKey) {
      const existing = data[currentArrayKey];
      const item = unquoteYamlValue(listMatch[1]);
      if (Array.isArray(existing) && item) {
        existing.push(item);
      }
      continue;
    }

    const fieldMatch = rawLine.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!fieldMatch) {
      continue;
    }

    const [, key, rawValue] = fieldMatch;
    const trimmedValue = rawValue.trim();

    if (trimmedValue === "") {
      data[key] = [];
      currentArrayKey = key;
      continue;
    }

    currentArrayKey = null;

    if (trimmedValue.startsWith("[") && trimmedValue.endsWith("]")) {
      data[key] = parseInlineYamlArray(trimmedValue);
      continue;
    }

    data[key] = unquoteYamlValue(trimmedValue);
  }

  return { data, content };
}

export function slugifyTag(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function normalizePostMarkdown(markdown: string, title?: string): string {
  let normalized = markdown.replace(/\r\n/g, "\n").trim();

  if (title) {
    const firstHeadingMatch = normalized.match(/^#\s+(.+?)(?:\n+|$)/);
    if (
      firstHeadingMatch &&
      firstHeadingMatch[1].trim().toLowerCase() === title.trim().toLowerCase()
    ) {
      normalized = normalized.slice(firstHeadingMatch[0].length).trimStart();
    }
  }

  let inFence = false;
  const processedLines = normalized.split("\n").map((line) => {
    const trimmed = line.trim();
    if (/^(`{3,}|~{3,})/.test(trimmed)) {
      inFence = !inFence;
      return line;
    }

    if (inFence) {
      return line;
    }

    if (/^<hr\s*\/?>$/i.test(trimmed)) {
      return "---";
    }

    if (/^<br\s*\/?>$/i.test(trimmed)) {
      return "";
    }

    return line
      .replace(
        /!\[([^\]]*)\]\(([^)\s]+)(?:\s+[\w:-]+=(?:"[^"]*"|'[^']*'))+\)/g,
        "![$1]($2)"
      )
      .replace(/%\[(https?:\/\/[^\]\s]+)\]/g, "[$1]($1)")
      .replace(
        /<a\s+[^>]*href=["']([^"']+)["'][^>]*>([^<]+)<\/a>/gi,
        "[$2]($1)"
      )
      .replace(/\s*<br\s*\/?>\s*$/i, "  ")
      .replace(/<br\s*\/?>/gi, "  \n");
  });

  return processedLines.join("\n").trim();
}

function estimateReadTimeInMinutes(markdown: string): number {
  const words = markdown.match(/\b[\w'-]+\b/g)?.length ?? 0;
  return Math.max(1, Math.ceil(words / 200));
}

function extractFallbackTitle(markdown: string, fallbackSlug: string): string {
  const headingMatch = markdown.match(/^#\s+(.+)$/m);
  if (headingMatch?.[1]) {
    return headingMatch[1].trim();
  }

  return fallbackSlug
    .split("-")
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

function extractFallbackBrief(markdown: string): string {
  const paragraphs = markdown
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter((block) => block && !block.startsWith("#") && !block.startsWith("```") && !block.startsWith("!["));

  const firstParagraph = (paragraphs[0] ?? "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (firstParagraph.length <= 200) {
    return firstParagraph;
  }

  return `${firstParagraph.slice(0, 197).trimEnd()}...`;
}

function readStringField(data: FrontmatterData, ...keys: string[]): string | undefined {
  for (const key of keys) {
    const value = data[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return undefined;
}

function readTagsField(data: FrontmatterData): BlogTag[] {
  const rawTags = data.tags;
  const tagNames = Array.isArray(rawTags)
    ? rawTags
    : typeof rawTags === "string"
      ? rawTags.split(",").map((item) => item.trim())
      : [];

  return tagNames
    .filter(Boolean)
    .map((name) => ({
      name,
      slug: slugifyTag(name),
    }))
    .filter((tag) => Boolean(tag.slug));
}

export function parseMarkdownPost(raw: string, filenameSlug: string): BlogPost {
  const { data, content } = parseFrontmatter(raw);
  const slug = readStringField(data, "slug") ?? filenameSlug;
  const title = readStringField(data, "title") ?? extractFallbackTitle(content, slug);
  const normalizedMarkdown = normalizePostMarkdown(content, title);
  const brief = readStringField(data, "brief", "description", "excerpt") ?? extractFallbackBrief(normalizedMarkdown);
  const publishedAt = readStringField(data, "publishedAt", "date") ?? new Date(0).toISOString();
  const coverImageUrl = readStringField(data, "coverImage", "image");
  const canonicalUrl = readStringField(data, "canonicalUrl", "canonical");
  const sourceUrl = readStringField(data, "sourceUrl", "hashnodeUrl");
  const parsedReadTime = Number.parseInt(readStringField(data, "readTimeInMinutes", "readTime") ?? "", 10);
  const readTimeInMinutes =
    Number.isFinite(parsedReadTime) && parsedReadTime > 0
      ? parsedReadTime
      : estimateReadTimeInMinutes(normalizedMarkdown);

  return {
    id: slug,
    slug,
    title,
    brief,
    publishedAt,
    readTimeInMinutes,
    ...(coverImageUrl ? { coverImage: { url: coverImageUrl } } : {}),
    ...(canonicalUrl ? { canonicalUrl } : {}),
    ...(sourceUrl ? { sourceUrl } : {}),
    tags: readTagsField(data),
    content: {
      markdown: normalizedMarkdown,
    },
  };
}

function toSummary(post: BlogPost): BlogPostSummary {
  const { content: _content, ...summary } = post;
  void _content;
  return summary;
}

export function getAllPosts(blogDir: string = DEFAULT_BLOG_DIR): BlogPost[] {
  if (!fs.existsSync(blogDir)) {
    return [];
  }

  const files = fs
    .readdirSync(blogDir)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"));

  return files
    .map((file) => {
      const filePath = path.join(blogDir, file);
      const raw = fs.readFileSync(filePath, "utf8");
      const filenameSlug = file.replace(/\.(md|mdx)$/, "");
      return parseMarkdownPost(raw, filenameSlug);
    })
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function getPostSummaries(
  limit?: number,
  blogDir: string = DEFAULT_BLOG_DIR
): BlogPostSummary[] {
  const posts = getAllPosts(blogDir).map(toSummary);

  if (typeof limit === "number" && Number.isFinite(limit) && limit > 0) {
    return posts.slice(0, limit);
  }

  return posts;
}

export function getAllPostSlugs(blogDir: string = DEFAULT_BLOG_DIR): string[] {
  return getAllPosts(blogDir).map((post) => post.slug);
}

export function getPostBySlug(
  slug: string,
  blogDir: string = DEFAULT_BLOG_DIR
): BlogPost | null {
  return getAllPosts(blogDir).find((post) => post.slug === slug) ?? null;
}

export function getRecommendedPosts(
  tags: string[],
  excludeSlug: string,
  limit: number = 2,
  blogDir: string = DEFAULT_BLOG_DIR
): BlogPostSummary[] {
  const normalizedTags = new Set(tags.map((tag) => slugifyTag(tag)).filter(Boolean));
  const candidates = getAllPosts(blogDir).filter((post) => post.slug !== excludeSlug);

  return candidates
    .map((post) => {
      const sharedTags = post.tags.reduce((score, tag) => {
        return normalizedTags.has(tag.slug) ? score + 1 : score;
      }, 0);

      return { post, sharedTags };
    })
    .sort((a, b) => {
      if (b.sharedTags !== a.sharedTags) {
        return b.sharedTags - a.sharedTags;
      }

      return Date.parse(b.post.publishedAt) - Date.parse(a.post.publishedAt);
    })
    .slice(0, limit)
    .map(({ post }) => toSummary(post));
}
