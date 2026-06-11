"use client";

import React, { useState } from "react";

const serviceOptions = [
  "Business Phone Systems",
  "IT Managed Services",
  "Cabling for VoIP and Data",
  "Security System",
  "Technology Consultation"
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    zip: "",
    service: "",
    notes: ""
  });

  const set = (key: string) => (e: { target: { value: string } }) =>
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    alert("Thank you for your message! Our team will contact you shortly.");
    setFormData({
      name: "",
      phone: "",
      email: "",
      company: "",
      zip: "",
      service: "",
      notes: ""
    });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-dark text-white py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-dark/85 z-10" />
          <img
            src="https://images.unsplash.com/photo-1557426308-0c970094b31f?w=1600&auto=format&fit=crop&q=80"
            alt="Office phone operator and wiring"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
            GET IN TOUCH
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Contact <span className="text-primary">Telco LTD</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-300">
            Have an upcoming cabling, VoIP, or IT managed service project? Reach out today to receive a free audit and estimate.
          </p>
        </div>
      </section>

      {/* Main Content with Contact Info and Form */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Side: Contact Information */}
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
              Direct Contact Channels
            </p>
            <h2 className="text-3xl font-bold text-dark leading-tight mb-5">
              Let's Start Your Next Project
            </h2>
            <div className="w-16 h-1 bg-primary mb-6" />
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Fill out our contact form and one of our dedicated technology specialists will get back to you within one business day.
            </p>
            <div className="space-y-6">
              {[
                {
                  icon: (
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  ),
                  label: "Phone Support",
                  value: "512-977-0505",
                  href: "tel:5129770505"
                },
                {
                  icon: (
                    <>
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </>
                  ),
                  label: "Email Address",
                  value: "info@telco-data.com",
                  href: "mailto:info@telco-data.com"
                }
              ].map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 text-primary">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      {icon}
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-dark text-sm">{label}</p>
                    <a
                      href={href}
                      className="text-primary hover:text-primary-dark transition-colors font-medium text-lg"
                    >
                      {value}
                    </a>
                  </div>
                </div>
              ))}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 text-primary">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-dark text-sm">Physical Office</p>
                  <p className="text-gray-600 font-medium">
                    11602 Jollyville Rd<br />
                    Austin, TX 78759
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Message Form */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h3 className="text-xl font-bold text-dark mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    value={formData.name}
                    onChange={set("name")}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(512) 000-0000"
                    className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    value={formData.phone}
                    onChange={set("phone")}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  value={formData.email}
                  onChange={set("email")}
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
                    Company
                  </label>
                  <input
                    type="text"
                    placeholder="Company name"
                    className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    value={formData.company}
                    onChange={set("company")}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    placeholder="78759"
                    className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    value={formData.zip}
                    onChange={set("zip")}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
                  Service Needed
                </label>
                <select
                  className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  value={formData.service}
                  onChange={set("service")}
                >
                  <option value="">Select a service...</option>
                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">
                  Notes
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                  value={formData.notes}
                  onChange={set("notes")}
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-primary hover:bg-primary-dark text-white font-bold text-sm rounded transition-colors uppercase tracking-wide"
              >
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
