"use client";

import Link from "next/link";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const headingRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useStaggerReveal<HTMLDivElement>({ stagger: 0.14 });

  return (
    <section className="py-20 bg-white">
      <div className="max-w-360 mx-auto px-6 lg:px-8">
        <div ref={gridRef} className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative overflow-hidden rounded-xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&auto=format&fit=crop&q=80"
                alt="Technician installing network cables"
                className="w-full h-80 lg:h-96 object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark/70 to-transparent p-6">
                <p className="text-white font-semibold text-lg">
                  20+ Years of Experience
                </p>
                <p className="text-primary text-sm">
                  Trusted by hundreds of clients across Texas
                </p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-primary text-white rounded-xl p-5 shadow-xl text-center">
              <div className="text-3xl font-black">500+</div>
              <div className="text-xs font-semibold uppercase tracking-wide mt-1">
                Projects Completed
              </div>
            </div>
          </div>

          <div>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
              About Telco LTD
            </p>
            <h2 className="text-4xl font-extrabold text-dark leading-tight mb-5">
              Superior Customer Service &amp; Workmanship
            </h2>
            <div className="w-16 h-1 bg-primary mb-6" />
            <p className="text-gray-600 leading-relaxed mb-4">
              At Telco LTD, we bring unmatched expertise, responsiveness, and
              quality standards to every technology installation project. Whether
              you&apos;re a small business or a large enterprise, we deliver
              solutions that simply work.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our certified technicians specialize in structured cabling,
              audio-visual systems, electronic security, VoIP, and more. We take
              pride in clean, efficient installations that last — and our
              hundreds of five-star reviews speak for themselves.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                "Licensed & Insured",
                "Free On-Site Consultations",
                "High-Quality Materials",
                "Streamlined Communication",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-primary-light text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">
                    ✓
                  </span>
                  <span className="text-sm text-gray-700 font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
            <Link
              href="#"
              className="inline-block px-6 py-3 border-2 border-primary text-primary font-semibold rounded hover:bg-primary hover:text-white transition-colors text-sm uppercase tracking-wide"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
