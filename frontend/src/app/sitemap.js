import { getProductSlug } from '@/lib/productUtils';

const BASE_URL = 'https://www.puramentejewel.com';

// BACKEND_URL is a private (non-NEXT_PUBLIC_) env — safe for server-side use only
// On production server set: BACKEND_URL=https://puramentejewel.com
// Falls back to NEXT_PUBLIC_API_BASE_URL for local dev
const API_URL =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  'http://localhost:5001';

// ── Static pages ──────────────────────────────────────────────────────────────
const STATIC_PAGES = [
  { path: '/',                              changeFrequency: 'weekly',  priority: 1.0 },
  { path: '/new-in',                        changeFrequency: 'weekly',  priority: 0.9 },
  { path: '/custom',                        changeFrequency: 'monthly', priority: 0.9 },
  { path: '/store/ring',                    changeFrequency: 'weekly',  priority: 0.9 },
  { path: '/store/earrings',               changeFrequency: 'weekly',  priority: 0.9 },
  { path: '/store/necklace',               changeFrequency: 'weekly',  priority: 0.9 },
  { path: '/store/bracelet',               changeFrequency: 'weekly',  priority: 0.9 },
  { path: '/ourStory',                      changeFrequency: 'monthly', priority: 0.8 },
  { path: '/craftsmanship',                changeFrequency: 'monthly', priority: 0.8 },
  { path: '/sustainability',               changeFrequency: 'monthly', priority: 0.8 },
  { path: '/visit-studio',                 changeFrequency: 'monthly', priority: 0.7 },
  { path: '/fair-trade',                   changeFrequency: 'monthly', priority: 0.8 },
  { path: '/become-an-agent',              changeFrequency: 'monthly', priority: 0.8 },
  { path: '/exhibitions',                  changeFrequency: 'monthly', priority: 0.7 },
  { path: '/exhibitions/ihgf-autumn-2026', changeFrequency: 'yearly',  priority: 0.6 },
  { path: '/exhibitions/ihgf-spring-2026', changeFrequency: 'yearly',  priority: 0.6 },
  { path: '/blog',                         changeFrequency: 'weekly',  priority: 0.8 },
  { path: '/contact',                      changeFrequency: 'monthly', priority: 0.7 },
  { path: '/faqs',                         changeFrequency: 'monthly', priority: 0.6 },
  { path: '/privacy-policy',              changeFrequency: 'yearly',  priority: 0.3 },
];

// ── Helpers ───────────────────────────────────────────────────────────────────
function toDate(val) {
  try { return new Date(val); } catch { return new Date(); }
}

// ── Main sitemap function ─────────────────────────────────────────────────────
export default async function sitemap() {
  const today = new Date();

  // 1. Static pages
  const staticEntries = STATIC_PAGES.map(({ path, changeFrequency, priority }) => ({
    url:             `${BASE_URL}${path}`,
    lastModified:    today,
    changeFrequency,
    priority,
  }));

  // 2. Dynamic products
  let productEntries = [];
  try {
    const res = await fetch(`${API_URL}/api/products`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const json = await res.json();
      const products = json.data || [];
      productEntries = products.map((p) => ({
        url:             `${BASE_URL}/product/${getProductSlug(p)}`,
        lastModified:    toDate(p.updatedAt || p.createdAt),
        changeFrequency: 'monthly',
        priority:        p.bestSeller ? 0.8 : 0.7,
      }));
    }
  } catch (err) {
    console.warn('[sitemap] products fetch failed:', err.message);
  }

  // 3. Dynamic blogs
  let blogEntries = [];
  try {
    const res = await fetch(`${API_URL}/api/blogs`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const json = await res.json();
      const blogs = json.data || [];
      blogEntries = blogs.map((b) => {
        const slug = b.countrySlug
          ? `${b.countrySlug}/${b.slug}`
          : b.slug || b._id;
        return {
          url:             `${BASE_URL}/blog/${slug}`,
          lastModified:    toDate(b.updatedAt || b.createdAt),
          changeFrequency: 'monthly',
          priority:        0.75,
        };
      });
    }
  } catch (err) {
    console.warn('[sitemap] blogs fetch failed:', err.message);
  }

  // 4. Dynamic category store pages
  let categoryEntries = [];
  try {
    const res = await fetch(`${API_URL}/api/categories`, {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const json = await res.json();
      const categories = json.data || [];
      categoryEntries = categories.map((c) => ({
        url:             `${BASE_URL}/store/${c.name.toLowerCase().replace(/\s+/g, '-')}`,
        lastModified:    toDate(c.updatedAt),
        changeFrequency: 'weekly',
        priority:        0.85,
      }));
    }
  } catch (err) {
    console.warn('[sitemap] categories fetch failed:', err.message);
  }

  return [
    ...staticEntries,
    ...categoryEntries,
    ...productEntries,
    ...blogEntries,
  ];
}
