import Link from "next/link"; // Wait, Next.js Link is imported from "next/link", I should use "next/link"
import React from "react";
import Image from "next/image";
import LinkComponent from "next/link"; // Let's use `import Link from "next/link"` to be standard
import Cta from "@/components/layout/Cta";
export default function BusinessPhonePage() {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative bg-dark text-white py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-dark/60 z-10" />
          <Image
            src="/services/business-phone-systems/hero.webp"
            alt="Cabling for VoIP and Data"
            className="w-full h-full object-cover"
            fill
          />
        </div>
        <div className="relative z-20 max-w-360 mx-auto px-6 lg:px-8 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
            BUSINESS PHONE SERVICES
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            <span className="text-primary">Business Phone</span> Systems
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-300">
            Modern business phone systems are essential for keeping your team connected and your clients impressed. Telco LTD designs and installs cloud-based VoIP and on-premise PBX solutions tailored to your company's size and workflow.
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
                Modern business phone systems are essential for keeping your team connected and your clients impressed. Telco LTD designs and installs cloud-based VoIP and on-premise PBX solutions tailored to your company's size and workflow.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                We partner with industry-leading providers including RingCentral, Nextiva, Vonage, and Dialpad to deliver reliable, feature-rich communication systems that scale as your business grows.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-dark mb-4">Our Approach</h2>
              <p className="text-gray-600 leading-relaxed">
                We start with a comprehensive assessment of your communication needs, followed by a customized implementation plan, seamless migration, and continuous support.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-dark mb-6">Why Choose Telco LTD?</h2>
              <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg text-gray-800 italic">
                With years of experience, we tailor our business phone systems to fit exactly how your team works, ensuring high reliability and crystal-clear voice quality.
              </div>
            </div>
          </div>

          {/* Right Column: Features & CTA */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-dark mb-6 border-b pb-4">Key Features</h3>
              <ul className="space-y-4">
                {["Cloud VoIP Setup", "On-Premise PBX", "Mobile Integration", "Auto Attendant & IVR", "Call Recording", "Unlimited Extensions"].map((feature) => (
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
              <LinkComponent href="/#contact" className="inline-block w-full py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded transition-colors">
                Contact Us
              </LinkComponent>
            </div>
          </div>

        </div>
      </section>
      <Cta />
    </div>
  );
}
