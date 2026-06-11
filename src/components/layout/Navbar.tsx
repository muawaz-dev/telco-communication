"use client";

import { useState } from "react";
import Link from "next/link";

import { services } from "@/data/services";

const industries = [
  "Offices",
  "Data Centers",
  "Education",
  "Healthcare",
  "Logistics",
  "Manufacturing",
  "Media Broadcasting",
  "Non Profit",
  "Software & Technology",
];

const about = ["About Us", "Our Team", "Careers"];

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggle = (menu: string) => setOpenMenu((prev) => (prev === menu ? null : menu));

  return (
    <header className="bg-dark text-white relative z-50">
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-2 flex justify-end items-center gap-6 text-sm">
          <a href="tel:5129770505" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            512.977.0505
          </a>
          <a href="mailto:info@telco-data.com" className="flex items-center gap-1.5 hover:text-primary transition-colors">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            info@telco-data.com
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex flex-col leading-none">
          <span className="text-2xl font-extrabold tracking-wider text-white uppercase">TELCO</span>
          <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase">DATA</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {(["services", "industries", "about"] as const).map((key) => {
            const labels: Record<string, string> = { services: "Services", industries: "Industries", about: "About" };
            const widths: Record<string, string> = { services: "w-64", industries: "w-52", about: "w-44" };
            return (
              <div 
                key={key} 
                className="relative"
                onMouseEnter={() => setOpenMenu(key)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium hover:text-primary transition-colors">
                  {labels[key]}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openMenu === key && (
                  <div className={`absolute top-full left-0 mt-0 pt-1 ${widths[key]} z-50`}>
                    <div className="bg-white text-gray-800 rounded shadow-xl py-2">
                      {key === 'services' && services.map((s) => (
                        <Link key={s.id} href={`/services/${s.id}`} className="block px-4 py-2 text-sm hover:bg-primary-light hover:text-primary" onClick={() => setOpenMenu(null)}>
                          {s.tab}
                        </Link>
                      ))}
                      {key === 'industries' && industries.map((item) => (
                        <Link key={item} href="#" className="block px-4 py-2 text-sm hover:bg-primary-light hover:text-primary" onClick={() => setOpenMenu(null)}>
                          {item}
                        </Link>
                      ))}
                      {key === 'about' && about.map((item) => (
                        <Link key={item} href={item === "About Us" ? "/about" : "#"} className="block px-4 py-2 text-sm hover:bg-primary-light hover:text-primary" onClick={() => setOpenMenu(null)}>
                          {item}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <Link href="#" className="px-4 py-2 text-sm font-medium hover:text-primary transition-colors">Our Work</Link>
          <Link href="#" className="px-4 py-2 text-sm font-medium hover:text-primary transition-colors">Blog</Link>
          <Link href="/contact" className="ml-2 px-5 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded transition-colors">
            Contact
          </Link>
        </nav>

        <button className="lg:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-dark-secondary border-t border-white/10 px-6 py-4 space-y-1">
          <p className="text-xs uppercase tracking-widest text-primary mb-1 font-semibold">Services</p>
          {services.map((s) => <Link key={s.id} href={`/services/${s.id}`} className="block py-1.5 pl-3 text-sm text-gray-300 hover:text-white" onClick={() => setMobileOpen(false)}>{s.tab}</Link>)}
          <Link href="#" className="block py-2 text-sm font-medium text-white hover:text-primary">Our Work</Link>
          <p className="text-xs uppercase tracking-widest text-primary mb-1 font-semibold pt-2">Industries</p>
          {industries.map((i) => <Link key={i} href="#" className="block py-1.5 pl-3 text-sm text-gray-300 hover:text-white">{i}</Link>)}
          <Link href="#" className="block py-2 text-sm font-medium text-white hover:text-primary">Blog</Link>
          <Link href="/about" className="block py-2 text-sm font-medium text-white hover:text-primary" onClick={() => setMobileOpen(false)}>About</Link>
          <Link href="/contact" className="block mt-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded text-center" onClick={() => setMobileOpen(false)}>Contact</Link>
        </div>
      )}
    </header>
  );
}

