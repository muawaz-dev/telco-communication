import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Portfolio from "@/components/home/Portfolio";
import Testimonials from "@/components/home/Testimonials";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TeamSection from "@/components/home/TeamSection";
import QuoteForm from "@/components/home/QuoteForm";
import Footer from "@/components/layout/Footer";
import Cta from "@/components/layout/Cta";
export default function Home() {
  return (
    <main>
      
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Testimonials />
      <WhyChooseUs />
      <TeamSection />
      <QuoteForm />
      <Cta/>
    </main>
  );
}
