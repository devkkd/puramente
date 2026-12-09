// src/app/sitemap.xml/route.js - Dynamic sitemap generation
import { getProductSlug } from '@/lib/productUtils';

const BASE_URL = 'https://www.puramentejewel.com';
const API_URL  = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5001';

// ── Fetch all dynamic entities ────────────────────────────────────────────────
async function getEntities() {
  try {
    const [productsRes, categoriesRes, blogsRes] = await Promise.all([
      fetch(`${API_URL}/api/products`,    { next: { revalidate: 3600 } }),
      fetch(`${API_URL}/api/categories`,  { next: { revalidate: 3600 } }),
      fetch(`${API_URL}/api/blogs`,       { next: { revalidate: 3600 } }),
    ]);

    const products   = productsRes.ok   ? (await productsRes.json()).data   || [] : [];
    const categories = categoriesRes.ok ? (await categoriesRes.json()).data || [] : [];
    const blogs      = blogsRes.ok      ? (await blogsRes.json()).data      || [] : [];

    return { products, categories, blogs };
  } catch (error) {
    console.error('Sitemap fetch error:', error);
    return { products: [], categories: [], blogs: [] };
  }
}

// ── Static pages ──────────────────────────────────────────────────────────────
const STATIC_PAGES = [
  // Core
  { path: '/',                  priority: 1.0, changefreq: 'weekly'  },
  { path: '/new-in',            priority: 0.9, changefreq: 'weekly'  },
  { path: '/custom',            priority: 0.9, changefreq: 'monthly' },

  // Collections (static — dynamic categories also added below)
  { path: '/store/ring',        priority: 0.9, changefreq: 'weekly'  },
  { path: '/store/earrings',    priority: 0.9, changefreq: 'weekly'  },
  { path: '/store/necklace',    priority: 0.9, changefreq: 'weekly'  },
  { path: '/store/bracelet',    priority: 0.9, changefreq: 'weekly'  },

  // Company
  { path: '/ourStory',          priority: 0.8, changefreq: 'monthly' },
  { path: '/craftsmanship',     priority: 0.8, changefreq: 'monthly' },
  { path: '/sustainability',    priority: 0.8, changefreq: 'monthly' },
  { path: '/visit-studio',      priority: 0.7, changefreq: 'monthly' },
  { path: '/fair-trade',        priority: 0.8, changefreq: 'monthly' },

  // Partner
  { path: '/become-an-agent',   priority: 0.8, changefreq: 'monthly' },

  // Exhibitions
  { path: '/exhibitions',                           priority: 0.7, changefreq: 'monthly' },
  { path: '/exhibitions/ihgf-autumn-2026',          priority: 0.6, changefreq: 'yearly'  },
  { path: '/exhibitions/ihgf-spring-2026',          priority: 0.6, changefreq: 'yearly'  },

  // Blog index
  { path: '/blog',              priority: 0.8, changefreq: 'weekly'  },

  // Support
  { path: '/contact',           priority: 0.7, changefreq: 'monthly' },
  { path: '/faqs',              priority: 0.6, changefreq: 'monthly' },
  { path: '/privacy-policy',    priority: 0.3, changefreq: 'yearly'  },
];

// ── XML helper ────────────────────────────────────────────────────────────────
function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function urlEntry({ loc, lastmod, changefreq, priority }) {
  return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

// ── Route handler ─────────────────────────────────────────────────────────────
export async function GET() {
  try {
    const today = new Date().toISOString().split('T')[0];
    const { products, categories, blogs } = await getEntities();

    const entries = [];

    // 1. Static pages
    for (const page of STATIC_PAGES) {
      entries.push(urlEntry({
        loc:        `${BASE_URL}${page.path}`,
        lastmod:    today,
        changefreq: page.changefreq,
        priority:   page.priority,
      }));
    }

    // 2. Dynamic category store pages
    for (const cat of categories) {
      const slug = cat.name.toLowerCase().replace(/\s+/g, '-');
      entries.push(urlEntry({
        loc:        `${BASE_URL}/store/${slug}`,
        lastmod:    (cat.updatedAt || new Date()).toISOString().split('T')[0],
        changefreq: 'weekly',
        priority:   0.85,
      }));
    }

    // 3. Dynamic product pages
    for (const product of products) {
      entries.push(urlEntry({
        loc:        `${BASE_URL}/product/${getProductSlug(product)}`,
        lastmod:    (product.updatedAt ? new Date(product.updatedAt) : new Date()).toISOString().split('T')[0],
        changefreq: 'monthly',
        priority:   product.bestSeller ? 0.8 : 0.7,
      }));
    }

    // 4. Dynamic blog post pages
    for (const blog of blogs) {
      const slug = blog.slug || blog._id;
      entries.push(urlEntry({
        loc:        `${BASE_URL}/blog/${slug}`,
        lastmod:    (blog.updatedAt ? new Date(blog.updatedAt) : new Date()).toISOString().split('T')[0],
        changefreq: 'monthly',
        priority:   0.75,
      }));
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>`;

    return new Response(xml, {
      headers: {
        'Content-Type':  'application/xml; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });

  } catch (error) {
    console.error('Sitemap generation error:', error);
    return new Response('Error generating sitemap', { status: 500 });
  }
}
