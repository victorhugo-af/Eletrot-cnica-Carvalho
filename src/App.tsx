import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import Services from "./components/Services";
import ServiceProcess from "./components/ServiceProcess";
import Portfolio from "./components/Portfolio";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import LocalSEO from "./components/LocalSEO";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0A] overflow-x-hidden selection:bg-[#FF8C00] selection:text-black">
      {/* Structural layout with proper semantic sections */}
      <Header />
      
      <main id="main-content">
        <Hero />
        <AboutUs />
        <Services />
        <ServiceProcess />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <Contact />
        <LocalSEO />
      </main>

      <Footer />
      
      {/* Persistent global CTAs */}
      <FloatingWhatsApp />
    </div>
  );
}
