"use client";

import type { BlogPostSummary } from "@/lib/blog";
import { pickRandomItems } from "@/lib/utils";
import BlogCard from "./blog-card";
import { useState, useEffect } from "react";

export default function RecommendedPosts({
  currentSlug,
  tags,
  initialPosts,
}: {
  currentSlug: string;
  tags: string[];
  initialPosts?: BlogPostSummary[];
}) {
  const [fetchedPosts, setFetchedPosts] = useState<BlogPostSummary[] | null>(null);

  useEffect(() => {
    if (initialPosts !== undefined) {
      return;
    }

    let cancelled = false;

    async function getPosts() {
      try {
        const searchParams = new URLSearchParams({ slug: currentSlug });

        tags.forEach((tag) => {
          searchParams.append("tag", tag);
        });

        const response = await fetch(`/api/blog/recommended?${searchParams.toString()}`);

        if (!response.ok) {
          if (!cancelled) {
            setFetchedPosts([]);
          }
          return;
        }

        const data: { posts?: BlogPostSummary[] } = await response.json();

        if (!cancelled) {
          setFetchedPosts(pickRandomItems(data.posts ?? [], 2));
        }
      } catch {
        if (!cancelled) {
          setFetchedPosts([]);
        }
      }
    }

    getPosts();

    return () => {
      cancelled = true;
    };
  }, [currentSlug, tags, initialPosts]);

  const posts = initialPosts !== undefined ? initialPosts : fetchedPosts;

  if (posts === null) {
    return (
      <section className="mt-16 border-t border-black/15 pt-10 dark:border-white/15">
        <h2 className="mb-8 font-display text-2xl uppercase tracking-tighter text-black dark:text-white md:text-3xl">
          Recommended <span className="text-zinc-500 dark:text-zinc-400">Posts</span>
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="animate-pulse overflow-hidden border border-black/10 dark:border-white/10"
            >
              <div className="aspect-[16/9] w-full bg-black/10 dark:bg-white/10" />
              <div className="p-6">
                <div className="mb-4 h-4 bg-black/10 dark:bg-white/10" />
                <div className="h-3 w-2/3 bg-black/10 dark:bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (posts.length === 0) return null;

  return (
    <section className="mt-16 border-t border-black/15 pt-10 dark:border-white/15">
      <h2 className="mb-8 font-display text-2xl uppercase tracking-tighter text-black dark:text-white md:text-3xl">
        Recommended <span className="text-zinc-500 dark:text-zinc-400">Posts</span>
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {posts.map((post) => (
          <BlogCard
            key={post.id}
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
        ))}
      </div>
    </section>
  );
}
