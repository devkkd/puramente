"use client";

import React from "react";
import { useParams } from "next/navigation";
import BlogDetailView from "@/components/BlogDetailView";

export default function CountryBlogDetailPage() {
  const { slug, blogSlug } = useParams();

  return <BlogDetailView slug={blogSlug} countrySlug={slug} />;
}
