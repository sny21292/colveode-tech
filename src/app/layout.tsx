import type { Metadata, Viewport } from "next";
import { Geist_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { organizationJsonLd } from "@/lib/seo/json-ld";
import { SmoothScroll } from "@/components/Layout/Marketing/smooth-scroll";
import { JsonLd } from "@/components/Shared/json-ld";
import { Analytics } from "@/components/Layout/Marketing/analytics";

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

const homeTitle = `Web & Software Development Company | ${site.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: homeTitle,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  verification: {
    google: "pGSWZo5-IWdXA5HCAHDq-Eojaj_OA0fGoQULKIzlyAs",
  },
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: homeTitle,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#efefec",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${mono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {/* without scripts nothing would lift the hidden starting styles `motion` renders */}
        <noscript>
          <style>{".motion-still{opacity:1!important;transform:none!important;clip-path:none!important}"}</style>
        </noscript>
        <JsonLd data={organizationJsonLd} />
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
