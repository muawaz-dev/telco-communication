"use client";

import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";

const features = [
  "20+ Years of Experience",
  "Free On-Site Consultations",
  "High-Quality Materials",
  "Streamlined Communication",
];

const stats = [
  { value: "24", label: "Years in Business" },
  { value: "10k", label: "Clients Served" },
  { value: "100+", label: "Happy Reviews" },
  { value: "100%", label: "Customer Satisfaction" },
];

export default function WhyChooseUs() {
  const twoColRef = useStaggerReveal<HTMLElement>({ stagger: 0.14 });
  const headingRef = useScrollReveal<HTMLDivElement>();
  const statsRef = useStaggerReveal<HTMLDivElement>({ stagger: 0.1 });

  return (
    <>
      {/* Two-column: red left / dark right */}
      <section ref={twoColRef} className="grid lg:grid-cols-2">
        {/* Left — primary red */}
        <div className="bg-primary px-8 lg:px-16 py-16 lg:py-20">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white mb-6 leading-snug">
            Why Choose Telco LTD
          </h2>
          <p className="text-white/80 text-md leading-relaxed mb-4">
            In our two decades of servicing Central Texas businesses, Telco LTD
            has garnered a reputation for our high standard of quality in our
            interactions with clients, as well as the services we provide for
            them.
          </p>
          <p className="text-white/80 text-md leading-relaxed">
            Every project from Telco LTD includes floorplans and technology
            drawings, and we even work around other contractors to ensure speedy
            project completion without the hassle.
          </p>
        </div>

        {/* Right — dark with checklist */}
        <div className="bg-dark px-8 lg:px-16 py-16 lg:py-20 flex flex-col justify-center">
          <ul className="space-y-6">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-5">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </span>
                <span className="text-white font-bold text-lg">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stats — heading left, image right, circles below */}
      <section className="relative bg-white overflow-hidden">
        <div className="grid lg:grid-cols-2">
          {/* Left: heading */}
          <div ref={headingRef} className="px-8 lg:px-16 py-14 flex items-center">
            <h3 className="text-3xl lg:text-4xl font-extrabold text-dark leading-snug max-w-sm">
              We Are Proud to Provide an Outstanding Quality of Service
            </h3>
          </div>

          {/* Right: background image */}
          <div className="relative h-56 lg:h-auto">
            <img
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80"
              alt="Network infrastructure"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent" />
          </div>
        </div>

        {/* Stats row — sits below, spanning full width */}
        <div className="px-8 lg:px-16 pb-14 pt-8 bg-white">
          <div
            ref={statsRef}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-3">
                <div className="w-24 h-24 rounded-full bg-primary text-white flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-black leading-none">
                    {stat.value}
                  </span>
                </div>
                <p className="font-bold text-dark text-sm text-center uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
