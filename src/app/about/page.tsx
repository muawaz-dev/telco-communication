import React from "react";
import Cta from "@/components/layout/Cta";

export default function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative bg-dark text-white py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-dark/80 z-10" />
          <img
            src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1600&auto=format&fit=crop&q=80"
            alt="Telco LTD office and technicians"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
            ABOUT TELCO LTD
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Our Mission & <span className="text-primary">Values</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-300">
            Providing superior telecommunications and network cabling services across Texas with an unwavering commitment to quality and customer service.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Who We Are</p>
            <h2 className="text-3xl font-bold text-dark leading-tight mb-5">
              Over 20 Years of Reliable Telecommunication Experience
            </h2>
            <div className="w-16 h-1 bg-primary mb-6" />
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              At Telco LTD, we bring unmatched expertise, responsiveness, and quality standards to every technology installation project. Whether you're a small business or a large enterprise, we deliver solutions that simply work.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our certified technicians specialize in structured cabling, audio-visual systems, electronic security, VoIP, and IT managed services. We take pride in clean, efficient installations that last — and our hundreds of five-star reviews speak for themselves.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {["Licensed & Insured", "Certified Technicians", "Free On-Site Audits", "24/7 Premium Support"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-light text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">✓</span>
                  <span className="text-sm text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-xl shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1557426308-0c970094b31f?w=800&auto=format&fit=crop&q=80"
                alt="Our tech team at work"
                className="w-full h-96 object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-white rounded-xl p-6 shadow-xl text-center">
              <div className="text-4xl font-black">500+</div>
              <div className="text-xs font-semibold uppercase tracking-wide mt-1">Projects Completed</div>
            </div>
          </div>
        </div>

        {/* Our Values Section */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">Our Core Values</p>
            <h2 className="text-3xl font-bold text-dark">What Guides Our Work</h2>
            <div className="w-16 h-1 bg-primary mx-auto mt-4" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality Craftsmanship",
                desc: "We never cut corners. Our installations are cleanly laid out, fully tested, labeled, and certified to meet the highest industry standards.",
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                )
              },
              {
                title: "Client Responsiveness",
                desc: "We respond quickly to quote requests, system support needs, and configuration queries. Your business's connectivity is our top priority.",
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
              {
                title: "Honest Consultation",
                desc: "We recommend only the systems and upgrades your company actually needs. No unnecessary additions, just scalable hardware configurations.",
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              }
            ].map((value) => (
              <div key={value.title} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-primary-light text-primary rounded-lg flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </div>
  );
}
