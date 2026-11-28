import type { Metadata } from "next";
import { siteUrl } from "@/lib/env";

const defaultTitle = "Chinna Gudapati";
const defaultDescription = "Notes, ventures, and occasional writing from Chinna Gudapati.";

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
    jobTitle: "",
    url: siteUrl(),
    image: `${siteUrl()}/images/chinna-portrait-hero.png`,
    description: "Notes, ventures, and occasional writing from Chinna Gudapati.",
  };
}
