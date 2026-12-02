"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

let hasRenderedInitialRoute = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!hasRenderedInitialRoute) {
        hasRenderedInitialRoute = true;
        return;
      }

      if (
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      gsap.from(containerRef.current, {
        y: 16,
        opacity: 0,
        duration: 0.4,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    },
    { scope: containerRef },
  );

  return <div ref={containerRef}>{children}</div>;
}
