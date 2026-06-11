import React from "react";
import Link from "next/link";
import Cta from "@/components/layout/Cta";
import Image from "next/image";
export default function SecurityPage() {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative bg-dark text-white py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-dark/80 z-10" />
          <Image
            src="/services/security-systems/hero.webp"
            alt="Security Services"
            className="w-full h-full object-cover object-top-right"
            fill
          />
        </div>
        <div className="relative z-20 max-w-360 mx-auto px-6 lg:px-8 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
            SECURITY SERVICES
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            <span className="text-primary">Security</span> System
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-300">
            Protect your people, assets, and data with a professionally designed security system from Telco LTD. We design and install comprehensive electronic security solutions including video surveillance, access control, and intercom systems.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-360 mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">

          {/* Left Column: Details & Approach */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-dark mb-6">Service Overview</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                Protect your people, assets, and data with a professionally designed security system from Telco LTD. We design and install comprehensive electronic security solutions including video surveillance, access control, and intercom systems.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our security systems are tailored to your facility's unique layout and risk profile, ensuring every entry point and critical area is covered. We use only enterprise-grade equipment from trusted manufacturers.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-dark mb-4">Our Approach</h2>
              <p className="text-gray-600 leading-relaxed">
                After a detailed site walk-through, we engineer a holistic security plan, install the latest hardware, and train your staff on easy-to-use management software.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-dark mb-6">Why Choose Telco LTD?</h2>
              <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg text-gray-800 italic">
                We provide peace of mind by deploying cutting-edge, enterprise-grade security solutions custom-designed for the specific vulnerabilities of your facility.
              </div>
            </div>
          </div>

          {/* Right Column: Features & CTA */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-dark mb-6 border-b pb-4">Key Features</h3>
              <ul className="space-y-4">
                {["IP Video Surveillance", "Access Control", "Intercom Systems", "Alarm Integration", "Remote Monitoring", "On-Site Consultation"].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-dark text-white p-8 rounded-xl text-center">
              <h3 className="text-xl font-bold mb-4">Ready to get started?</h3>
              <p className="text-gray-300 text-sm mb-6">
                Contact our experts today for a free consultation and personalized quote.
              </p>
              <Link href="/#contact" className="inline-block w-full py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded transition-colors">
                Contact Us
              </Link>
            </div>
          </div>

        </div>
      </section>
      <Cta />
    </div>
  );
}
