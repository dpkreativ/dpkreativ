"use client";

import {
  aboutMe,
  certifications,
  education,
  experience,
  languages,
  portraits,
  projects,
  roleKicker,
  skills,
} from "@/assets/data";
import content from "@/data/content.json";
import FloatingDownloadLink from "@/components/floating-download-link";
import PortraitSlideshow from "@/components/portrait-slideshow";
import RevealText from "@/components/reveal-text";
import SpeakerBio from "@/components/speaker-bio";
import SplitHeading from "@/components/split-heading";
import { groupExperience, type ExperienceItem } from "@/lib/experience";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { useMemo, useRef } from "react";
import SparkleBackground from "@/components/sparkle-background";

const BLOG_PHRASE = "my blog";

function renderParagraphWithBlogLink(paragraph: string) {
  const index = paragraph.indexOf(BLOG_PHRASE);
  if (index === -1) {
    return paragraph;
  }

  const before = paragraph.slice(0, index);
  const after = paragraph.slice(index + BLOG_PHRASE.length);

  return (
    <>
      {before}
      <Link
        href="/blog"
        className="underline underline-offset-4 text-black transition-opacity hover:opacity-75 dark:text-white"
      >
        {BLOG_PHRASE}
      </Link>
      {after}
    </>
  );
}

export default function About() {
  const container = useRef(null);

  const groupedExperience = useMemo(
    () => groupExperience(experience as ExperienceItem[]),
    []
  );

  useGSAP(
    () => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      gsap.from(".about-text", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    },
    { scope: container }
  );

  return (
    <main ref={container} className="flex-1 w-full flex flex-col pt-[84px] bg-white text-[#111111] dark:bg-[#111111] dark:text-white">
      {/* Decorative Grid Background */}
      <div
        className="fixed inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none -z-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(17, 17, 17, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(17, 17, 17, 0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Top Profile Grid */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Narrative & Skills */}
        <div className="lg:col-span-7 space-y-10">
          <header className="max-w-4xl space-y-4">
            <div className="relative w-fit max-w-full">
              <SparkleBackground variant="sparkle" size={34} />
              <SplitHeading
                as="h1"
                className="font-display text-3xl sm:text-6xl md:text-7xl uppercase tracking-tighter leading-[0.88] text-black dark:text-white"
              >
                About Me
              </SplitHeading>
            </div>

            <RevealText
              as="p"
              className="about-kicker font-mono text-xs md:text-sm text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest"
            >
              {roleKicker}
            </RevealText>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              <FloatingDownloadLink
                href="/api/cv"
                downloadName="divine-orji-cv.pdf"
                label="Download CV (PDF)"
              />
              <a href="#speaker-bio" className="font-mono text-xs font-bold uppercase tracking-wider underline underline-offset-4">
                Speaker bio
              </a>
            </div>
          </header>

          <div className="space-y-6 font-body text-base md:text-xl font-normal leading-relaxed text-[#111111]/80 dark:text-zinc-300 about-text">
            {aboutMe.map((paragraph) => (
              <p
                key={paragraph}
                className="border-l-2 border-black/20 dark:border-white/20 pl-6 leading-relaxed"
              >
                {renderParagraphWithBlogLink(paragraph)}
              </p>
            ))}
          </div>

          {/* Core Skills Matrix */}
          <div className="about-text grid gap-4 border border-black/15 bg-white p-6 dark:border-white/15 dark:bg-[#0A0A0A] md:p-8">
            <div className="flex items-center justify-between border-b border-black/10 pb-3 dark:border-white/10">
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Skills
              </span>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="border border-black/10 bg-black/[0.03] px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-black dark:border-white/15 dark:bg-white/[0.05] dark:text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Visual Portrait */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden border border-black/15 bg-black/[0.02] dark:border-white/15 dark:bg-white/[0.02] about-image">
            <PortraitSlideshow
              images={portraits}
              alt="Divine Orji"
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-all duration-700"
            />
          </div>
        </div>
      </div>

      {/* Selected Work & Career Snapshot */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 pb-20 md:pb-28 grid gap-14">
        <SpeakerBio bio={content.speakerBio} />

        <section className="grid gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-black/15 pb-6 dark:border-white/15">
            <div className="relative w-fit max-w-full">
              <SparkleBackground variant="layers" size={28} />
              <SplitHeading
                as="h2"
                className="font-display text-2xl sm:text-3xl md:text-5xl uppercase tracking-tighter leading-none"
              >
                Selected work
              </SplitHeading>
            </div>
            <Link href="/work" className="font-mono text-xs font-bold uppercase tracking-wider underline underline-offset-4">
              Browse all work
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {content.selectedWork.map(({ title, url, summary }) => {
              const matchingProject = projects.find(
                (project) => project.title.toLowerCase() === title.toLowerCase()
              );

              return (
                <article
                  key={title}
                  className="grid content-start gap-3 border border-black/15 bg-white p-6 dark:border-white/15 dark:bg-[#1a1a1a] md:p-8"
                >
                  <h3 className="font-display text-xl sm:text-2xl uppercase tracking-tight">
                    {matchingProject ? (
                      <Link
                        href={`/work/${matchingProject.slug}`}
                        className="underline underline-offset-4"
                      >
                        {title}
                      </Link>
                    ) : (
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-4"
                      >
                        {title}
                      </a>
                    )}
                  </h3>
                  <p className="font-body text-base leading-relaxed text-[#111111]/80 dark:text-zinc-300">
                    {summary}
                  </p>
                  {matchingProject && (
                    <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-[11px] font-bold uppercase tracking-wider">
                      <Link
                        href={`/work/${matchingProject.slug}`}
                        className="underline underline-offset-4 text-black transition-opacity hover:opacity-70 dark:text-white"
                      >
                        Case study
                      </Link>
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-zinc-600 underline underline-offset-4 transition-opacity hover:opacity-70 dark:text-zinc-400"
                      >
                        Live site ↗
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section className="grid gap-8 about-text">
          <div className="border-b border-black/15 pb-6 dark:border-white/15">
            <div className="relative w-fit max-w-full">
              <SparkleBackground variant="briefcase" size={28} />
              <SplitHeading
                as="h2"
                className="font-display text-2xl sm:text-3xl md:text-5xl uppercase tracking-tighter leading-none"
              >
                Work experience
              </SplitHeading>
            </div>
          </div>

          <div className="grid gap-6">
            {groupedExperience.map((item, idx) => (
              <article
                key={item.company}
                className="grid gap-6 border border-black/15 bg-white p-6 dark:border-white/15 dark:bg-[#1a1a1a] md:p-8 lg:grid-cols-12 lg:items-start"
              >
                {/* Meta details */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-3 border-b border-black/10 pb-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6 dark:border-white/10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center border border-black/15 bg-black/[0.04] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-black dark:border-white/15 dark:bg-white/[0.06] dark:text-white">
                        {`0${idx + 1}`}
                      </span>
                      <span className="inline-flex items-center border border-black/10 bg-black/[0.02] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl sm:text-2xl uppercase tracking-tight text-black dark:text-white">
                      {item.company}
                    </h3>

                    {item.roles.length === 1 ? (
                      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold">
                        {item.roles[0].role}
                      </p>
                    ) : (
                      <div className="mt-2 flex flex-col gap-1">
                        {item.roles.map((r) => (
                          <span
                            key={r.role}
                            className="font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-bold"
                          >
                            {"// "}{r.role}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-8 space-y-6">
                  {item.roles.map((roleItem, rIdx) => (
                    <div
                      key={`${roleItem.role}-${roleItem.period}`}
                      className={rIdx > 0 ? "border-t border-black/10 pt-6 dark:border-white/10" : "space-y-4"}
                    >
                      {item.roles.length > 1 && (
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-black/5 pb-2 dark:border-white/5">
                          <span className="font-mono text-xs font-bold uppercase tracking-wider text-black dark:text-white">
                            {roleItem.role}
                          </span>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                            {roleItem.period}
                          </span>
                        </div>
                      )}

                      <p className="font-body text-base leading-relaxed text-[#111111]/80 dark:text-zinc-300">
                        {roleItem.summary}
                      </p>

                      {roleItem.highlights && roleItem.highlights.length > 0 && (
                        <ul className="mt-3 grid gap-2.5 font-body text-sm leading-relaxed text-[#111111]/70 dark:text-zinc-400">
                          {roleItem.highlights.map((highlight: string) => (
                            <li key={highlight} className="flex gap-3 items-start">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-black dark:bg-white" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education, Credentials & Languages */}
        <section className="grid items-start gap-8 about-text lg:grid-cols-2">
          {/* Education */}
          <article className="grid content-start gap-6 border border-black/15 bg-white p-6 dark:border-white/15 dark:bg-[#1a1a1a] md:p-8">
            <div className="border-b border-black/10 pb-4 dark:border-white/10">
              <div className="relative w-fit max-w-full">
                <SparkleBackground variant="gradcap" size={26} />
                <RevealText as="h2" className="font-display text-xl sm:text-2xl md:text-3xl uppercase tracking-tight">
                  Education
                </RevealText>
              </div>
            </div>

            <div className="grid gap-6">
              {education.map((item) => (
                <div key={item.institution} className="grid gap-1.5">
                  <p className="font-display text-xl uppercase tracking-tight text-black dark:text-white">
                    {item.degree}
                  </p>
                  <p className="font-body text-base leading-relaxed text-[#111111]/75 dark:text-zinc-300">
                    {item.institution}
                  </p>
                  <span className="inline-flex w-fit items-center border border-black/10 bg-black/[0.02] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* Credentials & Languages */}
          <article className="grid content-start gap-6 border border-black/15 bg-white p-6 dark:border-white/15 dark:bg-[#1a1a1a] md:p-8">
            <div className="border-b border-black/10 pb-4 dark:border-white/10">
              <RevealText as="h2" className="font-display text-xl sm:text-2xl md:text-3xl uppercase tracking-tight">
                Credentials and languages
              </RevealText>
            </div>

            <div className="space-y-6">
              <ul className="grid gap-2.5 font-body text-sm leading-relaxed text-[#111111]/80 dark:text-zinc-300">
                {certifications.map((item) => (
                  <li key={item} className="flex gap-3 items-start">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-black dark:bg-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-black/10 pt-4 dark:border-white/10">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                  Languages
                </span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {languages.map((item) => (
                    <span
                      key={item}
                      className="border border-black/10 bg-black/[0.03] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-black dark:border-white/15 dark:bg-white/[0.05] dark:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
