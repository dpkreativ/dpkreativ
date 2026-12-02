import type { Metadata } from "next";
import Link from "next/link";
import SparkleBackground from "@/components/sparkle-background";

export const metadata: Metadata = {
  title: "Not Found",
  description: "The requested page could not be found on divineorji.com.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Not Found | Divine Orji",
    description: "The requested page could not be found on divineorji.com.",
  },
  twitter: {
    card: "summary",
    title: "Not Found | Divine Orji",
    description: "The requested page could not be found on divineorji.com.",
  },
};

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center h-screen p-5 relative overflow-hidden">
      <div className="relative w-fit">
        <SparkleBackground variant="compass" size={28} />
        <h1>Page not found</h1>
      </div>
      <p>The page may have moved, or the address may be incorrect.</p>
      <Link href="/">Return home</Link>
    </main>
  );
}
