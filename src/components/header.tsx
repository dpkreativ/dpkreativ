"use client";

import { logo, navlinks } from "@/assets/data";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useTheme } from "@/components/theme-provider";
import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import Socials from "./socials";

import { getButtonClassName } from "@/components/button";
import { ArrowIcon } from "@/assets/icons";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  if (!mounted) {
    return <div className="h-10 w-10" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle dark mode"
      aria-pressed={isDark}
      className="flex h-10 w-10 items-center justify-center text-[#111111] transition-colors duration-300 hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300"
    >
      {isDark ? (
        <i className="ri-sun-fill text-base"></i>
      ) : (
        <i className="ri-moon-fill text-base"></i>
      )}
    </button>
  );
}

export default function Header() {
  const [viewModal, setViewModal] = useState(false);
  const headerNavLinks = navlinks
    .filter((link) => link.url !== "/contact")
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-black/10 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#111111]/90">
      <div className="relative z-50 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Left: Logo and text */}
        <div className="flex shrink-0 items-center justify-start">
          <Link
            href="/"
            className="group flex items-center gap-2.5 py-1.5 text-[#111111] transition-colors dark:text-white"
          >
            <Image
              src={logo}
              alt="Divine's logo"
              className="opacity-90 transition-opacity group-hover:opacity-100 dark:invert"
              width={20}
              height={20}
            />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#111111] dark:text-white">
              Divi // Creator
            </span>
          </Link>
        </div>

        {/* Right: Nav Links (Desktop), Theme Toggle, CTA & Menu Trigger (Mobile) */}
        <div className="flex items-center justify-end gap-4 md:gap-6 lg:gap-8">
          <nav aria-label="Primary navigation" className="hidden items-center gap-5 md:flex lg:gap-7">
            {headerNavLinks.map((link) => (
              <Link
                key={link.id}
                href={link.url}
                className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#111111]/68 transition-colors hover:text-[#111111] dark:text-white/70 dark:hover:text-white"
              >
                {link.title}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle />

            <Link
              href="/contact"
              className={getButtonClassName(
                "hidden sm:inline-flex gap-2 !px-4 !py-2.5 !text-[10px] font-mono font-bold tracking-widest uppercase",
              )}
            >
              <span>GET IN TOUCH</span>
              <ArrowIcon />
            </Link>

            <Drawer direction="right" open={viewModal} onOpenChange={setViewModal}>
              <DrawerTrigger asChild>
                <button
                  aria-label="Toggle menu"
                  className="flex h-10 w-10 items-center justify-center text-[#111111] transition-colors duration-300 hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300 md:hidden"
                >
                  <i className="ri-menu-line text-lg font-bold"></i>
                </button>
              </DrawerTrigger>
              <DrawerContent
                aria-describedby={undefined}
                className="!border-l !border-black/10 !bg-white !text-[#111111] p-8 pt-8 dark:!border-white/10 dark:!bg-[#1a1a1a] dark:!text-white sm:!w-[420px]"
              >
                <DrawerHeader className="flex shrink-0 items-center justify-between p-0">
                  <DrawerTitle asChild>
                    <Link
                      href="/"
                      className="group flex items-center gap-2.5 py-1.5"
                      onClick={() => setViewModal(false)}
                    >
                      <Image
                        src={logo}
                        alt="Divine's logo"
                        className="opacity-90 transition-opacity group-hover:opacity-100 dark:invert"
                        width={20}
                        height={20}
                      />
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#111111] dark:text-white">
                        Divi // Creator
                      </span>
                    </Link>
                  </DrawerTitle>
                  <DrawerClose asChild>
                    <button
                      aria-label="Close menu"
                      className="flex h-10 w-10 items-center justify-center text-[#111111] transition-colors duration-300 hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300"
                    >
                      <i className="ri-close-large-line text-lg"></i>
                    </button>
                  </DrawerClose>
                </DrawerHeader>

                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-1 flex-col items-center justify-center gap-8 py-8 text-center font-display text-4xl leading-none tracking-tight"
                >
                  {headerNavLinks.map((link) => (
                    <Link
                      key={link.id}
                      onClick={() => setViewModal(false)}
                      href={link.url}
                      className="text-[#111111] transition-colors hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300"
                    >
                      {link.title}
                    </Link>
                  ))}
                </nav>

                <div className="mt-auto flex flex-col items-center border-t border-black/10 pt-8 text-center dark:border-white/10">
                  <div className="mb-6 w-full sm:hidden">
                    <Link
                      href="/contact"
                      onClick={() => setViewModal(false)}
                      className={getButtonClassName(
                        "w-full inline-flex gap-2 !py-3 !text-[10px] font-mono font-bold tracking-widest uppercase justify-center",
                      )}
                    >
                      <span>GET IN TOUCH</span>
                      <ArrowIcon />
                    </Link>
                  </div>
                  <p className="mb-5 text-center font-mono text-[11px] font-bold uppercase tracking-[0.32em] text-[#111111]/45 dark:text-white/50">
                    Connect
                  </p>
                  <Socials className="justify-center px-0" />
                </div>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </div>
    </header>
  );
}
