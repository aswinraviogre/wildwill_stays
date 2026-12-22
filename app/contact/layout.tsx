import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Reservations",
  description:
    "Get in touch with Wildvill Stays for stay inquiries, private group bookings, and travel assistance across Wayanad, Ooty, and Coorg.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
