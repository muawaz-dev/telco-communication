"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

export default function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Trigger immediately if browser served the image from cache
    if (imgRef.current?.complete) setImageLoaded(true);
  }, []);

  useEffect(() => {
    if (!imageLoaded || !contentRef.current) return;
    gsap.fromTo(
      Array.from(contentRef.current.children),
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.85, ease: "power2.out", stagger: 0.15 }
    );
  }, [imageLoaded]);

  return (
    <section className="relative min-h-[620px] flex items-center overflow-hidden bg-white">
      {/* Hidden img for CSS background-image load detection */}
      <img
        ref={imgRef}
        src="/home/hero.jpeg"
        alt=""
        aria-hidden="true"
        className="hidden"
        onLoad={() => setImageLoaded(true)}
      />

      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-[url('/home/hero.jpeg')]" />
      <div className="absolute inset-0 bg-dark/82" />

      <div className="relative z-10 w-full max-w-360 mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div ref={contentRef}>
            <p
              style={{ opacity: 0 }}
              className="text-primary text-sm font-semibold uppercase tracking-widest mb-4"
            >
              Tempe, AZ &amp; Nationwide
            </p>
            <h1
              style={{ opacity: 0 }}
              className="text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6"
            >
              Leading Cabling Contractor and Technology Integrator
            </h1>
            <p
              style={{ opacity: 0 }}
              className="text-gray-300 text-lg leading-relaxed mb-8"
            >
              For all your cabling, AV, and security needs, rely on Telco LTD.
              We bring our years of hands-on expertise to consult on, design,
              and install technology solutions that streamline your organization.
            </p>
            <div style={{ opacity: 0 }} className="flex flex-wrap gap-4 items-center">
              <Link
                href="#contact"
                className="inline-block px-8 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded transition-colors text-sm uppercase tracking-wide"
              >
                Get Started
              </Link>
              <a
                href="tel:5129770505"
                className="text-gray-300 font-semibold flex items-center gap-2 hover:text-primary transition-colors"
              >
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call us at 512.977.0505
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
