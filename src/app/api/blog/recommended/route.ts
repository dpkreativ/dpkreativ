import { getRecommendedPosts } from "@/lib/blog";
import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("slug") ?? "";
  const tags = request.nextUrl.searchParams.getAll("tag").filter(Boolean);

  if (!slug) {
    return NextResponse.json({ posts: [] });
  }

  const posts = getRecommendedPosts(tags, slug, 2);

  return NextResponse.json({ posts });
}
