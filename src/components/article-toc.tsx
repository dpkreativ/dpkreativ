"use client";

import type { MarkdownHeading } from "@/lib/blog";
import { useEffect, useState } from "react";

export default function ArticleToc({
  headings,
  variant = "desktop",
}: {
  headings: MarkdownHeading[];
  variant?: "desktop" | "mobile";
}) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (variant !== "desktop" || headings.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-96px 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [headings, variant]);

  if (headings.length === 0) {
    return null;
  }

  if (variant === "mobile") {
    return (
      <details className="mb-8 border border-black/15 bg-white/80 dark:border-white/15 dark:bg-white/[0.04] lg:hidden">
        <summary className="cursor-pointer select-none px-4 py-3 font-mono text-[11px] font-bold uppercase tracking-widest text-black dark:text-white">
          On this page
        </summary>
        <nav aria-label="On this page" className="border-t border-black/10 px-4 py-3 dark:border-white/10">
          <ul className="space-y-2">
            {headings.map((heading) => (
              <li key={heading.id} className={heading.level === 3 ? "pl-3" : undefined}>
                <a
                  href={`#${heading.id}`}
                  className="block py-0.5 font-body text-sm text-black/70 transition-colors hover:text-black dark:text-zinc-400 dark:hover:text-white"
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </details>
    );
  }

  return (
    <nav aria-label="On this page" className="border-l border-black/15 pl-5 dark:border-white/15">
      <p className="mb-4 font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        On this page
      </p>
      <ul className="space-y-2.5">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                onClick={() => setActiveId(heading.id)}
                className={`block text-sm leading-snug transition-colors ${
                  heading.level === 3 ? "pl-3 text-xs" : ""
                } ${
                  isActive
                    ? "-ml-[21px] border-l-2 border-black pl-[19px] font-medium text-black dark:border-white dark:text-white"
                    : "text-black/60 hover:text-black dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
