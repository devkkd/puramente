import { COUNTRIES } from "@/lib/countries";

export function slugifyCountry(country = "") {
  return String(country || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function findCountryBySlug(slug = "") {
  const normalized = slugifyCountry(slug);
  if (!normalized) return null;
  return COUNTRIES.find((c) => slugifyCountry(c) === normalized) || null;
}

export function getBlogCountrySlug(blog) {
  if (!blog) return "";
  return blog.countrySlug || slugifyCountry(blog.country || "");
}

export function getBlogUrl(blog) {
  if (!blog || !blog.slug) return "/blog";
  const cSlug = getBlogCountrySlug(blog);
  return cSlug ? `/blog/${cSlug}/${blog.slug}` : `/blog/${blog.slug}`;
}

export function formatBlogHtml(html = "") {
  if (!html || typeof html !== "string") return "";

  // Wrap raw <table>...</table> blocks in a horizontally scrollable container
  // while leaving already-wrapped tables untouched.
  return html.replace(
    /(<table\b[\s\S]*?<\/table>)/gi,
    '<div class="blog-table-wrap">$1</div>'
  );
}
