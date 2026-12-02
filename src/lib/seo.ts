import type { Metadata } from "next";
import {
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_TITLE,
  SITE_TWITTER_HANDLE,
  SITE_URL,
} from "@/lib/site";

export interface PageMetadataInput {
  title?: string;
  socialTitle?: string;
  description: string;
  path: string;
  canonical?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  tags?: string[];
}

export function isSelfCanonical(canonicalUrl?: string): boolean {
  if (!canonicalUrl) {
    return true;
  }

  try {
    const parsedCanonical = new URL(canonicalUrl, SITE_URL);
    const parsedSite = new URL(SITE_URL);
    return parsedCanonical.origin === parsedSite.origin;
  } catch {
    return canonicalUrl.startsWith("/");
  }
}

export function buildPageMetadata({
  title,
  socialTitle,
  description,
  path,
  canonical,
  image,
  imageAlt,
  type = "website",
  publishedTime,
  authors,
  tags,
}: PageMetadataInput): Metadata {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const pageUrl = `${SITE_URL}${normalizedPath}`;
  const resolvedSocialTitle =
    socialTitle ?? (title ? `${title} | ${SITE_NAME}` : SITE_TITLE);
  const resolvedImage = image || SITE_OG_IMAGE;
  const resolvedImageAlt = imageAlt || resolvedSocialTitle;
  const canonicalValue = canonical ?? (normalizedPath || "/");

  return {
    ...(title ? { title } : {}),
    description,
    alternates: {
      canonical: canonicalValue,
    },
    openGraph: {
      type,
      locale: "en_US",
      siteName: SITE_NAME,
      url: pageUrl,
      title: resolvedSocialTitle,
      description,
      images: [
        {
          url: resolvedImage,
          alt: resolvedImageAlt,
        },
      ],
      ...(type === "article"
        ? {
            ...(publishedTime ? { publishedTime } : {}),
            ...(authors ? { authors } : {}),
            ...(tags ? { tags } : {}),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      creator: SITE_TWITTER_HANDLE,
      title: resolvedSocialTitle,
      description,
      images: [resolvedImage],
    },
  };
}
