import type { Metadata } from "next";

export const SITE_URL = "https://www.mithilawindow.in";
export const OG_IMAGE = "/OG_image_mithila_window.png";

export const regionalKeywords = [
  "uPVC windows Bhagalpur",
  "uPVC doors Bhagalpur",
  "window installation Bhagalpur",
  "uPVC windows Bihar",
  "uPVC doors Bihar",
  "window and door installation Bihar",
  "uPVC window supplier Purnia",
  "uPVC windows Katihar",
  "window solutions Saharsa",
  "uPVC windows Munger",
  "window installation Kishanganj",
  "uPVC windows Jharkhand",
  "windows and doors near me",
];

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords: string[];
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    keywords: [...new Set([...regionalKeywords, ...keywords])],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title,
      description,
      url: path,
      images: [{ url: OG_IMAGE, alt: "Mithila Window uPVC windows, doors and glass solutions" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}