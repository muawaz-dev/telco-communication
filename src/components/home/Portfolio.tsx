"use client";

import { useState } from "react";

const slides = [
  {
    category: "SOUND MASKING SYSTEMS",
    titleRed: "Sound Masking System",
    titleBlack: "Install",
    description:
      "Provide your employees with a quiet, private working environment that promotes productivity and focus with a Cambridge, Atlas, or Lencore sound masking system, custom-designed by Telco LTD to fit into your space seamlessly.",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80",
  },
  {
    category: "DATA CENTER SOLUTIONS",
    titleRed: "Data Center",
    titleBlack: "Buildout",
    description:
      "From rack installation to structured cabling and patch panel management, Telco LTD delivers complete data center buildouts engineered for maximum performance, airflow, and long-term scalability.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop&q=80",
  },
  {
    category: "BUSINESS PHONE SYSTEMS",
    titleRed: "VoIP Phone System",
    titleBlack: "Installation",
    description:
      "Upgrade your communications infrastructure with a cloud-based VoIP phone system from Telco LTD. We handle everything from equipment procurement to full installation and staff training.",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&auto=format&fit=crop&q=80",
  },
  {
    category: "ELECTRONIC SECURITY",
    titleRed: "Security Camera",
    titleBlack: "System",
    description:
      "Protect your facility 24/7 with a professionally installed IP video surveillance system. Telco LTD designs and installs camera layouts that eliminate blind spots and integrate seamlessly with your access control systems.",
    image:
      "https://images.unsplash.com/photo-1496368077930-c1e31b4e5b44?w=600&auto=format&fit=crop&q=80",
  },
  {
    category: "STRUCTURED CABLING",
    titleRed: "Network Cabling",
    titleBlack: "Project",
    description:
      "Clean, certified, and future-ready â€” Telco LTD installs structured cabling systems that support your current needs and scale effortlessly as your business grows. CAT6, CAT6A, and fiber optic solutions available.",
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&auto=format&fit=crop&q=80",
  },
];

export default function Portfolio() {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === slides.length - 1 ? 0 : i + 1));

  const slide = slides[index];

  return (
    <section className="bg-primary relative overflow-hidden py-16 lg:py-20" id="our-work">
      {/* Decorative circles */}
      <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full border-[40px] border-white/10 pointer-events-none" />
      <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-44 h-44 rounded-full border-[20px] border-white/10 pointer-events-none" />
      <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full border-[35px] border-white/10 pointer-events-none" />
      <div className="absolute right-10 bottom-0 translate-y-1/2 w-40 h-40 rounded-full border-[18px] border-white/10 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-white/70 text-xs font-bold uppercase tracking-[0.2em] mb-3">
            See the Work We Do
          </p>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white leading-snug max-w-xl">
            Providing Expert Services Across a Variety of Industries
          </h2>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="h-64 md:h-auto overflow-hidden">
              <img
                key={index}
                src={slide.image}
                alt={slide.titleRed + " " + slide.titleBlack}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-xl lg:text-2xl font-extrabold text-dark mb-4 leading-snug">
                  <span className="text-primary">{slide.titleRed}</span>{" "}
                  <span className="text-dark">{slide.titleBlack}</span>
                </h3>
                <p className="text-gray-600 text-md leading-relaxed">{slide.description}</p>
              </div>

              {/* Bottom row: tag + arrows */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
                <span className="inline-block px-4 py-1.5 border border-dark text-dark text-xs font-bold uppercase tracking-widest">
                  {slide.category}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={prev}
                    aria-label="Previous"
                    className="w-9 h-9 rounded-full bg-primary hover:bg-primary-dark text-white flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next"
                    className="w-9 h-9 rounded-full bg-primary hover:bg-primary-dark text-white flex items-center justify-center transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide indicator dots */}
        <div className="flex justify-center gap-2 mt-6">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${i === index ? "bg-white w-6" : "bg-white/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

