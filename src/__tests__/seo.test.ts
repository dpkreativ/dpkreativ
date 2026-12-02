jest.mock("gsap", () => ({
  registerPlugin: jest.fn(),
  timeline: jest.fn(() => ({ from: jest.fn().mockReturnThis() })),
  utils: { toArray: jest.fn(() => []) },
  from: jest.fn(),
  to: jest.fn(),
}));

jest.mock("@gsap/react", () => ({
  useGSAP: jest.fn(),
}));

jest.mock("gsap/ScrollTrigger", () => ({
  ScrollTrigger: {},
}));

jest.mock("react-markdown", () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock("rehype-highlight", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("remark-gfm", () => ({
  __esModule: true,
  default: jest.fn(),
}));

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { metadata as homeMetadata } from "@/app/page";
import { metadata as aboutMetadata } from "@/app/about/page";
import { metadata as workMetadata } from "@/app/work/page";
import { generateMetadata as generateBlogMetadata } from "@/app/blog/page";
import { metadata as contactMetadata } from "@/app/contact/page";
import { generateMetadata as generateBlogPostMetadata } from "@/app/blog/[slug]/page";
import { generateMetadata as generateWorkProjectMetadata } from "@/app/work/[id]/page";
import { isSelfCanonical } from "@/lib/seo";
import { SITE_NAME, SITE_OG_IMAGE, SITE_TWITTER_HANDLE, SITE_URL } from "@/lib/site";
import { getBlogPostSchema, getProjectSchema, getSiteGraphSchema } from "@/lib/structured-data";
import { getPostBySlug } from "@/lib/blog";
import { projects } from "@/assets/data";

describe("SEO metadata, sitemap, robots, and structured data", () => {
  it("preserves full OpenGraph and Twitter fields on every core route", () => {
    const blogMetadata = generateBlogMetadata();
    const pages = [
      { name: "home", meta: homeMetadata, expectedCanonical: "/" },
      { name: "about", meta: aboutMetadata, expectedCanonical: "/about" },
      { name: "work", meta: workMetadata, expectedCanonical: "/work" },
      { name: "blog", meta: blogMetadata, expectedCanonical: "/blog" },
      { name: "contact", meta: contactMetadata, expectedCanonical: "/contact" },
    ];

    for (const { meta, expectedCanonical } of pages) {
      expect(meta.alternates?.canonical).toBe(expectedCanonical);
      expect(meta.openGraph?.siteName).toBe(SITE_NAME);
      expect(meta.openGraph?.locale).toBe("en_US");
      expect(Array.isArray(meta.openGraph?.images)).toBe(true);
      expect((meta.openGraph?.images as Array<{ url: string }>).length).toBeGreaterThan(0);
      expect(meta.twitter?.creator).toBe(SITE_TWITTER_HANDLE);
      expect(meta.twitter?.images).toBeTruthy();
    }

    // Blog archive uses the latest article's feature cover image
    const blogImages = blogMetadata.openGraph?.images as Array<{ url: string }>;
    expect(blogImages[0].url).toMatch(/^https:\/\//);
  });

  it("uses post cover image and keeps external canonical on syndicated blog posts", async () => {
    const meta = await generateBlogPostMetadata({
      params: Promise.resolve({ slug: "best-practices-for-security-in-nextjs" }),
    });

    expect(meta.alternates?.canonical).toBe(
      "https://blog.openreplay.com/best-practices-for-security-in-nextjs/",
    );
    expect(meta.openGraph?.siteName).toBe(SITE_NAME);
    const images = meta.openGraph?.images as Array<{ url: string; alt: string }>;
    expect(images[0].url).toContain("best-practices-for-security-in-nextjs/cover.jpg");
    expect(images[0].alt).toBe("Best Practices For Security In Next.Js");
    expect(meta.twitter?.creator).toBe(SITE_TWITTER_HANDLE);
  });

  it("produces complete metadata for project case study pages", async () => {
    const meta = await generateWorkProjectMetadata({
      params: Promise.resolve({ id: "noma" }),
    });

    expect(meta.alternates?.canonical).toBe("/work/noma");
    expect((meta.description ?? "").length).toBeGreaterThanOrEqual(100);
    expect(meta.openGraph?.siteName).toBe(SITE_NAME);
    const images = meta.openGraph?.images as Array<{ url: string }>;
    expect(images[0].url).toBe(SITE_OG_IMAGE);
  });

  it("excludes externally canonicalized blog posts from sitemap.xml", () => {
    expect(isSelfCanonical(undefined)).toBe(true);
    expect(isSelfCanonical(`${SITE_URL}/blog/original-post`)).toBe(true);
    expect(isSelfCanonical("https://dpkreativ.hashnode.dev/sample")).toBe(false);

    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain(SITE_URL);
    expect(urls).toContain(`${SITE_URL}/work/crunchies-online`);
    expect(urls.some((url) => url.startsWith(`${SITE_URL}/blog/`))).toBe(false);
  });

  it("disallows /api/ in robots.txt and links sitemap.xml", () => {
    const config = robots();
    expect(config.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
    expect(config.rules).toEqual({
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    });
  });

  it("generates valid JSON-LD schemas for site, blog posts, and projects", () => {
    const siteGraph = getSiteGraphSchema();
    expect(siteGraph["@context"]).toBe("https://schema.org");
    expect(siteGraph["@graph"]).toHaveLength(2);

    const post = getPostBySlug("best-practices-for-security-in-nextjs")!;
    const postSchemas = getBlogPostSchema(post);
    expect(postSchemas[0]["@type"]).toBe("BlogPosting");
    expect(postSchemas[0].image).toBe(post.coverImage?.url);
    expect(postSchemas[1]["@type"]).toBe("BreadcrumbList");

    const projectSchemas = getProjectSchema(projects[0]);
    expect(projectSchemas[0]["@type"]).toBe("CreativeWork");
    expect(projectSchemas[1]["@type"]).toBe("BreadcrumbList");
  });
});
