import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import ArticleToc from "@/components/article-toc";
import BlogArchiveButton from "@/components/blog-archive-button";
import JsonLd from "@/components/json-ld";
import RecommendedPosts from "@/components/recommended-posts";
import {
  extractMarkdownHeadings,
  getAllPostSlugs,
  getPostBySlug,
  getRecommendedPosts,
  normalizePostMarkdown,
  slugifyHeading,
} from "@/lib/blog";
import { buildPageMetadata } from "@/lib/seo";
import { getBlogPostSchema } from "@/lib/structured-data";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

type HastNode = {
  type?: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function getHastText(node: HastNode): string {
  if (node.type === "text" && typeof node.value === "string") {
    return node.value;
  }
  return Array.isArray(node.children) ? node.children.map(getHastText).join("") : "";
}

function rehypeHeadingAnchors() {
  return (tree: HastNode) => {
    const counts = new Map<string, number>();
    let index = 0;

    function visit(node: HastNode) {
      if (node.type === "element" && (node.tagName === "h2" || node.tagName === "h3")) {
        index += 1;
        const text = getHastText(node);
        const baseId = slugifyHeading(text) || `section-${index}`;
        const seen = counts.get(baseId) ?? 0;
        counts.set(baseId, seen + 1);
        const id = seen === 0 ? baseId : `${baseId}-${seen + 1}`;

        const existingClass = node.properties?.className;
        const classList = Array.isArray(existingClass)
          ? existingClass
          : typeof existingClass === "string"
            ? [existingClass]
            : [];

        node.properties = {
          ...(node.properties ?? {}),
          id,
          className: [...classList, "scroll-mt-28"],
        };
      }

      if (Array.isArray(node.children)) {
        node.children.forEach(visit);
      }
    }

    visit(tree);
  };
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const canonicalUrl = post.canonicalUrl || `${SITE_URL}/blog/${slug}`;

  return buildPageMetadata({
    title: post.title,
    socialTitle: post.title,
    description: post.brief,
    path: `/blog/${slug}`,
    canonical: canonicalUrl,
    image: post.coverImage?.url,
    imageAlt: post.title,
    type: "article",
    publishedTime: post.publishedAt,
    authors: [SITE_NAME],
    tags: post.tags.map((tag) => tag.name),
  });
}

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const markdownContent = normalizePostMarkdown(post.content.markdown, post.title);
  const headings = extractMarkdownHeadings(markdownContent);
  const recommendedPosts = getRecommendedPosts(
    post.tags.map((tag) => tag.slug),
    post.slug,
    2
  );
  const primaryCanonicalUrl = post.canonicalUrl || post.sourceUrl;
  const secondaryHashnodeUrl =
    post.sourceUrl && post.sourceUrl !== primaryCanonicalUrl ? post.sourceUrl : null;

  return (
    <>
      <JsonLd data={getBlogPostSchema(post)} />
      <main className="flex-1 w-full flex flex-col pt-[84px] bg-white text-[#111111] dark:bg-[#111111] dark:text-white">
      <div
        className="fixed inset-0 -z-10 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17, 17, 17, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(17, 17, 17, 0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <article className="mx-auto w-full min-w-0 max-w-7xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8 md:pb-24 md:pt-10">
        <BlogArchiveButton />

        <header className="mb-10 space-y-5 border-b border-black/15 pb-8 dark:border-white/15 md:mb-12 md:pb-10">
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag.slug}
                  className="border border-black/15 bg-black/[0.03] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-black dark:border-white/15 dark:bg-white/[0.05] dark:text-white"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          )}

          <h1 className="max-w-5xl font-display text-3xl uppercase tracking-tighter leading-[1.06] text-black dark:text-white sm:text-5xl md:text-6xl">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-wider text-black/60 dark:text-zinc-400 sm:text-sm">
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </time>
            <span aria-hidden="true">•</span>
            <span>{post.readTimeInMinutes} min read</span>
          </div>
        </header>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-8">
            {post.coverImage?.url && (
              <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden border border-black/15 bg-zinc-100 dark:border-white/15 dark:bg-zinc-900">
                <Image
                  src={post.coverImage.url}
                  alt={post.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="object-cover"
                  priority
                />
              </div>
            )}

            <ArticleToc headings={headings} variant="mobile" />

            <div className="blog-post-markdown prose prose-lg prose-img:mx-auto prose-img:h-auto prose-img:max-w-full dark:prose-invert max-w-none min-w-0">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[
                  rehypeHeadingAnchors,
                  [rehypeHighlight, { detect: true, ignoreMissing: true }],
                ]}
                components={{
                  img: ({ alt, ...props }) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      {...props}
                      alt={alt && alt.trim().length > 0 ? alt : `Illustration from ${post.title}`}
                      loading="lazy"
                      decoding="async"
                    />
                  ),
                }}
              >
                {markdownContent}
              </ReactMarkdown>
            </div>

            {primaryCanonicalUrl && (
              <div className="mt-12 space-y-4 border-t border-black/15 pt-8 dark:border-white/15">
                <div>
                  <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-black/60 dark:text-zinc-400">
                    Canonical Source
                  </p>
                  <a
                    href={primaryCanonicalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="break-all font-mono text-sm text-black underline underline-offset-4 transition-opacity hover:opacity-70 dark:text-white"
                  >
                    {primaryCanonicalUrl}
                  </a>
                </div>

                {secondaryHashnodeUrl && (
                  <div>
                    <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-black/60 dark:text-zinc-400">
                      Also on Hashnode
                    </p>
                    <a
                      href={secondaryHashnodeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all font-mono text-sm text-black/80 underline underline-offset-4 transition-opacity hover:opacity-70 dark:text-zinc-300"
                    >
                      {secondaryHashnodeUrl}
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {headings.length > 0 && (
            <aside className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
              <ArticleToc headings={headings} variant="desktop" />
            </aside>
          )}
        </div>

        <RecommendedPosts
          currentSlug={post.slug}
          tags={post.tags.map((tag) => tag.slug)}
          initialPosts={recommendedPosts}
        />
      </article>
    </main>
    </>
  );
}
