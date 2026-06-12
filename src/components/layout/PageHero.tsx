"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

interface PageHeroProps {
  eyebrow: string;
  heading: React.ReactNode;
  description: string;
  imageSrc: string;
  imageAlt: string;
  overlayClass?: string;
  maxWidthClass?: string;
  imageClassName?: string;
}

export default function PageHero({
  eyebrow,
  heading,
  description,
  imageSrc,
  imageAlt,
  overlayClass = "bg-dark/60",
  maxWidthClass = "max-w-360",
  imageClassName = "w-full h-full object-cover",
}: PageHeroProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (!imageLoaded || !contentRef.current) return;
    gsap.fromTo(
      Array.from(contentRef.current.children),
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", stagger: 0.12 }
    );
  }, [imageLoaded]);

  return (
    <section className="relative bg-dark text-white py-24">
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute inset-0 ${overlayClass} z-10`} />
        <Image
          src={imageSrc}
          alt={imageAlt}
          className={imageClassName}
          fill
          onLoad={() => setImageLoaded(true)}
          priority
        />
      </div>
      <div
        ref={contentRef}
        className={`relative z-20 ${maxWidthClass} mx-auto px-6 lg:px-8 text-center`}
      >
        <p
          style={{ opacity: 0 }}
          className="text-primary text-sm font-semibold uppercase tracking-widest mb-3"
        >
          {eyebrow}
        </p>
        <h1 style={{ opacity: 0 }} className="text-4xl md:text-5xl font-extrabold mb-6">
          {heading}
        </h1>
        <p style={{ opacity: 0 }} className="max-w-2xl mx-auto text-lg text-gray-300">
          {description}
        </p>
      </div>
    </section>
  );
}
