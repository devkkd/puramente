"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import { getBlogs } from "@/lib/api";
import {
  getBlogUrl,
  getBlogCountrySlug,
  findCountryBySlug,
  slugifyCountry,
} from "@/lib/blogUtils";

export default function BlogListingView({ activeCountrySlug = "" }) {
  const [allBlogs, setAllBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const normalizedActiveSlug = slugifyCountry(activeCountrySlug);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await getBlogs();
        if (res.success && Array.isArray(res.data)) {
          setAllBlogs(res.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Build unique country pills from published blogs (+ active URL country if valid)
  const countryOptions = useMemo(() => {
    const map = new Map();
    for (const blog of allBlogs) {
      if (blog.country) {
        const cSlug = getBlogCountrySlug(blog);
        if (cSlug && !map.has(cSlug)) {
          map.set(cSlug, blog.country);
        }
      }
    }
    if (normalizedActiveSlug && !map.has(normalizedActiveSlug)) {
      const matchedName = findCountryBySlug(normalizedActiveSlug);
      if (matchedName) {
        map.set(normalizedActiveSlug, matchedName);
      }
    }
    return Array.from(map.entries())
      .map(([slug, name]) => ({ slug, name }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [allBlogs, normalizedActiveSlug]);

  const filteredBlogs = useMemo(() => {
    if (!normalizedActiveSlug) return allBlogs;
    return allBlogs.filter(
      (blog) => getBlogCountrySlug(blog) === normalizedActiveSlug
    );
  }, [allBlogs, normalizedActiveSlug]);

  const activeCountryName = useMemo(() => {
    if (!normalizedActiveSlug) return "";
    const found = countryOptions.find((c) => c.slug === normalizedActiveSlug);
    return found?.name || findCountryBySlug(normalizedActiveSlug) || activeCountrySlug;
  }, [countryOptions, normalizedActiveSlug, activeCountrySlug]);

  return (
    <main className="w-full bg-white font-mona pb-12 lg:pb-24 pt-8 lg:pt-16">
      {/* HEADER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 lg:pb-12 flex flex-col items-center text-center">
        <div className="flex items-center gap-3 lg:gap-4 text-[#00a3c4] text-xs font-semibold tracking-widest uppercase mb-3 lg:mb-4">
          <span className="w-10 sm:w-12 md:w-16 h-px bg-[#00a3c4]/50"></span>
          <span>Blogs</span>
          <span className="w-10 sm:w-12 md:w-16 h-px bg-[#00a3c4]/50"></span>
        </div>

        <h1 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight mb-4 lg:mb-6 leading-tight lg:leading-snug">
          <span className="italic text-[#00a3c4] font-medium pr-1.5">Timeless</span>{" "}
          Jewelry Trends &amp; Style Inspiration
        </h1>

        <p className="text-sm font-normal text-gray-600 lg:text-gray-700 max-w-2xl leading-relaxed">
          {activeCountryName
            ? `Explore wholesale jewelry insights, market trends, and manufacturing guides curated for ${activeCountryName}.`
            : "Explore expert tips, latest jewelry trends, care guides, and styling ideas to help you choose pieces that reflect your elegance and personality."}
        </p>
      </section>

      {/* COUNTRY FILTER BAR */}
      {countryOptions.length > 0 && (
        <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-8 lg:mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-gray-500 mb-3">
            <Globe size={14} className="text-[#0082A4]" />
            <span>Country</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/blog"
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                !normalizedActiveSlug
                  ? "bg-[#0082A4] text-white border-[#0082A4] shadow-sm"
                  : "bg-white text-gray-700 border-gray-200 hover:border-[#00a3c4] hover:text-[#0082A4]"
              }`}
            >
              All Countries
            </Link>

            {countryOptions.map((country) => {
              const isActive = normalizedActiveSlug === country.slug;
              return (
                <Link
                  key={country.slug}
                  href={`/blog/${country.slug}`}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                    isActive
                      ? "bg-[#0082A4] text-white border-[#0082A4] shadow-sm"
                      : "bg-white text-gray-700 border-gray-200 hover:border-[#00a3c4] hover:text-[#0082A4]"
                  }`}
                >
                  {country.name}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* BLOG GRID */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center py-10 lg:py-20 text-gray-400 text-sm tracking-widest uppercase animate-pulse">
            Loading blogs...
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="text-center py-10 lg:py-20 text-gray-500 text-sm">
            {activeCountryName ? (
              <div className="space-y-4">
                <p>No blogs published for {activeCountryName} yet.</p>
                <Link
                  href="/blog"
                  className="inline-block text-[#0082A4] font-semibold hover:underline"
                >
                  View All Countries →
                </Link>
              </div>
            ) : (
              "No blogs published yet."
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {filteredBlogs.map((blog) => {
              const blogHref = getBlogUrl(blog);
              const blogCountrySlug = getBlogCountrySlug(blog);

              return (
                <div key={blog._id} className="flex flex-col group">
                  {/* Image */}
                  <Link
                    href={blogHref}
                    className="relative block w-full aspect-[4/3] overflow-hidden mb-4 lg:mb-5 bg-gray-100 rounded-xl lg:rounded-none shadow-sm lg:shadow-none"
                  >
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 z-10 pointer-events-none"></div>
                  </Link>

                  {/* Country Badge */}
                  {blog.country && (
                    <div className="mb-2.5">
                      <Link
                        href={`/blog/${blogCountrySlug}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#E2FCFF] text-[#0082A4] border border-[#00a3c4]/20 hover:bg-[#0082A4] hover:text-white transition-colors"
                      >
                        <Globe size={11} />
                        {blog.country}
                      </Link>
                    </div>
                  )}

                  {/* Content */}
                  <Link href={blogHref}>
                    <h3 className="font-bold text-gray-900 text-lg md:text-xl mb-2 lg:mb-4 leading-snug group-hover:text-[#00a3c4] transition-colors">
                      {blog.title}
                    </h3>
                  </Link>

                  <p className="text-[13px] sm:text-sm text-gray-600 lg:text-gray-700 leading-relaxed mb-4 lg:mb-6 flex-1">
                    {blog.excerpt}
                  </p>

                  <Link
                    href={blogHref}
                    className="text-[#00a3c4] text-xs sm:text-sm font-medium hover:text-[#0082a4] flex items-center gap-1 w-fit pb-0.5 lg:pb-1 border-b border-[#00a3c4]/30 hover:border-[#0082a4] transition-colors uppercase tracking-widest lg:tracking-normal lg:capitalize"
                  >
                    Read Full Blog →
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
