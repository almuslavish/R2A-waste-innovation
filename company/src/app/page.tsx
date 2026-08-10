import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Info from "@/components/Info/Info";
import Services from "@/components/Services/Services";
import HowItWorks from "@/components/HowItWorks/HowItWorks";
import Business from "@/components/Business/Business";
import Impact from "@/components/Impact/Impact";
import Testimonials from "@/components/Testimonials/Testimonials";
import FAQ from "@/components/FAQ/FAQ";
import CTA from "@/components/CTA/CTA";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F8FAFC]">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Info />
        <HowItWorks />
        <Business />
        <Impact />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
