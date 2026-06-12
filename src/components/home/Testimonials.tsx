"use client";

import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    name: "Joell McNew",
    source: "Google Review",
    avatar: "JM",
    rating: 5,
    text: "Telco LTD is incredible to work with and makes the entire process easy. From the initial quote to installation, they were professional, on-time, and extremely knowledgeable. Highly recommend for any cabling needs!",
  },
  {
    name: "David Foxworthy",
    source: "Google Review",
    avatar: "DF",
    rating: 5,
    text: "Wish we could have them for all of our needs across the country. Telco LTD sets the standard for what a technology integrator should be. Responsive, fair pricing, and exceptional quality every single time.",
  },
  {
    name: "Jason Cary",
    source: "Google Review",
    avatar: "JC",
    rating: 5,
    text: "People are literally in awe when they see how clean the cabling is. Telco LTD transformed our server room from a mess of wires into a work of art. Couldn't be happier with the results.",
  },
];

export default function Testimonials() {
  const headerRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useStaggerReveal<HTMLDivElement>({ stagger: 0.12 });
  const ratingRef = useScrollReveal<HTMLDivElement>({ delay: 0.1 });

  return (
    <section className="py-20 bg-gray-50" id="testimonials">
      <div className="max-w-360 mx-auto px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-14">
          <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">
            Client Reviews
          </p>
          <h2 className="text-4xl font-extrabold text-dark mb-2">
            Hundreds of Reviews Show How Great We Are
          </h2>
          <p className="text-gray-500 text-lg mb-4">
            What Happy Clients Have to Say
          </p>
          <div className="w-16 h-1 bg-primary mx-auto" />
        </div>

        <div ref={gridRef} className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-xl p-7 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-dark">{t.name}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <svg
                          key={i}
                          className="w-4 h-4 text-yellow-400 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-xs text-gray-400">{t.source}</span>
                  </div>
                </div>
              </div>
              <svg
                className="w-8 h-8 text-primary-light mb-3"
                fill="currentColor"
                viewBox="0 0 32 32"
              >
                <path d="M10 8C6.134 8 3 11.134 3 15v9h9v-9H6c0-2.206 1.794-4 4-4V8zm14 0c-3.866 0-7 3.134-7 7v9h9v-9h-6c0-2.206 1.794-4 4-4V8z" />
              </svg>
              <p className="text-gray-600 leading-relaxed text-md">{t.text}</p>
            </div>
          ))}
        </div>

        <div ref={ratingRef} className="text-center mt-10">
          <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-full px-6 py-3 shadow-sm">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span className="text-sm font-semibold text-gray-700">
              4.9 / 5 rating on Google Reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
