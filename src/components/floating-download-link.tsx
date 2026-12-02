"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

const MD_BREAKPOINT_PX = 768;
const MOBILE_STICKY_TOP_REM = 6;
const DESKTOP_STICKY_TOP_REM = 7;

const buttonClassName =
  "group inline-flex h-10 items-center gap-2 whitespace-nowrap border border-black/20 bg-black px-4 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:bg-zinc-800 dark:border-white/20 dark:bg-[#1a1a1a] dark:text-white dark:hover:bg-[#222222]";

interface FloatingState {
  left: number;
  width: number;
  height: number;
  clampedTop: number | null;
}

function getStickyTopPx() {
  const rootFontSize =
    parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16;
  const rem =
    window.innerWidth >= MD_BREAKPOINT_PX
      ? DESKTOP_STICKY_TOP_REM
      : MOBILE_STICKY_TOP_REM;
  return rem * rootFontSize;
}

export default function FloatingDownloadLink({
  href,
  downloadName,
  label,
}: {
  href: string;
  downloadName: string;
  label: string;
}) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [floating, setFloating] = useState<FloatingState | null>(null);

  useEffect(() => {
    const anchor = anchorRef.current;
    const link = linkRef.current;

    if (!anchor || !link) {
      return;
    }

    const updatePosition = () => {
      const anchorRect = anchor.getBoundingClientRect();

      if (anchorRect.height === 0 && anchorRect.width === 0) {
        return;
      }

      const stickyTop = getStickyTopPx();

      if (anchorRect.top > stickyTop) {
        setFloating((prev) => (prev === null ? prev : null));
        return;
      }

      const linkRect = link.getBoundingClientRect();
      const width = linkRect.width || anchorRect.width;
      const height = linkRect.height || anchorRect.height;

      const boundary = anchor.closest("main");
      let clampedTop: number | null = null;

      if (boundary) {
        const boundaryRect = boundary.getBoundingClientRect();
        if (boundaryRect.height > 0) {
          const paddingBottom =
            parseFloat(window.getComputedStyle(boundary).paddingBottom) || 0;
          const maxTop = boundaryRect.bottom - paddingBottom - height;
          if (maxTop < stickyTop) {
            clampedTop = maxTop;
          }
        }
      }

      const next: FloatingState = {
        left: anchorRect.left,
        width,
        height,
        clampedTop,
      };

      setFloating((prev) => {
        if (
          prev &&
          prev.left === next.left &&
          prev.width === next.width &&
          prev.height === next.height &&
          prev.clampedTop === next.clampedTop
        ) {
          return prev;
        }
        return next;
      });
    };

    updatePosition();

    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition);

    let isMounted = true;
    document.fonts?.ready.then(() => {
      if (isMounted) {
        updatePosition();
      }
    });

    return () => {
      isMounted = false;
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, []);

  return (
    <div
      ref={anchorRef}
      className="inline-block"
      style={
        floating
          ? {
              width: floating.width,
              height: floating.height,
            }
          : undefined
      }
    >
      <a
        ref={linkRef}
        href={href}
        download={downloadName}
        style={
          floating
            ? {
                left: floating.left,
                ...(floating.clampedTop !== null ? { top: floating.clampedTop } : {}),
              }
            : undefined
        }
        className={cn(
          buttonClassName,
          floating && "fixed top-24 z-40 md:top-28",
        )}
      >
        <span>{label}</span>
        <i className="ri-download-line text-sm transition-transform duration-200 group-hover:translate-y-0.5" />
      </a>
    </div>
  );
}
