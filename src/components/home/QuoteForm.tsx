"use client";

import { useState } from "react";
import { useStaggerReveal } from "@/hooks/useScrollReveal";

const serviceOptions = ["Business Phone Systems", "IT Managed Services", "Cabling for VoIP and Data", "Security System", "Technology Consultation"];

export default function QuoteForm() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", company: "", zip: "", service: "", notes: "" });
  const set = (key: string) => (e: { target: { value: string } }) => setFormData((prev) => ({ ...prev, [key]: e.target.value }));
  const handleSubmit = (e: { preventDefault: () => void }) => e.preventDefault();
  const gridRef = useStaggerReveal<HTMLDivElement>({ stagger: 0.14 });

  return (
    <section className="py-20 bg-gray-50" id="contact">
      <div className="max-w-360 mx-auto px-6 lg:px-8">
        <div ref={gridRef} className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Get In Touch</p>
            <h2 className="text-4xl font-extrabold text-dark leading-tight mb-5">Request a Free Quote Today</h2>
            <div className="w-16 h-1 bg-primary mb-6" />
            <p className="text-gray-600 text-lg leading-relaxed mb-8">Ready to get started? Fill out the form and one of our technology specialists will contact you within one business day to discuss your project.</p>
            <div className="space-y-5">
              {[
                { icon: <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />, label: "Phone", value: "480-945-1963", href: "tel:+14809451963" },
                { icon: <><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></>, label: "Email", value: "sales@telcoltd.com", href: "mailto:sales@telcoltd.com" },
              ].map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">{icon}</svg>
                  </div>
                  <div>
                    <p className="font-semibold text-dark text-sm">{label}</p>
                    <a href={href} className="text-primary hover:text-primary-dark transition-colors">{value}</a>
                  </div>
                </div>
              ))}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-light rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-dark text-sm">Address</p>
                  <p className="text-gray-600 text-sm">Tempe<br />Arizona, AZ 85281</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h3 className="text-xl font-bold text-dark mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Name *</label>
                  <input type="text" required placeholder="Full name" className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" value={formData.name} onChange={set("name")} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Phone *</label>
                  <input type="tel" required placeholder="(512) 000-0000" className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" value={formData.phone} onChange={set("phone")} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Email *</label>
                <input type="email" required placeholder="you@company.com" className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" value={formData.email} onChange={set("email")} />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Company</label>
                  <input type="text" placeholder="Company name" className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" value={formData.company} onChange={set("company")} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Zip Code</label>
                  <input type="text" placeholder="78759" className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" value={formData.zip} onChange={set("zip")} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Service Needed</label>
                <select className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" value={formData.service} onChange={set("service")}>
                  <option value="">Select a service...</option>
                  {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide">Notes</label>
                <textarea rows={4} placeholder="Tell us about your project..." className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none" value={formData.notes} onChange={set("notes")} />
              </div>
              <button type="submit" className="w-full py-3.5 bg-primary hover:bg-primary-dark text-white font-bold text-sm rounded transition-colors uppercase tracking-wide">Submit Request</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

