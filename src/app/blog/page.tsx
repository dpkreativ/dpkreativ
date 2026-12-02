import type { Metadata } from "next";
import BlogArchive from "@/components/blog-archive";
import JsonLd from "@/components/json-ld";
import { getPostSummaries } from "@/lib/blog";
import { buildPageMetadata } from "@/lib/seo";
import { getBlogCollectionSchema } from "@/lib/structured-data";

const description =
  "Practical engineering guides, React and Next.js tutorials, and technical articles by Divine Orji on building and shipping production web apps.";

export function generateMetadata(): Metadata {
  const latestPost = getPostSummaries(1)[0];

  return buildPageMetadata({
    title: "Blog",
    description,
    path: "/blog",
    image: latestPost?.coverImage?.url,
    imageAlt: latestPost?.title ? `${latestPost.title} — Divine Orji Blog` : "Divine Orji Blog",
  });
}

export default function BlogPage() {
  const posts = getPostSummaries();

  return (
    <>
      <JsonLd data={getBlogCollectionSchema(posts)} />
      <BlogArchive posts={posts} />
    </>
  );
}
