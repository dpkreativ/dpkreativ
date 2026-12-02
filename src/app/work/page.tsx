import type { Metadata } from "next";
import { projects } from "@/assets/data";
import JsonLd from "@/components/json-ld";
import WorkClient from "./work-client";
import { buildPageMetadata } from "@/lib/seo";
import { getWorkCollectionSchema } from "@/lib/structured-data";

const description =
  "Explore client web apps, shipped products, and case studies built by Divine Orji with Next.js, TypeScript, Supabase, and Tailwind CSS.";

export const metadata: Metadata = buildPageMetadata({
  title: "Work",
  description,
  path: "/work",
  imageAlt: "Divine Orji project portfolio",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={getWorkCollectionSchema(projects)} />
      <WorkClient />
    </>
  );
}
