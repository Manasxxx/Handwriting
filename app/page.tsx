import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Audience from "@/components/Audience";
import Definition from "@/components/Definition";
import Services from "@/components/Services";
import Practitioner from "@/components/Practitioner";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Audience />
        <Definition />
        <Services />
        <Practitioner />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
