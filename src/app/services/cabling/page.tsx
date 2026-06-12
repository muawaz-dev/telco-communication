import React from "react";
import Link from "next/link";
import Cta from "@/components/layout/Cta";
import PageHero from "@/components/layout/PageHero";
export default function CablingPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <PageHero
        eyebrow="CABLING SERVICES"
        heading={<><span className="text-primary">Cabling for VoIP</span> and Data</>}
        description="A properly installed cabling infrastructure is the backbone of every high-performing network. Telco LTD installs CAT6, CAT6A, and fiber optic cabling systems engineered for both VoIP and high-speed data transmission."
        imageSrc="/services/cabling-systems/hero.webp"
        imageAlt="Cabling for VoIP and Data"
        overlayClass="bg-dark/80"
      />

      {/* Main Content */}
      <section className="max-w-360 mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">

          {/* Left Column: Details & Approach */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-dark mb-6">Service Overview</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-4">
                A properly installed cabling infrastructure is the backbone of every high-performing network. Telco LTD installs CAT6, CAT6A, and fiber optic cabling systems engineered for both VoIP and high-speed data transmission.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Our cabling installations are clean, clearly labeled, and built to last — meeting industry standards and manufacturer warranties. We handle everything from single offices to large campus-wide deployments.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-dark mb-4">Our Approach</h2>
              <p className="text-gray-600 leading-relaxed">
                We design the cable pathways, pull and terminate all connections with precision, and rigorously test every line to guarantee maximum throughput.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-dark mb-6">Why Choose Telco LTD?</h2>
              <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg text-gray-800 italic">
                Our certified technicians ensure every cable is perfectly run, labeled, and tested, providing a reliable and organized foundation for your network.
              </div>
            </div>
          </div>

          {/* Right Column: Features & CTA */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-dark mb-6 border-b pb-4">Key Features</h3>
              <ul className="space-y-4">
                {["Cat5e–Cat8 Cable Deployment", "MDF/IDF Infrastructure Buildout", "Certified Cable Testing", "Wifi Cameras", "Rack & Cabinet Installation", "Data Center Cabling","Patch Matrix Management","VoIP/PoE Infrastructure Drops","Backbone Pathway Design","Fiber Optic Splicing"].map((feature) => (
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
      <Cta/>
    </div>
  );
}
