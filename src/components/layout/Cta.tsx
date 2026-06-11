import Link from "next/link"
export default function Cta(){
    return (
      <section className="bg-[#121212] text-white py-20 relative overflow-hidden" id="quote">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-6">
            Ready to Upgrade Your Communications?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Speak to a certified phone specialist today. We'll outline your options and provide a detailed proposal within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/#contact" className="px-8 py-3.5 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg shadow-lg hover:shadow-primary/20 transition-all duration-300 transform hover:-translate-y-0.5">
              Contact Our Team
            </Link>
            <a href="tel:5129770505" className="px-8 py-3.5 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-lg border border-white/10 hover:border-white/20 transition-all duration-300 flex items-center gap-2">
              <span>📞 Call 512.977.0505</span>
            </a>
          </div>
        </div>
      </section>
    )
}