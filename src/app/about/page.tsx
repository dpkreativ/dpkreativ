import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import AboutClient from "./about-client";
import { buildPageMetadata } from "@/lib/seo";
import { getAboutPageSchema } from "@/lib/structured-data";

const description =
  "Meet Divine Orji, a full-stack software engineer and Head of Engineering at The Kreativ Studio. Explore his work in food ordering, education, and publishing.";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description,
  path: "/about",
  imageAlt: "Portrait of Divine Orji",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={getAboutPageSchema()} />
      <AboutClient />
    </>
  );
}
