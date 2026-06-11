import React from "react";
import Link from "next/link";
import Cta from "@/components/layout/Cta";
import Image from "next/image";
export default function ITManagedPage() {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative bg-dark text-white py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-dark/80 z-10" />
          <Image
            src="/services/it-managed-services/hero.webp"
            alt="IT Managed Services"
            className="w-full h-full object-cover"
            fill
          />
        </div>
        <div className="relative z-20 max-w-360 mx-auto px-6 lg:px-8 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
            MANAGED IT SERVICES
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            <span className="text-primary">IT Managed</span> Services
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-300">
            Keep your technology running at peak performance with proactive IT managed services from Telco LTD. Our certified technicians monitor, maintain, and support your entire IT infrastructure so you can focus on running your business.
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
                Keep your technology running at peak performance with proactive IT managed services from Telco LTD. Our certified technicians monitor, maintain, and support your entire IT infrastructure so you can focus on running your business.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                From network monitoring and cybersecurity to helpdesk support and hardware management, we offer comprehensive managed services packages built around your specific needs and budget.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-dark mb-4">Our Approach</h2>
              <p className="text-gray-600 leading-relaxed">
                We perform a thorough IT audit, implement robust security measures, and provide 24/7 monitoring alongside rapid-response helpdesk support.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-dark mb-6">Why Choose Telco LTD?</h2>
              <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg text-gray-800 italic">
                Our proactive approach minimizes downtime and prevents issues before they impact your business, allowing you to focus on growth while we handle the technology.
              </div>
            </div>
          </div>

          {/* Right Column: Features & CTA */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-dark mb-6 border-b pb-4">Key Features</h3>
              <ul className="space-y-4">
                {["24/7 Network Monitoring", "Helpdesk Support", "Cybersecurity Protection", "Hardware Management", "Cloud Services", "Disaster Recovery"].map((feature) => (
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
