import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Featured from "@/components/Featured";
import Marquee from "@/components/Marquee";
import Benefits from "@/components/Benefits";
import Steps from "@/components/Steps";
import Owners from "@/components/Owners";
import Choose from "@/components/Choose";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Preloader from "@/components/Preloader";

export default function Home() {
  return (
    <main>
      <Preloader />
      <Hero />
      <Services />
      <Featured />
      <Marquee />
      <Benefits />
      <Steps />
      <Owners />
      <Choose />
      <Faq />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
