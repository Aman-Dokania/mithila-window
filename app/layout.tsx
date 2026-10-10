import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "./components/site-footer";
import { WhatsAppButton } from "./components/whatsapp-button";
import { OG_IMAGE, regionalKeywords, SITE_URL } from "./lib/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "uPVC Windows & Doors in Bhagalpur, Bihar | Mithila Window",
  description: "Made-to-measure uPVC windows and doors, invisible grills, mosquito mesh and toughened glass in Bhagalpur, with service across Bihar and Jharkhand.",
  keywords: [
    ...regionalKeywords,
    "uPVC window manufacturer Bhagalpur",
    "custom uPVC windows and doors",
    "invisible grill installation Bihar",
    "mosquito mesh sliding systems Bhagalpur",
    "toughened glass installation Bhagalpur",
    "made-to-measure windows and doors in Bihar",
  ],
  applicationName: "Mithila Window",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Mithila Window",
    locale: "en_IN",
    title: "uPVC Windows & Doors in Bhagalpur, Bihar | Mithila Window",
    description: "Made-to-measure uPVC windows and doors, invisible grills, mosquito mesh and toughened glass in Bhagalpur, with service across Bihar and Jharkhand.",
    url: SITE_URL,
    images: [{ url: OG_IMAGE, alt: "Mithila Window uPVC windows, doors and glass solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "uPVC Windows & Doors in Bhagalpur, Bihar | Mithila Window",
    description: "Made-to-measure uPVC windows and doors, invisible grills, mosquito mesh and toughened glass in Bhagalpur, with service across Bihar and Jharkhand.",
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon_io/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon_io/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon_io/favicon.ico" },
    ],
    apple: "/favicon_io/apple-touch-icon.png",
  },
  manifest: "/favicon_io/site.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
