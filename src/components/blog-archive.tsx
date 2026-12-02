"use client";

import type { BlogPostSummary } from "@/lib/blog";
import BlogCard from "@/components/blog-card";
import RevealText from "@/components/reveal-text";
import SplitHeading from "@/components/split-heading";
import SparkleBackground from "@/components/sparkle-background";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";

const QUICK_TOPIC_LIMIT = 5;

export default function BlogArchive({ posts }: { posts: BlogPostSummary[] }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const container = useRef<HTMLElement>(null);

  const { categories, quickCategories } = useMemo(() => {
    const counts = new Map<string, number>();

    for (const post of posts) {
      for (const tag of post.tags ?? []) {
        counts.set(tag.name, (counts.get(tag.name) ?? 0) + 1);
      }
    }

    const sortedByFrequency = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([name]) => name);

    return {
      categories: ["All", ...sortedByFrequency],
      quickCategories: ["All", ...sortedByFrequency.slice(0, QUICK_TOPIC_LIMIT)],
    };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    let filtered = posts;

    if (activeCategory !== "All") {
      filtered = filtered.filter((post) =>
        post.tags?.some((tag) => tag.name === activeCategory)
      );
    }

    const trimmedQuery = searchQuery.trim().toLowerCase();
    if (trimmedQuery) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(trimmedQuery) ||
          post.brief?.toLowerCase().includes(trimmedQuery)
      );
    }

    return filtered;
  }, [posts, activeCategory, searchQuery]);

  const isFiltering = activeCategory !== "All" || searchQuery.trim().length > 0;
  const featuredPost = !isFiltering && filteredPosts.length > 0 ? filteredPosts[0] : null;
  const gridPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;

  return (
    <main
      ref={container}
      className="flex-1 w-full flex flex-col pt-[84px] bg-white text-[#111111] dark:bg-[#111111] dark:text-white"
    >
      <div
        className="fixed inset-0 -z-10 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17, 17, 17, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(17, 17, 17, 0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20 space-y-10 md:space-y-14">
        <header className="flex flex-col gap-4 border-b border-black/15 pb-8 dark:border-white/15 sm:flex-row sm:items-end sm:justify-between md:pb-12">
          <div className="space-y-4">
            <div className="relative w-fit max-w-full">
              <SparkleBackground variant="scroll" size={34} />
              <SplitHeading
                as="h1"
                className="font-display text-3xl sm:text-6xl md:text-7xl uppercase tracking-tighter leading-[0.88] text-black dark:text-white"
              >
                My thoughts
              </SplitHeading>
            </div>
            <RevealText
              as="p"
              className="blog-subtitle font-mono text-xs md:text-sm text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest"
            >
              Notes, guides, and ideas on building and shipping software.
            </RevealText>
          </div>

          <p className="font-mono text-xs font-bold uppercase tracking-widest text-black/50 dark:text-white/50">
            {filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"}
          </p>
        </header>

        {featuredPost && (
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group grid overflow-hidden border border-black/15 bg-white/80 transition-colors hover:border-black/40 dark:border-white/15 dark:bg-white/[0.04] dark:hover:border-white/40 dark:hover:bg-white/[0.06] lg:grid-cols-12"
          >
            {featuredPost.coverImage?.url && (
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-black/10 bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 lg:col-span-7 lg:aspect-auto lg:min-h-[360px] lg:border-b-0 lg:border-r">
                <Image
                  src={featuredPost.coverImage.url}
                  alt={featuredPost.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            )}

            <div
              className={`flex flex-col gap-5 p-6 sm:p-8 lg:p-10 ${
                featuredPost.coverImage?.url ? "lg:col-span-5" : "lg:col-span-12"
              }`}
            >
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
                {featuredPost.tags[0]?.name || "Blog"} <span aria-hidden="true">{"//"}</span>{" "}
                <time dateTime={featuredPost.publishedAt}>
                  {new Date(featuredPost.publishedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>{" "}
                <span aria-hidden="true">·</span> {featuredPost.readTimeInMinutes} min read
              </span>

              <h2 className="font-display text-2xl leading-[1.04] tracking-[-0.03em] text-[#111111] transition-colors group-hover:text-zinc-600 dark:text-white dark:group-hover:text-zinc-300 sm:text-3xl lg:text-[2.25rem]">
                {featuredPost.title}
              </h2>

              <p className="font-body text-sm leading-7 text-black/70 dark:text-white/75 sm:text-base">
                {featuredPost.brief}
              </p>

              <div className="mt-auto flex items-center gap-2 pt-3 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-black/55 transition-colors group-hover:text-black dark:text-white/70 dark:group-hover:text-white">
                <span>Read Article</span>
                <i className="ri-arrow-right-up-line transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"></i>
              </div>
            </div>
          </Link>
        )}

        <div className="flex flex-col gap-5 border-y border-black/15 py-6 dark:border-white/15 lg:flex-row lg:items-end lg:justify-between">
          {categories.length > 1 ? (
            <div className="min-w-0 flex-1 space-y-3">
              <label
                htmlFor="article-topic"
                className="block font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400"
              >
                Filter by topic
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {quickCategories.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      aria-pressed={isActive}
                      className={`min-h-10 border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-colors ${
                        isActive
                          ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                          : "border-black/15 bg-white text-black/70 hover:border-black/40 hover:text-black dark:border-white/15 dark:bg-transparent dark:text-white/70 dark:hover:border-white/40 dark:hover:text-white"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}

                {categories.length > quickCategories.length && (
                  <select
                    id="article-topic"
                    value={activeCategory}
                    onChange={(event) => setActiveCategory(event.target.value)}
                    aria-label="Filter by topic"
                    className="min-h-10 cursor-pointer appearance-none border border-black/15 bg-white bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20fill%3D%22%23666666%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20d%3D%22M5.5%207.5L10%2012l4.5-4.5z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:14px] bg-[right_10px_center] bg-no-repeat py-1.5 pl-3 pr-8 font-mono text-[11px] font-bold uppercase tracking-wider text-black transition-colors focus:border-black focus:outline-none dark:border-white/15 dark:bg-[#0A0A0A] dark:text-white dark:focus:border-white"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          ) : null}

          <div className="w-full space-y-3 lg:w-80 lg:shrink-0">
            <label
              htmlFor="article-search"
              className="block font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400"
            >
              Search posts
            </label>
            <input
              id="article-search"
              type="search"
              placeholder="Search titles and summaries"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="min-h-10 w-full border border-black/15 bg-white px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-black placeholder:text-black/40 transition-colors focus:border-black focus:outline-none dark:border-white/15 dark:bg-[#0A0A0A] dark:text-white dark:placeholder:text-white/40 dark:focus:border-white"
            />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gridPosts.length > 0 ? (
            gridPosts.map((post) => (
              <BlogCard
                key={post.id}
                headingAs={featuredPost ? "h3" : "h2"}
                blog={{
                  title: post.title,
                  excerpt: post.brief,
                  date: post.publishedAt,
                  source: post.tags[0]?.name || "Blog",
                  url: `/blog/${post.slug}`,
                  slug: post.slug,
                  coverImage: post.coverImage?.url,
                  readTimeInMinutes: post.readTimeInMinutes,
                }}
              />
            ))
          ) : !featuredPost ? (
            <div className="col-span-full border border-dashed border-black/20 py-20 text-center dark:border-white/20">
              <p className="font-display text-2xl">
                {posts.length > 0
                  ? "No posts match your filters."
                  : "No posts are available here right now."}
              </p>
              {posts.length > 0 && (
                <>
                  <p className="mt-2 font-body text-sm text-black/60 dark:text-white/60">
                    Try a different search or topic.
                  </p>
                  {isFiltering && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory("All");
                        setSearchQuery("");
                      }}
                      className="mt-6 border border-black bg-black px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-white transition-colors hover:bg-zinc-800 dark:border-white dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                    >
                      All
                    </button>
                  )}
                </>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </main>
  );
}
