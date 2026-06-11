"use client";

import { useState } from "react";
import Link from "next/link";

const serviceOptions = [
  "Business Phone Systems",
  "IT Managed Services",
  "Cabling for VoIP and Data",
  "Security System",
  "Technology Consultation",
];

export default function Hero() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", service: "" });
  const handleSubmit = (e: { preventDefault: () => void }) => e.preventDefault();

  return (
    <section className="relative min-h-[620px] flex items-center overflow-hidden bg-white">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-[url('/home/hero.jpeg')]" />
      <div className="absolute inset-0 bg-dark/82" />

      <div className="relative z-10 w-full max-w-360 mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">Tempe, AZ &amp; Nationwide</p>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
              Leading Cabling Contractor and Technology Integrator
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              For all your cabling, AV, and security needs, rely on Telco LTD. We bring our years of hands-on expertise to consult on, design, and install technology solutions that streamline your organization.


            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <Link href="#contact" className="inline-block px-8 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded transition-colors text-sm uppercase tracking-wide">
                Get Started
              </Link>
              <a href="tel:5129770505" className="text-gray-300 font-semibold flex items-center gap-2 hover:text-primary transition-colors">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call us at 512.977.0505
              </a>
            </div>
          </div>

          {/* <div className="bg-white rounded-xl shadow-2xl p-8">
            <h2 className="text-xl font-bold text-dark mb-1">Get a Free Consultation</h2>
            <p className="text-gray-500 text-sm mb-6">Fill out the form and we&apos;ll be in touch shortly.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { label: "Name *", key: "name", type: "text", placeholder: "Your full name" },
                { label: "Phone *", key: "phone", type: "tel", placeholder: "(512) 000-0000" },
                { label: "Email *", key: "email", type: "email", placeholder: "you@company.com" },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">{label}</label>
                  <input type={type} required={label.includes("*")} placeholder={placeholder}
                    className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    value={formData[key as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Service</label>
                <select className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })}>
                  <option value="">Select a service...</option>
                  {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <button type="submit" className="w-full py-3 bg-primary hover:bg-primary-dark text-white font-bold text-sm rounded transition-colors uppercase tracking-wide">
                Request Free Consultation
              </button>
            </form>
          </div> */}
        </div>
      </div>
    </section>
  );
}

