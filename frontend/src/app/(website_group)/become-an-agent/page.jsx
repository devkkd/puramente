"use client";

import React, { useState } from "react";
import Link from "next/link";

const COUNTRIES = [
  "Afghanistan","Albania","Algeria","Andorra","Angola","Argentina","Armenia","Australia","Austria","Azerbaijan",
  "Bahrain","Bangladesh","Belarus","Belgium","Belize","Benin","Bhutan","Bolivia","Bosnia and Herzegovina","Botswana",
  "Brazil","Brunei","Bulgaria","Burkina Faso","Burundi","Cambodia","Cameroon","Canada","Chad","Chile","China",
  "Colombia","Congo","Costa Rica","Croatia","Cuba","Cyprus","Czech Republic","Denmark","Djibouti","Dominican Republic",
  "Ecuador","Egypt","El Salvador","Estonia","Ethiopia","Finland","France","Gabon","Georgia","Germany","Ghana","Greece",
  "Guatemala","Guinea","Honduras","Hungary","Iceland","India","Indonesia","Iran","Iraq","Ireland","Israel","Italy",
  "Jamaica","Japan","Jordan","Kazakhstan","Kenya","Kuwait","Kyrgyzstan","Latvia","Lebanon","Libya","Lithuania",
  "Luxembourg","Malaysia","Maldives","Malta","Mauritius","Mexico","Moldova","Monaco","Mongolia","Montenegro","Morocco",
  "Mozambique","Myanmar","Namibia","Nepal","Netherlands","New Zealand","Nigeria","North Macedonia","Norway","Oman",
  "Pakistan","Palestine","Panama","Paraguay","Peru","Philippines","Poland","Portugal","Qatar","Romania","Russia",
  "Rwanda","Saudi Arabia","Senegal","Serbia","Singapore","Slovakia","Slovenia","Somalia","South Africa","South Korea",
  "Spain","Sri Lanka","Sudan","Sweden","Switzerland","Syria","Taiwan","Tajikistan","Tanzania","Thailand","Tunisia",
  "Turkey","Turkmenistan","Uganda","Ukraine","United Arab Emirates","United Kingdom","United States","Uruguay",
  "Uzbekistan","Venezuela","Vietnam","Yemen","Zambia","Zimbabwe"
];

const SALES_RANGES = [
  "Less than $5,000/month",
  "$5,000 – $20,000/month",
  "$20,000 – $50,000/month",
  "$50,000 – $100,000/month",
  "More than $100,000/month",
];

export default function BecomeAnAgentPage() {
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", country: "",
    city: "", businessName: "", businessType: "",
    salesRange: "", experience: "", message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5001"}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          phone: form.phone,
          subject: "Sales Agent Application",
          message: `
Country: ${form.country}
City: ${form.city}
Business Name: ${form.businessName}
Business Type: ${form.businessType}
Monthly Sales Range: ${form.salesRange}
Experience: ${form.experience}
Message: ${form.message}
          `.trim(),
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch {
      setError("Could not submit form. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full bg-[#f9fafb] font-mona pb-24">

      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 text-center">
          <div className="flex items-center justify-center gap-4 text-[#00a3c4] text-xs font-normal tracking-widest uppercase mb-5">
            <span className="w-16 h-px bg-[#00a3c4]/40"></span>
            <span>Partner With Us</span>
            <span className="w-16 h-px bg-[#00a3c4]/40"></span>
          </div>
          <h1 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            <span className="italic text-[#00a3c4] font-medium">Work With Us</span> As a Sales Agent
          </h1>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Have strong connections with jewelry retailers, boutiques, or lifestyle brands in your region? Join{" "}
            <span className="font-semibold text-[#00a3c4]">Puramente International</span> as a Sales Agent and grow together.
          </p>
        </div>
      </section>

      {/* ── BENEFITS + FORM ──────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* LEFT: Benefits */}
          <div className="space-y-6">
            {[
              {
                num: "01",
                title: "Global Wholesale Portfolio",
                desc: "Represent handcrafted sterling silver, brass, and gemstone collections crafted in Jaipur for global boutiques and brands.",
              },
              {
                num: "02",
                title: "Dedicated Sales & Export Support",
                desc: "Get direct access to catalogs, sample coordination, fast quotes, and export logistics from our Jaipur team.",
              },
              {
                num: "03",
                title: "Competitive Commission Structure",
                desc: "Earn attractive commissions on every confirmed order with transparent payment terms and no hidden fees.",
              },
              {
                num: "04",
                title: "Marketing & Branding Tools",
                desc: "Receive high-resolution product imagery, lookbooks, and social media content to promote collections in your market.",
              },
            ].map(({ num, title, desc }) => (
              <div key={num} className="flex gap-5 p-5 bg-white rounded-xl border border-gray-100 shadow-sm">
                <span className="text-2xl font-bold text-[#00a3c4]/30 font-playfair shrink-0 w-9">{num}</span>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Form */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-[#E6FDF9] rounded-full flex items-center justify-center mx-auto mb-5">
                  <svg className="w-8 h-8 text-[#00a3c4]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-3">Application Submitted!</h3>
                <p className="text-sm text-gray-600 mb-8">
                  Thank you for your interest. Our team will review your application and get back to you within 2–3 business days.
                </p>
                <Link href="/" className="inline-block bg-[#0082A4] text-white px-8 py-3 rounded-xl text-sm font-bold hover:bg-[#006a85] transition-colors">
                  Back to Home
                </Link>
              </div>
            ) : (
              <>
                <div className="mb-7">
                  <h2 className="font-playfair text-2xl font-bold text-gray-900">
                    Sales Agent <span className="italic text-[#00a3c4] font-medium">Application Form</span>
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">Share your contact details and market background to apply.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Row 1 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Full Name <span className="text-red-500">*</span></label>
                      <input name="fullName" value={form.fullName} onChange={handleChange} required
                        placeholder="Enter your full name"
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] bg-gray-50 transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Email Address <span className="text-red-500">*</span></label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} required
                        placeholder="Enter your email address"
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] bg-gray-50 transition-all" />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Phone / WhatsApp Number <span className="text-red-500">*</span></label>
                      <input name="phone" value={form.phone} onChange={handleChange} required
                        placeholder="e.g. +91 98765 43210"
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] bg-gray-50 transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Country <span className="text-red-500">*</span></label>
                      <select name="country" value={form.country} onChange={handleChange} required
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] bg-gray-50 transition-all text-gray-700">
                        <option value="">Select Country</option>
                        {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">City / State</label>
                      <input name="city" value={form.city} onChange={handleChange}
                        placeholder="e.g. London, UK"
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] bg-gray-50 transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Sales Range (Monthly)</label>
                      <select name="salesRange" value={form.salesRange} onChange={handleChange}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] bg-gray-50 transition-all text-gray-700">
                        <option value="">Select Range</option>
                        {SALES_RANGES.map((r) => <option key={r} value={r}>{r}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Row 4 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Business / Company Name</label>
                      <input name="businessName" value={form.businessName} onChange={handleChange}
                        placeholder="Your company name"
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] bg-gray-50 transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5">Business Type</label>
                      <select name="businessType" value={form.businessType} onChange={handleChange}
                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] bg-gray-50 transition-all text-gray-700">
                        <option value="">Select Type</option>
                        <option>Retailer</option>
                        <option>Wholesaler</option>
                        <option>Distributor</option>
                        <option>Boutique Owner</option>
                        <option>Independent Agent</option>
                        <option>E-commerce Seller</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  {/* Experience */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Years of Experience in Jewelry / Fashion</label>
                    <input name="experience" value={form.experience} onChange={handleChange}
                      placeholder="e.g. 5 years in jewelry wholesale"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] bg-gray-50 transition-all" />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1.5">Tell us about your market & network</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                      placeholder="Describe your existing buyer network, market reach, and why you'd like to represent Puramente..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0082A4]/20 focus:border-[#0082A4] bg-gray-50 transition-all resize-none" />
                  </div>

                  {error && <p className="text-sm text-red-500">{error}</p>}

                  <button type="submit" disabled={loading}
                    className="w-full bg-[#0082A4] text-white py-3.5 rounded-xl font-bold text-sm tracking-wide hover:bg-[#006a85] disabled:opacity-60 transition-colors shadow-sm flex items-center justify-center gap-2">
                    {loading ? (
                      <><span className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></span> Submitting...</>
                    ) : "Submit Application →"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
