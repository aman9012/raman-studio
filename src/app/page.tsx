import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/HeroSection";
import About from "@/components/about/About";
import Services from "@/components/services/Services";
import Gallery from "@/components/gallery/Gallery";
import Testimonials from "@/components/testimonials/Testimonials";
import FAQ from "@/components/faq/FAQ";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import Portfolio from "@/components/portfolio/Portfolio";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>

        <Hero />
        <About />
        <Portfolio />
        <Services />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
        
      </main>

      <Footer />

    </>
  );
}