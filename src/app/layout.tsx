import type { Metadata, Viewport } from "next";
import { Libre_Franklin } from "next/font/google";
import "./globals.css";

// One statement face for everything, with tabular figures for the money.
const franklin = Libre_Franklin({ subsets: ["latin"], variable: "--font-franklin" });

const title = "Why My Bill";
const description = "Ask why a household energy or water bill changed and see the £ split, the causes and the evidence.";

// Shared links unfurl with a preview card; the image is opengraph-image.tsx.
// SITE_URL (the deployed address) makes the image URL absolute; without it
// Next.js uses the Vercel URL or localhost.
export const metadata: Metadata = {
  metadataBase: process.env.SITE_URL ? new URL(process.env.SITE_URL) : undefined,
  title,
  description,
  openGraph: { title, description, siteName: title, type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#13224a",
  // The page is light only; this keeps browsers from darkening it themselves.
  colorScheme: "only light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${franklin.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
