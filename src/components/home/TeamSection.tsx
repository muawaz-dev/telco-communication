"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function TeamSection() {
  const contentRef = useScrollReveal<HTMLDivElement>();

  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&auto=format&fit=crop&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-dark/85" />
      <div className="relative z-10 py-20 max-w-360 mx-auto px-6 lg:px-8">
        <div ref={contentRef} className="max-w-2xl">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4">
            Our Team
          </p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
            We Exist to Serve You
          </h2>
          <div className="w-16 h-1 bg-primary mb-6" />
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            Our team of certified technicians and project managers are dedicated
            to delivering the highest quality work on every single project. We
            take pride in our craft and our client relationships.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="tel:4809451963"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded transition-colors text-sm uppercase tracking-wide"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call 480.945.1963
            </a>
            <a
              href="#contact"
              className="inline-block px-8 py-3.5 border-2 border-white text-white hover:bg-white hover:text-dark font-semibold rounded transition-colors text-sm uppercase tracking-wide"
            >
              Meet the Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
