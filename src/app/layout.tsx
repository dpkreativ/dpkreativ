import type { Metadata } from "next";
import {
  Space_Mono,
  Outfit,
  Momo_Trust_Display,
} from "next/font/google";
import "./globals.css";
import "remixicon/fonts/remixicon.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import JsonLd from "@/components/json-ld";
import SmoothScroll from "@/components/smooth-scroll";
import { ThemeProvider } from "@/components/theme-provider";
import { getSiteGraphSchema } from "@/lib/structured-data";
import { cn } from "@/lib/utils";
import Script from "next/script";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_TITLE,
  SITE_TWITTER_HANDLE,
  SITE_URL,
} from "@/lib/site";

const mono = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-mono",
  subsets: ["latin"],
});
const body = Outfit({
  weight: ["300", "400", "500", "700"],
  variable: "--font-body",
  subsets: ["latin"],
});
const display = Momo_Trust_Display({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Divine Orji",
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: "Divine Orji", url: "https://github.com/dpkreativ" }],
  creator: "Divine Orji",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: SITE_OG_IMAGE,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: SITE_TWITTER_HANDLE,
    images: [SITE_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.jpg",
    apple: "/icon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        mono.variable,
        body.variable,
        display.variable,
      )}
      suppressHydrationWarning
    >
      <head>
        <Script id="theme-script" strategy="beforeInteractive">
          {`
            (function() {
              try {
                var theme = localStorage.getItem("theme");
                if (!theme) theme = "system";
                if (theme === "system") {
                  theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
                }
                document.documentElement.classList.remove("dark", "light");
                document.documentElement.classList.add(theme);
              } catch (e) {}
            })();
          `}
        </Script>
        <JsonLd data={getSiteGraphSchema()} />
      </head>
        <body className="flex min-h-screen flex-col overflow-x-hidden bg-white font-body text-black antialiased transition-colors duration-300 selection:bg-zinc-800 selection:text-white dark:bg-[#111111] dark:text-white dark:selection:bg-zinc-200 dark:selection:text-black">
          <ThemeProvider>
            <SmoothScroll>
              <Header />
              {children}
              <Footer />
            </SmoothScroll>
          </ThemeProvider>
        </body>
    </html>
  );
}
