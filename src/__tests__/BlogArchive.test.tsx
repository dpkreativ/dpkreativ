import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import BlogArchive from "@/components/blog-archive";
import type { BlogPostSummary } from "@/lib/blog";

jest.mock("next/link", () => ({
  __esModule: true,
  default: ({ children, href, className }: any) => (
    <a href={href} className={className}>
      {children}
    </a>
  ),
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ fill, priority, ...props }: any) => <img {...props} alt={props.alt ?? ""} />,
}));

jest.mock("@/components/split-heading", () => ({
  __esModule: true,
  default: ({ children, className }: any) => <h1 className={className}>{children}</h1>,
}));

jest.mock("@/components/reveal-text", () => ({
  __esModule: true,
  default: ({ children, className }: any) => <p className={className}>{children}</p>,
}));

const samplePosts: BlogPostSummary[] = [
  {
    id: "post-1",
    slug: "post-1",
    title: "Side Effects in React",
    brief: "Comparing useLayoutEffect and useEffect.",
    publishedAt: "2025-02-19T00:00:00.000Z",
    readTimeInMinutes: 4,
    coverImage: { url: "https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/post-1/cover.jpg" },
    tags: [{ name: "React", slug: "react" }],
  },
  {
    id: "post-2",
    slug: "post-2",
    title: "Token Standards Intro",
    brief: "Overview of ERC-20 and ERC-721.",
    publishedAt: "2025-02-01T00:00:00.000Z",
    readTimeInMinutes: 10,
    coverImage: { url: "https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/post-2/cover.jpg" },
    tags: [{ name: "Blockchain", slug: "blockchain" }],
  },
];

describe("BlogArchive", () => {
  it("renders featured lead post and remaining card with cover previews inside max-w-7xl", () => {
    const { container } = render(<BlogArchive posts={samplePosts} />);

    expect(container.querySelector(".max-w-7xl")).not.toBeNull();
    expect(screen.getByRole("heading", { level: 1, name: "My thoughts" })).toBeInTheDocument();
    expect(screen.getByText("2 posts")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Side Effects in React" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Token Standards Intro" })).toBeInTheDocument();
  });

  it("filters posts by topic button and search query", () => {
    render(<BlogArchive posts={samplePosts} />);

    fireEvent.click(screen.getByRole("button", { name: "Blockchain" }));
    expect(screen.getByText("1 post")).toBeInTheDocument();
    expect(screen.getByText("Token Standards Intro")).toBeInTheDocument();
    expect(screen.queryByText("Side Effects in React")).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Search posts"), {
      target: { value: "nonexistent" },
    });
    expect(screen.getByText("No posts match your filters.")).toBeInTheDocument();
  });
});
