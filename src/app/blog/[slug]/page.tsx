import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import BlogArchiveButton from "@/components/blog-archive-button";
import RecommendedPosts from "@/components/recommended-posts";
import {
  getAllPostSlugs,
  getPostBySlug,
  getRecommendedPosts,
  normalizePostMarkdown,
} from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {};
  }

  const canonicalUrl = post.canonicalUrl || `${SITE_URL}/blog/${slug}`;

  return {
    title: post.title,
    description: post.brief,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      url: `${SITE_URL}/blog/${slug}`,
      title: post.title,
      description: post.brief,
      type: "article",
      publishedTime: post.publishedAt,
      authors: ["Divine Orji"],
      tags: post.tags.map((tag) => tag.name),
      images: post.coverImage?.url ? [post.coverImage.url] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.brief,
      images: post.coverImage?.url ? [post.coverImage.url] : [],
    },
  };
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
  const recommendedPosts = getRecommendedPosts(
    post.tags.map((tag) => tag.slug),
    post.slug,
    2
  );
  const primaryCanonicalUrl = post.canonicalUrl || post.sourceUrl;
  const secondaryHashnodeUrl =
    post.sourceUrl && post.sourceUrl !== primaryCanonicalUrl ? post.sourceUrl : null;

  return (
    <main className="flex-1 w-full flex flex-col pt-[72px] sm:pt-[84px]">
      <article className="mx-auto w-full min-w-0 max-w-5xl px-6 pb-16 pt-4 sm:pt-6 md:px-12 md:pb-24 md:pt-8">
        <BlogArchiveButton />

        <header className="mb-12 md:mb-16 space-y-6">
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {post.tags.map((tag) => (
                <span
                  key={tag.slug}
                  className="border-2 border-black bg-white px-3 py-1 font-mono text-xs font-bold uppercase text-black dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
                >
                  {tag.name}
                </span>
              ))}
            </div>
          )}

          <h1 className="font-display text-2xl sm:text-4xl md:text-6xl lg:text-7xl uppercase tracking-tighter leading-[1.4] md:leading-[1.15] text-black dark:text-white">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 font-mono text-sm text-black/60 dark:text-zinc-400">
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

          {post.coverImage?.url && (
            <div className="relative aspect-[16/9] w-full overflow-hidden border-4 border-black dark:border-zinc-700">
              <Image
                src={post.coverImage.url}
                alt={post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
                priority
              />
            </div>
          )}
        </header>

        <div className="blog-post-markdown prose prose-lg prose-img:h-auto prose-img:max-w-full prose-img:mx-auto dark:prose-invert max-w-none min-w-0">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[[rehypeHighlight, { detect: true, ignoreMissing: true }]]}
          >
            {markdownContent}
          </ReactMarkdown>
        </div>

        {primaryCanonicalUrl && (
          <div className="mt-12 space-y-4 border-t-4 border-black pt-8 dark:border-zinc-700">
            <div>
              <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-black/60 dark:text-zinc-400">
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
                <p className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-black/60 dark:text-zinc-400">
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

        <RecommendedPosts
          currentSlug={post.slug}
          tags={post.tags.map((tag) => tag.slug)}
          initialPosts={recommendedPosts}
        />
      </article>
    </main>
  );
}
