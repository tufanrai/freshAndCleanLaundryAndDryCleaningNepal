import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InsideShop from "@/components/InsideShop";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappLink } from "@/config/business";

const Index = () => {
  useEffect(() => {
    document.body.classList.add("fc");
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <InsideShop />
        <Services />
        <Contact />
      </main>
      <Footer />
      <a className="wa-float" href={whatsappLink("Hello Fresh & Clean!")} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        <span>Chat on WhatsApp</span>
      </a>
    </>
  );
};

export default Index;
