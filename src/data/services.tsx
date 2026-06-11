import React from 'react';

export interface ServiceData {
  id: string;
  tab: string;
  icon: React.ReactNode;
  headline: [string, string];
  subtitle: string;
  description1: string;
  description2: string;
  features: string[];
  image: string;
  whyUs: string;
  ourApproach: string;
}

export const services: ServiceData[] = [
  {
    id: "business-phone",
    tab: "Business Phone Systems",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    headline: ["Business Phone", "Systems"],
    subtitle: "BUSINESS PHONE SERVICES",
    description1: "Modern business phone systems are essential for keeping your team connected and your clients impressed. Telco LTD designs and installs cloud-based VoIP and on-premise PBX solutions tailored to your company's size and workflow.",
    description2: "We partner with industry-leading providers including RingCentral, Nextiva, Vonage, and Dialpad to deliver reliable, feature-rich communication systems that scale as your business grows.",
    features: ["Cloud VoIP Setup", "On-Premise PBX", "Mobile Integration", "Auto Attendant & IVR", "Call Recording", "Unlimited Extensions"],
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=700&auto=format&fit=crop&q=80",
    whyUs: "With years of experience, we tailor our business phone systems to fit exactly how your team works, ensuring high reliability and crystal-clear voice quality.",
    ourApproach: "We start with a comprehensive assessment of your communication needs, followed by a customized implementation plan, seamless migration, and continuous support."
  },
  {
    id: "it-managed",
    tab: "IT Managed Services",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    headline: ["IT Managed", "Services"],
    subtitle: "MANAGED IT SERVICES",
    description1: "Keep your technology running at peak performance with proactive IT managed services from Telco LTD. Our certified technicians monitor, maintain, and support your entire IT infrastructure so you can focus on running your business.",
    description2: "From network monitoring and cybersecurity to helpdesk support and hardware management, we offer comprehensive managed services packages built around your specific needs and budget.",
    features: ["24/7 Network Monitoring", "Helpdesk Support", "Cybersecurity Protection", "Hardware Management", "Cloud Services", "Disaster Recovery"],
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=700&auto=format&fit=crop&q=80",
    whyUs: "Our proactive approach minimizes downtime and prevents issues before they impact your business, allowing you to focus on growth while we handle the technology.",
    ourApproach: "We perform a thorough IT audit, implement robust security measures, and provide 24/7 monitoring alongside rapid-response helpdesk support."
  },
  {
    id: "cabling",
    tab: "Cabling for VoIP and Data",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    headline: ["Cabling for VoIP", "and Data"],
    subtitle: "CABLING SERVICES",
    description1: "A properly installed cabling infrastructure is the backbone of every high-performing network. Telco LTD installs CAT6, CAT6A, and fiber optic cabling systems engineered for both VoIP and high-speed data transmission.",
    description2: "Our cabling installations are clean, clearly labeled, and built to last — meeting industry standards and manufacturer warranties. We handle everything from single offices to large campus-wide deployments.",
    features: ["CAT6 / CAT6A Cabling", "Fiber Optic Runs", "Patch Panel Installation", "Cable Management", "Campus Backbones", "Warranty Certified"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&auto=format&fit=crop&q=80",
    whyUs: "Our certified technicians ensure every cable is perfectly run, labeled, and tested, providing a reliable and organized foundation for your network.",
    ourApproach: "We design the cable pathways, pull and terminate all connections with precision, and rigorously test every line to guarantee maximum throughput."
  },
  {
    id: "security",
    tab: "Security System",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    headline: ["Security", "System"],
    subtitle: "SECURITY SERVICES",
    description1: "Protect your people, assets, and data with a professionally designed security system from Telco LTD. We design and install comprehensive electronic security solutions including video surveillance, access control, and intercom systems.",
    description2: "Our security systems are tailored to your facility's unique layout and risk profile, ensuring every entry point and critical area is covered. We use only enterprise-grade equipment from trusted manufacturers.",
    features: ["IP Video Surveillance", "Access Control", "Intercom Systems", "Alarm Integration", "Remote Monitoring", "On-Site Consultation"],
    image: "https://images.unsplash.com/photo-1496368077930-c1e31b4e5b44?w=700&auto=format&fit=crop&q=80",
    whyUs: "We provide peace of mind by deploying cutting-edge, enterprise-grade security solutions custom-designed for the specific vulnerabilities of your facility.",
    ourApproach: "After a detailed site walk-through, we engineer a holistic security plan, install the latest hardware, and train your staff on easy-to-use management software."
  },
  {
    id: "consultation",
    tab: "Technology Consultation",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    headline: ["Technology", "Consultation"],
    subtitle: "CONSULTATION SERVICES",
    description1: "Not sure where to start with your technology upgrade? Telco LTD offers free on-site technology consultations to help you map out the best solutions for your specific needs and budget — no pressure, no obligation.",
    description2: "Our experienced technology specialists will assess your current infrastructure, identify gaps and opportunities, and present a clear roadmap to modernize your systems in a way that makes sense for your business.",
    features: ["Free On-Site Visit", "Infrastructure Assessment", "Technology Roadmap", "Budget Planning", "Vendor Comparison", "Project Management"],
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&auto=format&fit=crop&q=80",
    whyUs: "Our vendor-agnostic approach means we recommend the best solutions for *your* business, not just what's easiest to sell, ensuring long-term success.",
    ourApproach: "We sit down with your key stakeholders, analyze your current technology stack, and deliver a strategic roadmap aligned with your business objectives."
  }
];
