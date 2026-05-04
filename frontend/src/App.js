import "@/App.css";
import { Toaster } from "sonner";
import { Navbar } from "./components/site/Navbar";
import { Hero } from "./components/site/Hero";
import { About } from "./components/site/About";
import { Services } from "./components/site/Services";
import { Facilities } from "./components/site/Facilities";
import { WhyChooseUs } from "./components/site/WhyChooseUs";
import { Gallery } from "./components/site/Gallery";
import { Pricing } from "./components/site/Pricing";
import { Testimonials } from "./components/site/Testimonials";
import { FAQ } from "./components/site/FAQ";
import { Contact } from "./components/site/Contact";
import { CTASection } from "./components/site/CTASection";
import { Footer } from "./components/site/Footer";
import { FloatingWhatsApp } from "./components/site/FloatingWhatsApp";

function App() {
  return (
    <div className="App min-h-screen bg-[#0A0A0A] text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Facilities />
        <WhyChooseUs />
        <Gallery />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTASection />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <Toaster
        position="top-right"
        theme="dark"
        toastOptions={{
          style: {
            background: "#121212",
            color: "#ffffff",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "2px",
          },
        }}
      />
    </div>
  );
}

export default App;
