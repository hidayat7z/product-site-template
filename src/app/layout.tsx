import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/content/site";

const fraunces = localFont({ src: [{ path: "./fonts/fraunces-latin-full-normal.woff2", weight: "100 900", style: "normal" }, { path: "./fonts/fraunces-latin-full-italic.woff2", weight: "100 900", style: "italic" }], variable: "--font-fraunces", display: "swap" });
const inter = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? site.brand.siteUrl;
const pageTitle = site.metadata.title;
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: site.metadata.description,
  openGraph: { title: pageTitle, description: site.metadata.socialDescription, type: "website", images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: site.metadata.socialImageAlt }] },
  twitter: { card: "summary_large_image", title: pageTitle, description: site.metadata.socialDescription, images: ["/twitter-image.jpg"] },
};
export const viewport: Viewport = { themeColor: "#f8efe3" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${fraunces.variable} ${inter.variable}`}><body className="grain min-h-full overflow-x-hidden"><svg width="0" height="0" className="absolute" aria-hidden="true"><clipPath id="arch-clip" clipPathUnits="objectBoundingBox"><path d="M0,1 V0.36 C0,0.2 0.3,0.1 0.5,0 C0.7,0.1 1,0.2 1,0.36 V1 Z" /></clipPath></svg>{children}</body></html>;
}
