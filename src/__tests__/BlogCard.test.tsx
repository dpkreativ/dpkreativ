import React from "react";
import { render, screen } from "@testing-library/react";
import BlogCard from "@/components/blog-card";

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

describe("BlogCard", () => {
  it("uses a valid dark-mode text class for the Read Article CTA", () => {
    render(
      <BlogCard
        blog={{
          title: "Testing Dark Mode Contrast",
          excerpt: "Ensuring article cards stay readable in dark mode.",
          date: "2026-10-05T00:00:00.000Z",
          source: "React",
          url: "/blog/testing-dark-mode-contrast",
          slug: "testing-dark-mode-contrast",
        }}
      />,
    );

    const readArticleCta = screen.getByText("Read Article").parentElement;

    expect(readArticleCta).toHaveClass("dark:text-white/70", "dark:group-hover:text-white");
    expect(readArticleCta).not.toHaveClass("dark:text-white/58");
  });

  it("renders a feature image preview and read time when provided", () => {
    render(
      <BlogCard
        blog={{
          title: "Side Effects in React",
          excerpt: "Comparing useLayoutEffect and useEffect.",
          date: "2025-02-19T03:07:41.538Z",
          source: "React",
          url: "/blog/side-effects-in-react",
          slug: "side-effects-in-react",
          coverImage: "https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/side-effects/cover.jpg",
          readTimeInMinutes: 4,
        }}
      />,
    );

    const cover = screen.getByRole("img", { name: "Side Effects in React" });
    expect(cover).toHaveAttribute(
      "src",
      "https://nb7ne5kwj5xjvj6l.public.blob.vercel-storage.com/blog/side-effects/cover.jpg",
    );
    expect(screen.getByText(/4 min read/)).toBeInTheDocument();
  });
});
