import dynamic from 'next/dynamic'
import HeroSection from '@/components/HeroSection'
import ShopByCollection from '@/components/ShopByCollection'
import Certifications from '@/components/Certifications'
import NewArrivals from '@/components/NewArrivals'
import React from 'react'
import { LOCALES } from '@/middleware'

// Below-fold components — lazy loaded to reduce initial bundle size
const Curated = dynamic(() => import('@/components/Curated'))
const BestSellers = dynamic(() => import('@/components/BestSellers'))
const OurStory = dynamic(() => import('@/components/OurStory'))
const InstagramFeed = dynamic(() => import('@/components/InstagramFeed'))
const Bespoke = dynamic(() => import('@/components/Bespoke'))
const DelhiFair = dynamic(() => import('@/components/DelhiFair'))
const ExhibitionMail = dynamic(() => import('@/components/ExhibitionMail'))
const VideoPlayer = dynamic(() => import('@/components/VideoPlayer'))
const Testimonials = dynamic(() => import('@/components/Testimonials'))
const ExploreMore = dynamic(() => import('@/components/ExploreMore'))
const Blog = dynamic(() => import('@/components/Blog'))
const SalesAgentSection = dynamic(() => import('@/components/SalesAgentSection'))
const SEOContentSection = dynamic(() => import('@/components/SEOContentSection'))

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const metadata = {
  title: "Jewelry Manufacturer & Wholesaler | Puramente Jewel",
  description: "Partner with Puramente Jewel for wholesale, custom & private-label jewelry from India. Serving global brands and retailers with trusted quality.",
  keywords: [
    "Jewellery Manufacturer India",
    "Jewelry Manufacturer India",
    "Jewellery Manufacturers Jaipur",
    "B2B Jewelry Supplier",
    "Wholesale Jewelry Supplier India",
    "Wholesale Jewelry Manufacturer India",
    "Jewelry Exporter India",
    "Indian Jewellery Exporter",
    "Custom Jewelry Manufacturer",
    "Private Label Jewelry Manufacturer",
    "Jewelry Manufacturer for Brands",
    "Jewelry Supplier for Retailers",
    "925 Sterling Silver Jewellery Manufacturer",
    "Sterling Silver Jewelry Exporter",
    "Wholesale Silver Jewellery Manufacturer",
    "Handmade Silver Jewellery India",
    "Designer Silver Jewellery Manufacturer",
    "Contemporary Silver Jewellery Manufacturer",
    "Indian Silver Jewellery Manufacturer",
    "Antique Silver Jewellery",
    "Wholesale Silver Jewellery Jaipur",
    "Silver Jewellery Supplier India",
    "Brass Jewellery Manufacturer India",
    "Wholesale Brass Jewellery Manufacturer",
    "Brass Jewellery Manufacturers Jaipur",
    "Gold Plated Fashion Jewellery Manufacturer",
    "Fashion Jewellery Manufacturer India",
    "Handmade Brass Jewellery",
    "Wholesale Fashion Jewellery Supplier",
    "Gemstone Silver Jewellery Manufacturer",
    "Wholesale Gemstone Jewellery",
    "Semi Precious Stone Jewellery Manufacturer",
    "Semi Precious Stone Jewelry Supplier",
    "Stone Bead Jewellery Manufacturer",
    "Handmade Gemstone Jewellery",
    "Custom Gemstone Jewellery Manufacturer",
    "Ethical Jewellery Manufacturer India",
    "Sustainable Jewellery Manufacturer India",
    "Ethical Jewelry Manufacturer",
    "Sustainable Jewelry Manufacturer",
    "Responsible Jewellery Manufacturer",
    "Eco Friendly Jewellery Manufacturer",
    "Custom Jewellery Manufacturer for Brands",
    "Private Label Jewellery Manufacturer India",
    "OEM Jewellery Manufacturer India",
    "Jewellery Manufacturer for International Brands",
    "Wholesale Jewellery Supplier for Retailers",
    "Jewellery Supplier for Online Stores",
    "Jewellery Manufacturer for Startups",
    "Affordable Jewellery Manufacturer India",
    "Wholesale Jewellery Sourcing India",
    "Jewellery Sourcing Companies India",
    "Custom Jewellery Production India",
    "Jewellery Manufacturing Process",
    "Jewellery Production Process"
  ]
};

export default async function LocaleHomePage({ params }) {
  const { locale } = await params;

  return (
    <div>
      <HeroSection locale={locale} />
      <ShopByCollection />
      <Certifications />
      <NewArrivals />
      <Curated />
      <BestSellers />
      <OurStory />
      <InstagramFeed />
      <Bespoke />
      <DelhiFair />
      <ExhibitionMail />
      <VideoPlayer />
      <Testimonials />
      <ExploreMore />
      <Blog />
      <SalesAgentSection />
      <SEOContentSection />
    </div>
  )
}
