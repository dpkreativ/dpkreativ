"use client";

import type { BlogPostSummary } from "@/lib/blog";
import { useState, useEffect } from "react";
import BlogCard from "./blog-card";

export default function BlogPreview({
  initialPosts,
}: {
  initialPosts?: BlogPostSummary[];
}) {
  const [fetchedPosts, setFetchedPosts] = useState<BlogPostSummary[]>([]);
  const [loading, setLoading] = useState(initialPosts === undefined);

  useEffect(() => {
    if (initialPosts !== undefined) {
      return;
    }

    let cancelled = false;

    async function getPosts() {
      try {
        const response = await fetch("/api/blog/posts?limit=3");

        if (!response.ok) {
          if (!cancelled) {
            setFetchedPosts([]);
          }
          return;
        }

        const data: { posts?: BlogPostSummary[] } = await response.json();

        if (!cancelled) {
          setFetchedPosts(data.posts ?? []);
        }
      } catch {
        if (!cancelled) {
          setFetchedPosts([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    getPosts();

    return () => {
      cancelled = true;
    };
  }, [initialPosts]);

  const posts = initialPosts ?? fetchedPosts;

  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="animate-pulse overflow-hidden border border-black/10 bg-white/70 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <div className="aspect-[16/9] w-full bg-black/10 dark:bg-white/10" />
            <div className="p-6">
              <div className="mx-auto mb-4 h-3 w-1/2 bg-black/10 dark:bg-white/10 md:mx-0" />
              <div className="mb-3 h-7 bg-black/10 dark:bg-white/10" />
              <div className="mb-2 h-3 bg-black/10 dark:bg-white/10" />
              <div className="mx-auto h-3 w-2/3 bg-black/10 dark:bg-white/10 md:mx-0" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <p className="text-center md:text-left">
        Recent articles aren’t available here right now.
      </p>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {posts.map((post) => (
        <BlogCard
          key={post.id}
          centerOnMobile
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
  );
}
