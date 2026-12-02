import type { Metadata } from "next";
import HomeClient from "./home-client";
import { getPostSummaries } from "@/lib/blog";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  description: SITE_DESCRIPTION,
  path: "/",
  imageAlt: SITE_TITLE,
});

export default function Home() {
  const latestPosts = getPostSummaries(3);

  return <HomeClient latestPosts={latestPosts} />;
}
