import type { Metadata } from "next";
import BlogArchive from "@/components/blog-archive";
import { getPostSummaries } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

const description = "Divine Orji’s thoughts, guides, and notes on building and shipping software.";

export const metadata: Metadata = {
  title: "Blog",
  description,
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    url: `${SITE_URL}/blog`,
    title: "Blog | Divine Orji",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Divine Orji",
    description,
  },
};

export default function BlogPage() {
  const posts = getPostSummaries();

  return <BlogArchive posts={posts} />;
}
