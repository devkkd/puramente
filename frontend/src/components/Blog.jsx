"use client";

import React, { useState, useEffect, useRef } from "react";
import BlogCard from "./BlogCard";
import { getBlogs } from "@/lib/api"; 
import { getBlogUrl } from "@/lib/blogUtils"; 

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollContainerRef = useRef(null);
  const sectionRef = useRef(null);

  // Fetch blogs from API and take up to the 10 most recent
  useEffect(() => {
    const fetchRecentBlogs = async () => {
      try {
        const res = await getBlogs();
        if (res.success && res.data) {
          const latestBlogs = [...res.data]
            .sort(
              (a, b) =>
                new Date(b.createdAt || 0).getTime() -
                new Date(a.createdAt || 0).getTime()
            )
            .slice(0, 10);
          setBlogs(latestBlogs);
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentBlogs();
  }, []);

  // Sync custom progress bar with scroll position
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      const totalScroll = scrollWidth - clientWidth;

      if (totalScroll > 0) {
        setScrollProgress((scrollLeft / totalScroll) * 100);
      } else {
        setScrollProgress(0);
      }
    }
  };

  // Arrow button navigation (slide one full visible view of blog cards)
  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = container.clientWidth;

      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Intersection Observer to trigger the pop-up animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 } // Triggers when 10% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section className="w-full py-12 md:py-16 bg-white font-mona overflow-hidden" ref={sectionRef}>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        
        {/* --- HEADER SECTION --- */}
        <div className={`flex flex-col items-center transform transition-all duration-1000 w-full px-2 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          {/* Top Subheading */}
          <div className="flex items-center gap-2 md:gap-4 text-[#00a3c4] text-[10px] sm:text-xs md:text-sm font-normal tracking-widest uppercase mb-4 lg:mb-6">
            <span className="w-10 sm:w-16 lg:w-24 h-px bg-[#00a3c4]"></span>
            <span>Blogs</span>
            <span className="w-10 sm:w-16 lg:w-24 h-px bg-[#00a3c4]"></span>
          </div>

          {/* Main Heading */}
          <h2 className="font-playfair text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 lg:mb-5 text-center leading-tight">
            <span className="italic text-[#00a3c4] font-medium pr-1.5">Timeless</span> 
            Jewelry Trends & Style Inspiration
          </h2>

          {/* Content Text */}
          <p className="text-sm md:text-base font-normal text-gray-600 mb-10 lg:mb-16 max-w-2xl text-center leading-relaxed">
            Explore expert tips, latest jewelry trends, care guides, and styling ideas to help you choose pieces that reflect your elegance and personality.
          </p>
        </div>

        {/* --- SLIDER SECTION --- */}
        {loading ? (
          <div className="w-full py-10 flex justify-center text-gray-400 text-sm tracking-widest uppercase animate-pulse">
            Loading recent blogs...
          </div>
        ) : blogs.length > 0 ? (
          <div className="w-full flex flex-col items-center">
            <div
              ref={scrollContainerRef}
              onScroll={handleScroll}
              className="w-full flex overflow-x-auto gap-6 md:gap-8 lg:gap-10 pb-6 lg:pb-10 snap-x snap-mandatory hide-scrollbar pt-2 items-stretch"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {blogs.map((blog, index) => {
                // Map backend data format to the format BlogCard expects
                const mappedPost = {
                  id: blog._id,
                  title: blog.title,
                  excerpt: blog.excerpt,
                  image: blog.imageUrl,
                  country: blog.country || "",
                  link: getBlogUrl(blog),
                };

                // Calculate staggered animation delay
                const animationDelay = `${Math.min(index, 5) * 120}ms`;

                return (
                  <div
                    key={blog._id}
                    className={`snap-start shrink-0 w-[85%] sm:w-[75%] md:w-[calc(50%-16px)] lg:w-[calc(33.3333%-26.67px)] transform transition-all duration-1000 ease-out flex
                      ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}
                    `}
                    style={{ transitionDelay: isVisible ? animationDelay : '0ms' }}
                  >
                    <BlogCard post={mappedPost} />
                  </div>
                );
              })}
            </div>

            {/* --- NAVIGATION CONTROLS --- */}
            {blogs.length > 1 && (
              <div
                className={`flex items-center gap-4 lg:gap-6 mt-2 lg:mt-4 w-full max-w-xl px-2 lg:px-4 transform transition-all duration-1000 delay-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <button
                  onClick={() => scroll("left")}
                  className="text-[#00a3c4] hover:opacity-70 transition-opacity p-2 cursor-pointer"
                  aria-label="Scroll blogs left"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 lg:w-6 lg:h-6"
                  >
                    <line x1="19" y1="12" x2="5" y2="12"></line>
                    <polyline points="12 19 5 12 12 5"></polyline>
                  </svg>
                </button>

                <div className="flex-grow h-px bg-[#dceef2] relative overflow-hidden">
                  <div
                    className="absolute left-0 top-0 bottom-0 bg-[#00a3c4] transition-all duration-150 ease-out"
                    style={{
                      width: "20%",
                      transform: `translateX(${(scrollProgress / 100) * (100 / 0.2 - 100)}%)`,
                    }}
                  ></div>
                </div>

                <button
                  onClick={() => scroll("right")}
                  className="text-[#00a3c4] hover:opacity-70 transition-opacity p-2 cursor-pointer"
                  aria-label="Scroll blogs right"
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 lg:w-6 lg:h-6"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="w-full py-10 flex justify-center text-gray-400 text-sm">
            No blogs published yet.
          </div>
        )}

      </div>

      {/* Hide default scrollbar for the carousel */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `,
        }}
      />
    </section>
  );
}