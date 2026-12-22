import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Curated Experiences",
  description:
    "Explore nature trails, scenic viewpoints, and curated local experiences during your stay with Wildvill Stays in Wayanad, Ooty, and Coorg.",
  path: "/experiences",
});

export default function ExperiencesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
