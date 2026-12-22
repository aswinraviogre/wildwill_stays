import type { Metadata } from "next";

export const SITE_URL = "https://wildvillstays.com";
export const SITE_NAME = "Wildvill Stays";
export const DEFAULT_TITLE = "Wildvill Stays | Unique Stays in Wayanad, Ooty & Coorg";
export const DEFAULT_DESCRIPTION =
  "Discover handpicked stays and beautiful properties in Wayanad, Ooty and Coorg. Explore comfortable places to stay with Wildvill Stays.";

export const DEFAULT_OG_IMAGE = {
  url: "/images/logo/wildvill-logo.jpg",
  width: 1024,
  height: 1024,
  alt: "Wildvill Stays Official Logo",
};

interface PageSeoOptions {
  title: string;
  description: string;
  path?: string;
  absoluteTitle?: boolean;
}

/** Builds consistent canonical, Open Graph, and Twitter Card metadata for a route. */
export function buildPageMetadata({
  title,
  description,
  path = "",
  absoluteTitle = false,
}: PageSeoOptions): Metadata {
  const canonicalUrl = path ? `${SITE_URL}${path}` : SITE_URL;
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
