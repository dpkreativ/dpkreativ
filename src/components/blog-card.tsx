import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type BlogCardItem = {
  title: string;
  excerpt: string;
  date: string;
  source: string;
  url: string;
  slug: string;
  coverImage?: string;
  readTimeInMinutes?: number;
};

export default function BlogCard({
  blog,
  priority = false,
  headingAs: Heading = "h3",
  centerOnMobile = false,
}: {
  blog: BlogCardItem;
  priority?: boolean;
  headingAs?: "h2" | "h3";
  centerOnMobile?: boolean;
}) {
  return (
    <Link
      href={blog.url}
      className="group relative flex h-full flex-col overflow-hidden border border-black/10 bg-white/80 transition-all duration-300 hover:-translate-y-1 hover:border-black/40 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-white/40 dark:hover:bg-white/[0.06]"
    >
      {blog.coverImage && (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-black/10 bg-zinc-100 dark:border-white/10 dark:bg-zinc-900">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div
        className={cn(
          "flex flex-1 flex-col gap-4 p-6",
          centerOnMobile && "items-center text-center md:items-start md:text-left",
        )}
      >
        <div
          className={cn(
            "flex flex-wrap items-center gap-2",
            centerOnMobile ? "justify-center md:justify-between" : "justify-between",
          )}
        >
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-black/45 dark:text-white/45">
            {blog.source} <span aria-hidden="true">{"//"}</span>{" "}
            <time dateTime={blog.date}>
              {new Date(blog.date).toLocaleDateString("en-US", {
                month: "short",
                year: "numeric",
              })}
            </time>
            {typeof blog.readTimeInMinutes === "number" && blog.readTimeInMinutes > 0 && (
              <>
                {" "}
                <span aria-hidden="true">·</span> {blog.readTimeInMinutes} min read
              </>
            )}
          </span>
        </div>

        <Heading className="font-display text-xl leading-[1.05] tracking-[-0.03em] text-[#111111] transition-colors group-hover:text-zinc-600 dark:text-white dark:group-hover:text-zinc-300 sm:text-[1.65rem]">
          {blog.title}
        </Heading>

        <p className="line-clamp-3 font-body text-sm leading-7 text-black/70 dark:text-white/75">
          {blog.excerpt}
        </p>

        <div
          className={cn(
            "mt-auto flex items-center gap-2 pt-2 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-black/55 transition-colors group-hover:text-black dark:text-white/70 dark:group-hover:text-white",
            centerOnMobile && "justify-center md:justify-start",
          )}
        >
          <span>Read Article</span>
          <i aria-hidden="true" className="ri-arrow-right-up-line transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"></i>
        </div>
      </div>
    </Link>
  );
}
