import type { Metadata } from "next";
import { siteUrl } from "@/lib/env";

const defaultTitle = "Chinna Gudapati — Entrepreneur, Builder & Business Strategist";
const defaultDescription =
  "Chinna Gudapati is an entrepreneur and business strategist building businesses across technology, experiences and emerging opportunities.";

export function pageMeta(opts?: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const title = opts?.title || defaultTitle;
  const description = opts?.description || defaultDescription;
  const url = `${siteUrl()}${opts?.path || ""}`;
  const image = opts?.image
    ? opts.image.startsWith("http")
      ? opts.image
      : `${siteUrl()}${opts.image}`
    : `${siteUrl()}/images/chinna-portrait-hero.png`;

  return {
    metadataBase: new URL(siteUrl()),
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Chinna Gudapati",
      type: opts?.type || "website",
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Chinna Gudapati",
    jobTitle: "Entrepreneur and business strategist",
    url: siteUrl(),
    image: `${siteUrl()}/images/chinna-portrait-hero.png`,
    description:
      "Entrepreneur and business strategist building businesses across technology, experiences and emerging opportunities.",
  };
}
