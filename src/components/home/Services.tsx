"use client";

import { useState } from "react";
import Link from "next/link";
import { services } from "@/data/services";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Services() {
  const [activeId, setActiveId] = useState(services[0].id);
  const headerRef = useScrollReveal<HTMLDivElement>();
  const contentRef = useScrollReveal<HTMLDivElement>({ delay: 0.1 });
  const active = services.find((s) => s.id === activeId)!;

  return (
    <section className="py-20 bg-gray-50" id="services">
      <div className="max-w-360 mx-auto px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-10">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-2">What We Offer</p>
          <h2 className="text-4xl font-extrabold text-dark mb-3">Our Services</h2>
          <div className="w-14 h-1 bg-primary mx-auto" />
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-0">
          {services.map((s) => {
            const isActive = s.id === activeId;
            return (
              <button key={s.id} onClick={() => setActiveId(s.id)}
                className={`relative flex items-center gap-2 px-5 py-3 text-sm font-semibold border rounded transition-all duration-200 ${isActive ? "bg-primary text-white border-primary shadow-md" : "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary"}`}>
                <span className={isActive ? "text-white" : "text-gray-400"}>{s.icon}</span>
                {s.tab}
                {isActive && <span className="absolute -bottom-[9px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[9px] border-r-[9px] border-t-[9px] border-l-transparent border-r-transparent border-t-primary z-10" />}
              </button>
            );
          })}
        </div>

        <div ref={contentRef} className="bg-white border border-gray-200 rounded-xl shadow-sm mt-2 p-8 lg:p-10">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h3 className="text-2xl font-extrabold text-dark leading-snug mb-4">
                <span className="text-primary">{active.headline[0]}</span> {active.headline[1]}
              </h3>
              <p className="text-gray-600 text-md leading-relaxed mb-3">{active.description1}</p>
              <p className="text-gray-600 text-md leading-relaxed mb-6">{active.description2}</p>
              <p className="text-primary text-sm font-bold uppercase tracking-widest mb-4">{active.subtitle}</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 mb-8">
                {active.features.map((f) => (
                  <div key={f} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-sm text-gray-700">{f}</span>
                  </div>
                ))}
              </div>
              <Link href={`/services/${active.id}`} className="inline-block px-7 py-2.5 border-2 border-primary text-primary font-semibold text-sm rounded hover:bg-primary hover:text-white transition-colors">
                Learn More
              </Link>
            </div>
            <div className="overflow-hidden rounded-xl shadow-md">
              <Image key={active.id} src={active.image} alt={active.tab} width={500} height={500} className="w-full h-72 lg:h-80 object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

