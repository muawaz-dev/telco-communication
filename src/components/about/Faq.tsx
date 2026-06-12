"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What services does Telco LTD offer?",
    answer: "We provide comprehensive technology integration and cabling services, including structured network cabling (fiber & copper), business VoIP phone systems, IP video surveillance & access control systems, IT managed services, and professional technology consultations."
  },
  {
    question: "Where does Telco LTD operate and offer services?",
    answer: "We primarily serve businesses across Arizona (headquartered in Tempe) and Texas, delivering reliable, certified installations for offices, data centers, educational facilities, healthcare institutions, and industrial sites."
  },
  {
    question: "Is Telco LTD licensed, insured, and certified?",
    answer: "Yes, we are fully licensed, insured, and certified. We hold a Texas Security License (#B28601801) and are ISNetworld Certified. All of our technicians are fully certified to ensure all installations meet the highest industry standards."
  },
  {
    question: "How do I get an estimate for my project, and is there a fee?",
    answer: "We offer free, no-obligation on-site audits and consultations. Simply contact us via our website or call 480-945-1963 to schedule a visit from one of our technicians."
  },
  {
    question: "Do you provide support after the installation is complete?",
    answer: "Absolutely. We provide 24/7 premium support for all systems we install, ensuring your business's connectivity and security are always online and performing at their best."
  }
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Header column */}
          <div className="lg:col-span-1">
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-3">FAQ</p>
            <h2 className="text-3xl font-bold text-dark leading-tight mb-5">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>
            <div className="w-16 h-1 bg-primary mb-6" />
            <p className="text-gray-600 leading-relaxed">
              Have questions about our installation process, hardware options, or service areas? Browse our FAQs or reach out directly to our team for detailed information.
            </p>
          </div>

          {/* Accordion column */}
          <div className="lg:col-span-2 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className="border border-gray-100 rounded-xl bg-gray-50/50 shadow-sm overflow-hidden transition-all duration-300 hover:border-primary/20"
                >
                  <button
                    onClick={() => toggle(idx)}
                    className="w-full flex items-center justify-between p-6 text-left font-bold text-dark hover:text-primary transition-colors focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="text-md md:text-lg pr-4">{faq.question}</span>
                    <span className={`flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-180 bg-primary text-white" : ""}`}>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="p-6 pt-0 text-gray-600 text-sm md:text-md leading-relaxed border-t border-gray-100/50 mt-1">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
