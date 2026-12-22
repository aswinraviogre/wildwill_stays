import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { buildPageMetadata, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  absoluteTitle: true,
});

export default function HomePage() {
  return <HomeClient />;
}
