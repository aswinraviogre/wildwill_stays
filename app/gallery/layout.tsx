import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Photo Gallery",
  description:
    "Browse photos of Wildvill Stays properties including Geo Greens and Crocolake Hut Resort in Wayanad.",
  path: "/gallery",
});

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
