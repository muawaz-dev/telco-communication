import Link from "next/link";

const services = ["Business Phone Systems", "IT Managed Services", "Cabling for VoIP and Data", "Security System", "Technology Consultation"];
const resources = ["Our Work", "Industries", "Blog", "About Us"];
const links = ["Partners", "FAQ", "Testimonials", "Contact"];

export default function Footer() {
  return (
    <footer className="bg-dark-secondary text-gray-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex flex-col leading-none mb-5">
              <span className="text-2xl font-extrabold tracking-wider text-white uppercase">TELCO</span>
              <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase">DATA</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-5">Austin&apos;s leading cabling contractor and technology integrator. Serving businesses across Texas with expert installations since 2005.</p>
            <div className="space-y-2 text-sm">
              <p className="text-gray-400">11602 Jollyville Rd, Austin, TX 78759</p>
              <a href="tel:5129770505" className="block text-primary hover:text-primary-dark font-medium transition-colors mt-3">512-977-0505</a>
              <a href="mailto:info@telco-data.com" className="block text-primary hover:text-primary-dark transition-colors">info@telco-data.com</a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Services</h4>
            <ul className="space-y-2">
              {services.map((s) => <li key={s}><Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{s}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Industries &amp; Resources</h4>
            <ul className="space-y-2">
              {resources.map((r) => <li key={r}><Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{r}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">Company</h4>
            <ul className="space-y-2 mb-8">
              {links.map((l) => <li key={l}><Link href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{l}</Link></li>)}
            </ul>
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-3">Follow Us</h4>
            <a href="#" className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary-dark transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">&copy;2026, Telco LTD LLC. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
            <span>Texas Security License #B28601801</span>
            <span>ISNetworld Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

