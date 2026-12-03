"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Briefcase, Send } from "lucide-react";
import { submitSalesAgentRequest } from "@/lib/api";
import { COUNTRIES } from "@/lib/countries";

const partnershipHighlights = [
  {
    number: "01",
    title: "Global Wholesale Portfolio",
    description:
      "Represent handcrafted sterling silver, brass, and gemstone collections crafted in Jaipur for global boutiques and brands.",
  },
  // {
  //   number: "02",
  //   title: "Rewarding Commission Structure",
  //   description:
  //     "Earn transparent, competitive commissions on wholesale, private-label, and bespoke orders you introduce.",
  // },
  {
    number: "02",
    title: "Dedicated Sales & Export Support",
    description:
      "Get direct access to catalogs, sample coordination, fast quotes, and export logistics from our Jaipur team.",
  },
];

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  country: "Select Country",
  city: "",
  experience: "Select Experience",
  currentOccupation: "",
  linkedinOrWebsite: "",
  message: "",
};

export default function SalesAgentSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setIsSuccess(false);
    setLoading(true);

    try {
      const payload = {
        ...formData,
        country: formData.country === "Select Country" ? "" : formData.country,
        experience:
          formData.experience === "Select Experience" ? "" : formData.experience,
      };

      const res = await submitSalesAgentRequest(payload);
      if (res.success) {
        setIsSuccess(true);
        setFormData(INITIAL_FORM);
      } else {
        setErrorMsg(res.error || "Failed to submit your request. Please try again.");
      }
    } catch (err) {
      setErrorMsg("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="sales-agent"
      className="w-full py-12 md:py-16 lg:py-24 bg-[#fcfcfc] font-mona border-t border-gray-100 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* --- TOP SECTION HEADER --- */}
        <div className="flex flex-col items-center text-center w-full mb-10 lg:mb-16">
          <div className="flex items-center gap-3 lg:gap-4 text-[#00a3c4] text-xs sm:text-sm lg:text-base font-normal tracking-widest uppercase mb-4">
            <span className="w-10 sm:w-16 lg:w-24 h-px bg-[#00a3c4]"></span>
            <span>Partner With Us</span>
            <span className="w-10 sm:w-16 lg:w-24 h-px bg-[#00a3c4]"></span>
          </div>

          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            <span className="italic text-[#00a3c4] font-medium pr-1.5">
              Work With Us
            </span>
            As a Sales Agent
          </h2>

          <p className="text-sm font-normal text-gray-600 lg:text-gray-700 max-w-2xl leading-relaxed">
            Have strong connections with jewelry retailers, boutiques, or lifestyle brands in your region? Join Puramente International as a Sales Agent and grow together.
          </p>
        </div>

        {/* --- SPLIT LAYOUT --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* LEFT COLUMN: Program Highlights */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              {partnershipHighlights.map((item) => (
                <div
                  key={item.number}
                  className="bg-white border border-[#00a3c4]/30 px-5 py-5 lg:px-6 lg:py-6 flex items-start gap-4 lg:gap-5 hover:bg-[#E6FDF9]/40 transition-colors rounded-sm shadow-sm"
                >
                  <span className="text-xl md:text-2xl font-bold text-[#00a3c4] shrink-0 leading-none mt-0.5">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-playfair text-lg font-bold text-gray-900 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[13px] sm:text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#E6FDF9] border border-[#00a3c4]/25 p-5 lg:p-6 rounded-sm flex items-start gap-3.5">
              <div className="w-10 h-10 bg-white text-[#0082A4] rounded-full flex items-center justify-center shrink-0 shadow-sm">
                <Briefcase size={18} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0082A4] mb-1">
                  Quick Application Review
                </p>
                <p className="text-[13px] text-gray-700 leading-relaxed">
                  Once you submit your request, a confirmation email is sent directly to your inbox and our team responds within 24–48 business hours.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Sales Agent Application Form */}
          <div className="lg:col-span-7 bg-white border border-gray-200 p-6 sm:p-8 lg:p-10 rounded-sm shadow-sm">
            <div className="mb-6">
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                Sales Agent{" "}
                <span className="italic text-[#00a3c4] font-medium">
                  Application Form
                </span>
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                Share your contact details and market background to apply.
              </p>
            </div>

            {isSuccess && (
              <div className="mb-6 bg-[#E6FDF9] border border-[#00a3c4]/40 rounded-sm p-4 flex items-start gap-3">
                <CheckCircle2
                  className="text-[#0082A4] shrink-0 mt-0.5"
                  size={20}
                />
                <div className="text-sm text-gray-800">
                  <p className="font-bold text-[#0082A4]">
                    Application Sent Successfully!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 mt-0.5">
                    Your request has been submitted to our admin team and a confirmation copy has been sent to your email.
                  </p>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-sm p-4 flex items-start gap-3">
                <AlertCircle
                  className="text-red-600 shrink-0 mt-0.5"
                  size={20}
                />
                <p className="text-sm text-red-700 font-medium">{errorMsg}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 lg:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
                <div>
                  <label className="block text-[13px] lg:text-sm font-normal text-gray-700 mb-1.5">
                    Full Name*
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full border border-gray-300 p-3 text-[13px] lg:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00a3c4] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-[13px] lg:text-sm font-normal text-gray-700 mb-1.5">
                    Email Address*
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email address"
                    className="w-full border border-gray-300 p-3 text-[13px] lg:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00a3c4] rounded-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
                <div>
                  <label className="block text-[13px] lg:text-sm font-normal text-gray-700 mb-1.5">
                    Phone / WhatsApp Number*
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="e.g. +91 98765 43210"
                    className="w-full border border-gray-300 p-3 text-[13px] lg:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00a3c4] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-[13px] lg:text-sm font-normal text-gray-700 mb-1.5">
                    Country
                  </label>
                  <div className="relative">
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full border border-gray-300 p-3 text-[13px] lg:text-sm text-gray-900 focus:outline-none focus:border-[#00a3c4] bg-white appearance-none cursor-pointer rounded-sm"
                    >
                      <option disabled>Select Country</option>
                      {COUNTRIES.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M19 9l-7 7-7-7"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
                <div>
                  <label className="block text-[13px] lg:text-sm font-normal text-gray-700 mb-1.5">
                    City / Target Region
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. London, Dubai, Mumbai"
                    className="w-full border border-gray-300 p-3 text-[13px] lg:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00a3c4] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-[13px] lg:text-sm font-normal text-gray-700 mb-1.5">
                    Sales Experience
                  </label>
                  <div className="relative">
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className="w-full border border-gray-300 p-3 text-[13px] lg:text-sm text-gray-900 focus:outline-none focus:border-[#00a3c4] bg-white appearance-none cursor-pointer rounded-sm"
                    >
                      <option disabled>Select Experience</option>
                      <option value="0 - 1 Years">0 - 1 Years</option>
                      <option value="1 - 3 Years">1 - 3 Years</option>
                      <option value="3 - 5 Years">3 - 5 Years</option>
                      <option value="5+ Years">5+ Years</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.5"
                          d="M19 9l-7 7-7-7"
                        ></path>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
                <div>
                  <label className="block text-[13px] lg:text-sm font-normal text-gray-700 mb-1.5">
                    Current Occupation / Background
                  </label>
                  <input
                    type="text"
                    name="currentOccupation"
                    value={formData.currentOccupation}
                    onChange={handleChange}
                    placeholder="e.g. Independent Sales Rep, Jewelry Buyer"
                    className="w-full border border-gray-300 p-3 text-[13px] lg:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00a3c4] rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-[13px] lg:text-sm font-normal text-gray-700 mb-1.5">
                    LinkedIn / Portfolio / Website
                  </label>
                  <input
                    type="text"
                    name="linkedinOrWebsite"
                    value={formData.linkedinOrWebsite}
                    onChange={handleChange}
                    placeholder="Optional profile or company URL"
                    className="w-full border border-gray-300 p-3 text-[13px] lg:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00a3c4] rounded-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] lg:text-sm font-normal text-gray-700 mb-1.5">
                  Tell Us About Your Network & Interest*
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  placeholder="Share your target market, retail/wholesale contacts, and how you plan to represent Puramente Jewel..."
                  className="w-full border border-gray-300 p-3 text-[13px] lg:text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-[#00a3c4] resize-none rounded-sm"
                ></textarea>
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#00a3c4] hover:bg-[#00839d] disabled:opacity-60 disabled:cursor-not-allowed text-white px-8 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-widest transition-colors duration-300 rounded-sm shadow-sm cursor-pointer"
                >
                  {loading ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Apply as Sales Agent
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
