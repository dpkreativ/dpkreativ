import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import ContactClient from "./contact-client";
import { buildPageMetadata } from "@/lib/seo";
import { getContactPageSchema } from "@/lib/structured-data";

const description =
  "Contact Divine Orji about building a new web app or improving an existing one. Send a project brief or reach out by email.";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description,
  path: "/contact",
  imageAlt: "Contact Divine Orji",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={getContactPageSchema()} />
      <ContactClient />
    </>
  );
}
