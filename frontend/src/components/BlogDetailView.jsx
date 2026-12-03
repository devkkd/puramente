"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import { getBlogBySlug } from "@/lib/api";
import {
  formatBlogHtml,
  getBlogCountrySlug,
  getBlogUrl,
  slugifyCountry,
} from "@/lib/blogUtils";

export default function BlogDetailView({ slug, countrySlug = "" }) {
  const [data, setData] = useState({ blog: null, recentBlogs: [] });
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  const normalizedCountrySlug = slugifyCountry(countrySlug);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await getBlogBySlug(slug);
        if (res.success && res.data?.blog) {
          const fetchedBlog = res.data.blog;
          const fetchedCountrySlug = getBlogCountrySlug(fetchedBlog);

          if (
            normalizedCountrySlug &&
            fetchedCountrySlug &&
            fetchedCountrySlug !== normalizedCountrySlug
          ) {
            setNotFound(true);
          } else {
            setData(res.data);
          }
        } else {
          setNotFound(true);
        }
      } catch (err) {
        console.error(err);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchBlog();
  }, [slug, normalizedCountrySlug]);

  // Inject meta title, description, OG tags, and JSON-LD schema dynamically
  useEffect(() => {
    if (!data.blog) return;
    const { blog } = data;

    const resolvedTitle = blog.metaTitle || blog.title;
    document.title = resolvedTitle;

    const resolvedDesc = blog.metaDescription || blog.excerpt;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute("content", resolvedDesc);

    const setOg = (property, content) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };
    setOg("og:title", resolvedTitle);
    setOg("og:description", resolvedDesc);
    if (blog.imageUrl) setOg("og:image", blog.imageUrl);

    if (blog.schema) {
      const rawSchema = String(blog.schema).trim();
      if (rawSchema) {
        let scriptTag = document.querySelector('script[data-blog-schema="true"]');
        if (!scriptTag) {
          scriptTag = document.createElement("script");
          scriptTag.setAttribute("type", "application/ld+json");
          scriptTag.setAttribute("data-blog-schema", "true");
          document.head.appendChild(scriptTag);
        }

        const cleanedSchema = rawSchema
          .replace(/^<script[^>]*>/i, "")
          .replace(/<\/script>\s*$/i, "")
          .trim();

        try {
          JSON.parse(cleanedSchema);
          scriptTag.textContent = cleanedSchema;
        } catch (error) {
          console.warn("Invalid blog schema JSON-LD skipped:", error.message);
        }
      }
    }
  }, [data.blog]);

  const formattedHtml = useMemo(
    () => formatBlogHtml(data.blog?.content || ""),
    [data.blog?.content]
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading blog...
      </div>
    );
  }

  if (notFound || !data.blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
        <p className="text-red-500 font-medium">Blog not found.</p>
        <Link href="/blog" className="text-sm text-[#0082A4] hover:underline font-semibold">
          ← Back to All Blogs
        </Link>
      </div>
    );
  }

  const { blog, recentBlogs } = data;
  const blogCountrySlug = getBlogCountrySlug(blog);

  return (
    <main className="w-full bg-white font-mona pb-24">
      {/* HERO IMAGE */}
      <div className="w-full h-[40vh] md:h-[60vh] lg:h-[70vh] bg-gray-100 mb-12">
        <img
          src={blog.imageUrl}
          alt={blog.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* MAIN CONTENT (Left side) */}
          <div className="lg:col-span-8">
            {/* Meta & Country Breadcrumb */}
            <div className="flex flex-wrap justify-between items-center gap-3 mb-8 border-b border-gray-100 pb-6">
              <span className="text-gray-500 text-sm">
                {new Date(blog.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>

              <div className="flex items-center gap-2 text-xs">
                <Link
                  href="/blog"
                  className="text-gray-500 hover:text-[#0082A4] transition-colors"
                >
                  Blogs
                </Link>
                {blog.country && blogCountrySlug && (
                  <>
                    <span className="text-gray-300">/</span>
                    <Link
                      href={`/blog/${blogCountrySlug}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold bg-[#E2FCFF] text-[#0082A4] border border-[#00a3c4]/20 hover:bg-[#0082A4] hover:text-white transition-colors"
                    >
                      <Globe size={12} />
                      {blog.country}
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Render Raw HTML safely with full typography & HTML table support */}
            <div
              className="text-gray-800 text-base md:text-lg leading-relaxed 
                         [&_h1]:text-3xl [&_h1]:md:text-4xl [&_h1]:lg:text-5xl [&_h1]:font-playfair [&_h1]:font-bold [&_h1]:text-gray-900 [&_h1]:mb-8 [&_h1]:leading-snug
                         [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:font-playfair [&_h2]:font-bold [&_h2]:text-gray-900 [&_h2]:mt-12 [&_h2]:mb-6
                         [&_h3]:text-xl [&_h3]:md:text-2xl [&_h3]:font-bold [&_h3]:text-gray-900 [&_h3]:mt-10 [&_h3]:mb-4
                         [&_h4]:text-lg [&_h4]:font-bold [&_h4]:text-gray-900 [&_h4]:mt-8 [&_h4]:mb-3
                         [&_p]:mb-6
                         [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-8 [&_li]:mb-3
                         [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-8
                         [&_a]:text-[#00a3c4] [&_a]:underline hover:[&_a]:text-[#0082a4]
                         [&_blockquote]:border-l-4 [&_blockquote]:border-[#00a3c4] [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:text-gray-600 [&_blockquote]:my-8
                         [&_strong]:font-bold [&_strong]:text-gray-900
                         [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-xl [&_img]:my-6
                         [&_hr]:border-gray-200 [&_hr]:my-8
                         [&_.blog-table-wrap]:w-full [&_.blog-table-wrap]:overflow-x-auto [&_.blog-table-wrap]:my-8 [&_.blog-table-wrap]:rounded-lg [&_.blog-table-wrap]:border [&_.blog-table-wrap]:border-gray-200
                         [&_table]:w-full [&_table]:border-collapse [&_table]:text-left [&_table]:text-sm [&_table]:md:text-base [&_table]:bg-white
                         [&_caption]:text-xs [&_caption]:text-gray-500 [&_caption]:py-2
                         [&_thead]:bg-[#E2FCFF]/70
                         [&_th]:border [&_th]:border-gray-200 [&_th]:px-4 [&_th]:py-3 [&_th]:font-bold [&_th]:text-gray-900 [&_th]:bg-[#E2FCFF]/60
                         [&_td]:border [&_td]:border-gray-200 [&_td]:px-4 [&_td]:py-3 [&_td]:text-gray-700 [&_td]:align-top
                         [&_tbody_tr:nth-child(even)]:bg-gray-50/70
                         [&_tbody_tr:hover]:bg-[#F4f9fa]"
              dangerouslySetInnerHTML={{ __html: formattedHtml }}
            />
          </div>

          {/* SIDEBAR: RECENT BLOGS (Right side) */}
          <div className="lg:col-span-4">
            <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-8 pb-4 border-b border-gray-100">
              Recent Post
            </h3>

            <div className="space-y-12">
              {recentBlogs.length > 0 ? (
                recentBlogs.map((recent) => {
                  const recentHref = getBlogUrl(recent);
                  return (
                    <div key={recent._id} className="flex flex-col group">
                      <Link
                        href={recentHref}
                        className="w-full aspect-[4/3] bg-gray-100 mb-4 overflow-hidden"
                      >
                        <img
                          src={recent.imageUrl}
                          alt={recent.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </Link>
                      {recent.country && (
                        <span className="text-[11px] font-semibold text-[#0082A4] uppercase tracking-wider mb-1.5">
                          {recent.country}
                        </span>
                      )}
                      <Link href={recentHref}>
                        <h4 className="font-bold text-gray-900 text-lg mb-2 leading-snug group-hover:text-[#00a3c4] transition-colors">
                          {recent.title}
                        </h4>
                      </Link>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                        {recent.excerpt}
                      </p>
                      <Link
                        href={recentHref}
                        className="text-[#00a3c4] text-sm font-medium hover:underline border-b border-[#00a3c4]/30 pb-0.5 w-fit"
                      >
                        Read Full Blog →
                      </Link>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm text-gray-500">No other recent blogs.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
