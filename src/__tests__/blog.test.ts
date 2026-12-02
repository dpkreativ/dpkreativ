import {
  extractMarkdownHeadings,
  getAllPosts,
  getAllPostSlugs,
  getPostBySlug,
  getRecommendedPosts,
  normalizePostMarkdown,
  parseFrontmatter,
  parseMarkdownPost,
} from "@/lib/blog";

describe("local markdown blog loader", () => {
  it("loads all 28 Hashnode markdown posts from the blog folder sorted newest-first", () => {
    const posts = getAllPosts();

    expect(posts).toHaveLength(28);
    expect(posts.slice(0, 3).map((post) => post.slug)).toEqual([
      "side-effects-in-react-uselayouteffect-vs-useeffect",
      "react-usereducer-hook-the-ultimate-guide",
      "token-standards-introduction-erc-20-erc-777-erc-721-and-erc-1155",
    ]);
    expect(posts[posts.length - 1].slug).toBe("my-softicu-bootcamp-experience");

    for (let index = 1; index < posts.length; index += 1) {
      expect(Date.parse(posts[index - 1].publishedAt)).toBeGreaterThanOrEqual(
        Date.parse(posts[index].publishedAt)
      );
    }

    for (const post of posts) {
      expect(post.title).toBeTruthy();
      expect(post.brief).toBeTruthy();
      expect(post.canonicalUrl).toMatch(/^https:\/\//);
      expect(post.sourceUrl).toMatch(/^https:\/\/dpkreativ\.hashnode\.dev\//);
      expect(post.coverImage?.url).toMatch(
        /^https:\/\/[a-z0-9]+\.public\.blob\.vercel-storage\.com\/blog\//
      );
      expect(Array.isArray(post.tags)).toBe(true);
      expect(post.readTimeInMinutes).toBeGreaterThan(0);
      expect(post.content.markdown.length).toBeGreaterThan(200);
      expect(post.content.markdown.startsWith("# ")).toBe(false);
    }
  });

  it("retrieves a post by slug and returns null for unknown slugs", () => {
    const slugs = getAllPostSlugs();
    expect(slugs).toHaveLength(28);

    const post = getPostBySlug("react-usereducer-hook-the-ultimate-guide");
    expect(post).not.toBeNull();
    expect(post?.title).toBe("React useReducer Hook: The Ultimate Guide");
    expect(post?.canonicalUrl).toBe("https://www.memberstack.com/blog/react-usereducer");
    expect(post?.content.markdown).toContain("## useState vs useReducer");

    const openReplayPost = getPostBySlug("best-practices-for-security-in-nextjs");
    expect(openReplayPost?.canonicalUrl).toBe(
      "https://blog.openreplay.com/best-practices-for-security-in-nextjs/"
    );

    expect(getPostBySlug("non-existent-post")).toBeNull();
  });

  it("ranks recommended posts by shared tags and excludes the current post", () => {
    const recommendedForUseLayoutEffect = getRecommendedPosts(
      ["react", "useeffect"],
      "side-effects-in-react-uselayouteffect-vs-useeffect",
      2
    );

    expect(recommendedForUseLayoutEffect).toHaveLength(2);
    expect(recommendedForUseLayoutEffect[0].tags.some((tag) => tag.slug === "react")).toBe(true);
    expect(
      recommendedForUseLayoutEffect.some(
        (post) => post.slug === "side-effects-in-react-uselayouteffect-vs-useeffect"
      )
    ).toBe(false);

    const recommendedForTokens = getRecommendedPosts(
      ["blockchain"],
      "token-standards-introduction-erc-20-erc-777-erc-721-and-erc-1155",
      2
    );
    expect(recommendedForTokens).toHaveLength(2);
    expect(recommendedForTokens[0].slug).toBe("blockchain-101-smart-contracts");
  });

  it("parses frontmatter with block lists, inline arrays, and fallback values", () => {
    const raw = [
      "---",
      'title: "Sample Post: Testing"',
      'date: "2026-01-15T00:00:00.000Z"',
      'canonical: "https://example.com/sample-post"',
      'tags: ["Next.js", "TypeScript"]',
      "---",
      "",
      "# Sample Post: Testing",
      "",
      "First paragraph with [a link](https://example.com) and **bold** text.",
      "",
      '![](https://cdn.example.com/diagram.png align="left")',
    ].join("\n");

    const parsedFrontmatter = parseFrontmatter(raw);
    expect(parsedFrontmatter.data.tags).toEqual(["Next.js", "TypeScript"]);

    const post = parseMarkdownPost(raw, "sample-post");
    expect(post.slug).toBe("sample-post");
    expect(post.title).toBe("Sample Post: Testing");
    expect(post.canonicalUrl).toBe("https://example.com/sample-post");
    expect(post.tags).toEqual([
      { name: "Next.js", slug: "next-js" },
      { name: "TypeScript", slug: "typescript" },
    ]);
    expect(post.brief).toContain("First paragraph with a link and bold text.");
    expect(post.content.markdown).not.toContain("# Sample Post: Testing");
    expect(post.content.markdown).toContain("![](https://cdn.example.com/diagram.png)");
  });

  it("normalizes Hashnode image align attributes, embeds, and duplicate titles", () => {
    const markdown = [
      "# My Title",
      "",
      '![Diagram](https://cdn.example.com/img.png align="center")',
      "",
      "%[https://www.youtube.com/watch?v=example]",
    ].join("\n");

    expect(normalizePostMarkdown(markdown, "My Title")).toBe(
      [
        "![Diagram](https://cdn.example.com/img.png)",
        "",
        "[https://www.youtube.com/watch?v=example](https://www.youtube.com/watch?v=example)",
      ].join("\n")
    );
  });

  it("converts raw hr, br, and anchor HTML outside fenced code blocks", () => {
    const markdown = [
      "Intro line<br />continued",
      "<hr>",
      'Photo by <a href="https://example.com" target="_blank">Author</a>',
      "```tsx",
      "const el = <br />;",
      "```",
    ].join("\n");

    expect(normalizePostMarkdown(markdown)).toBe(
      [
        "Intro line  \ncontinued",
        "---",
        "Photo by [Author](https://example.com)",
        "```tsx",
        "const el = <br />;",
        "```",
      ].join("\n")
    );
  });

  it("extracts h2 and h3 headings outside fenced code blocks with unique anchor IDs", () => {
    const markdown = [
      "## **What is** `useLayoutEffect`?",
      "",
      "```bash",
      "## Not a heading inside code",
      "```",
      "",
      "### Understanding `useEffect`",
      "",
      "## Summary",
      "",
      "## Summary",
    ].join("\n");

    expect(extractMarkdownHeadings(markdown)).toEqual([
      { id: "what-is-uselayouteffect", text: "What is useLayoutEffect?", level: 2 },
      { id: "understanding-useeffect", text: "Understanding useEffect", level: 3 },
      { id: "summary", text: "Summary", level: 2 },
      { id: "summary-2", text: "Summary", level: 2 },
    ]);
  });
});
