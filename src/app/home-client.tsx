"use client";

import {
  brands,
  portraits,
  showreelProjects,
} from "@/assets/data";
import { ArrowIcon } from "@/assets/icons";
import BlogPreview from "@/components/blog-preview";
import { getButtonClassName } from "@/components/button";
import HeroShowreel from "@/components/hero-showreel";
import SparkleBackground from "@/components/sparkle-background";
import SplitHeading from "@/components/split-heading";
import type { BlogPostSummary } from "@/lib/blog";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_LOGO_HEIGHT = 72;

export default function HomeClient({
  latestPosts,
}: {
  latestPosts: BlogPostSummary[];
}) {
  const container = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((section) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          y: 48,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        });
      });
    },
    { scope: container },
  );

  return (
    <main
      ref={container}
      className="w-full overflow-hidden bg-white text-[#111111] dark:bg-[#111111] dark:text-white"
    >
      <section className="relative pt-[84px] border-b border-black/10 dark:border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.03),transparent_35%),radial-gradient(circle_at_top_left,rgba(0,0,0,0.02),transparent_25%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.04),transparent_35%),radial-gradient(circle_at_top_left,rgba(255,255,255,0.02),transparent_25%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:items-center">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left">
            <div className="relative w-fit max-w-full">
              <SparkleBackground
                variant="code"
                size={34}
                className="right-1 mt-1.5 sm:-right-6 sm:-mt-1"
              />
              <h1 className="hero-headline font-display text-[clamp(3rem,14vw,3.5rem)] leading-[1.02] tracking-[-0.04em] text-[#111111] dark:text-white sm:text-[clamp(3.5rem,8vw,6.5rem)]">
                Apps for businesses
              </h1>
            </div>

            <p className="hero-subhead mt-6 max-w-xl font-body text-base leading-relaxed text-[#111111]/75 dark:text-white/75 md:text-lg">
              {"Hi, I'm Divine Orji. I build apps that help businesses run smoothly."}
            </p>

            <div className="hero-cta mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#featured-projects"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("featured-projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className={getButtonClassName(
                  "w-max !px-6 !py-3 !text-xs font-mono font-bold tracking-widest uppercase gap-2",
                )}
              >
                <span>See featured projects</span>
                <ArrowIcon />
              </a>
              <Link
                href="/contact"
                className={getButtonClassName(
                  "w-max !bg-white !text-black dark:!bg-black dark:!text-white !border-black dark:!border-white/20 hover:!bg-zinc-100 dark:hover:!bg-zinc-900 !px-6 !py-3 !text-xs font-mono font-bold tracking-widest uppercase gap-2",
                )}
              >
                <span>GET IN TOUCH</span>
                <ArrowIcon />
              </Link>
            </div>
          </div>

          <div className="hero-portrait-wrap relative lg:pl-6">
            <div className="relative mx-auto w-full max-w-md border border-black/15 bg-black/[0.02] p-2 dark:border-white/15 dark:bg-white/[0.02] lg:max-w-none">
              {/* Corner Crosshairs */}
              <span className="pointer-events-none absolute -left-1.5 -top-2 font-mono text-xs font-bold text-black/30 dark:text-white/30" aria-hidden="true">+</span>
              <span className="pointer-events-none absolute -right-1.5 -top-2 font-mono text-xs font-bold text-black/30 dark:text-white/30" aria-hidden="true">+</span>
              <span className="pointer-events-none absolute -bottom-2 -left-1.5 font-mono text-xs font-bold text-black/30 dark:text-white/30" aria-hidden="true">+</span>
              <span className="pointer-events-none absolute -bottom-2 -right-1.5 font-mono text-xs font-bold text-black/30 dark:text-white/30" aria-hidden="true">+</span>

              {/* Portrait Media Container */}
              <div className="relative aspect-[4/5] sm:aspect-[3/3.5] lg:aspect-[4/5] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                <Image
                  src={portraits[0]}
                  alt="Portrait of Divine Orji"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 480px"
                  priority
                  className="object-cover object-top"
                />

                {/* Bottom-up Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                />

                {/* Floating About Me CTA */}
                <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center lg:inset-x-auto lg:bottom-4 lg:right-4">
                  <Link
                    href="/about"
                    className={getButtonClassName(
                      "w-max !border-white/30 !bg-white !text-black hover:!bg-zinc-100 dark:!bg-zinc-200 dark:!text-zinc-950 dark:hover:!bg-white !px-5 !py-2.5 !text-xs font-mono font-bold tracking-widest uppercase shadow-lg gap-2",
                    )}
                  >
                    <span>ABOUT ME</span>
                    <ArrowIcon />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-projects" className="reveal-section scroll-mt-24">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="mb-10 flex flex-col items-center gap-5 text-center md:flex-row md:items-end md:justify-between md:gap-4 md:text-left">
            <div className="relative w-fit max-w-full">
              <SparkleBackground variant="lightning" size={30} />
              <SplitHeading
                as="h2"
                className="font-display text-[clamp(2rem,5.8vw,4.5rem)] sm:text-[clamp(2.4rem,5.8vw,4.5rem)] leading-[1.04] tracking-[-0.04em] text-[#111111] dark:text-white"
              >
                Featured projects
              </SplitHeading>
            </div>

            <Link
              href="/work"
              className={getButtonClassName(
                "w-max shrink-0 !px-6 !py-3 !text-xs font-mono font-bold tracking-widest uppercase gap-2",
              )}
            >
              <span>VIEW ALL WORK</span>
              <ArrowIcon />
            </Link>
          </div>

          <HeroShowreel projects={showreelProjects} />
        </div>
      </section>

      <section aria-label="Brands and organizations worked with" className="w-full overflow-hidden py-4 sm:py-6">
        <div className="animate-marquee flex w-max whitespace-nowrap will-change-transform">
          {[0, 1].map((track) => {
            const isDuplicate = track === 1;
            return (
              <div
                key={track}
                className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14 md:gap-16 md:pr-16"
                aria-hidden={isDuplicate ? "true" : undefined}
              >
                {brands.map((brand) => {
                  const scaledWidth = Math.max(
                    1,
                    Math.round((brand.width / brand.height) * MARQUEE_LOGO_HEIGHT),
                  );
                  const content = (
                    <div className="flex shrink-0 items-center">
                      <Image
                        src={brand.image}
                        alt={isDuplicate ? "" : brand.title}
                        width={scaledWidth}
                        height={MARQUEE_LOGO_HEIGHT}
                        className={`h-12 w-auto max-w-none object-contain sm:h-14 md:h-16 lg:h-[4.5rem] ${brand.invertInDarkMode ? "dark:invert" : ""}`}
                      />
                    </div>
                  );

                  return brand.url ? (
                    <a
                      href={brand.url}
                      key={`${track}-${brand.title}`}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={isDuplicate ? -1 : undefined}
                      className="transition-transform hover:-translate-y-0.5"
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={`${track}-${brand.title}`}
                      className="transition-transform hover:-translate-y-0.5"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </section>

      <section className="reveal-section">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div className="relative mx-auto mb-10 w-fit max-w-3xl text-center md:mx-0 md:text-left">
            <SparkleBackground variant="scroll" size={30} />
            <SplitHeading
              as="h2"
              className="font-display text-[clamp(2rem,5.8vw,4.5rem)] sm:text-[clamp(2.4rem,5.8vw,4.5rem)] leading-[1.04] tracking-[-0.04em] text-[#111111] dark:text-white"
            >
              Latest articles
            </SplitHeading>
          </div>

          <BlogPreview initialPosts={latestPosts} />

          <div className="mt-10 flex justify-center md:justify-end">
            <Link
              href="/blog"
              className={getButtonClassName("w-max shrink-0 !px-5 !py-3 !text-[10px] gap-2")}
            >
              <span>Browse articles</span>
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
