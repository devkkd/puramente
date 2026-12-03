"use client";

import React from "react";
import { useParams } from "next/navigation";
import BlogListingView from "@/components/BlogListingView";
import BlogDetailView from "@/components/BlogDetailView";
import { findCountryBySlug } from "@/lib/blogUtils";

export default function BlogSlugOrCountryPage() {
  const { slug } = useParams();
  const matchedCountry = findCountryBySlug(slug);

  if (matchedCountry) {
    return <BlogListingView activeCountrySlug={slug} />;
  }

  return <BlogDetailView slug={slug} />;
}
