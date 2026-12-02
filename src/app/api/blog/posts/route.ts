import { getPostSummaries } from "@/lib/blog";
import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const limitParam = request.nextUrl.searchParams.get("limit");
  const parsedLimit = Number.parseInt(limitParam ?? "3", 10);
  const limit = Number.isFinite(parsedLimit) && parsedLimit > 0
    ? Math.min(parsedLimit, 20)
    : 3;

  const posts = getPostSummaries(limit);

  return NextResponse.json({ posts });
}
