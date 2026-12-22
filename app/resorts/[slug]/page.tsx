import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import { RESORTS_DATA } from "@/data/resortsData";
import { buildPageMetadata } from "@/lib/seo";
import ResortClientView from "./ResortClientView";

function findResortBySlug(slug: string) {
  return RESORTS_DATA.find(
    (r) =>
      r.slug === slug ||
      (r.slug === "whispering-woods" &&
        (slug === "crocolake-hut" || slug === "crocolake-hut-resort"))
  );
}

export function generateStaticParams() {
  return RESORTS_DATA.map((resort) => ({
    slug: resort.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resort = findResortBySlug(slug);

  if (!resort) {
    return { title: "Property Not Found" };
  }

  return buildPageMetadata({
    title: `${resort.name} — ${resort.tagline}`,
    description: resort.shortDescription,
    path: `/resorts/${resort.slug}`,
  });
}

export default async function ResortPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resort = findResortBySlug(slug);

  if (!resort) {
    notFound();
  }

  return <ResortClientView resort={resort} />;
}
