import { LightboxProvider } from "@/components/Lightbox";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ribbon from "@/components/Ribbon";
import Overview from "@/components/Overview";
import Numbers from "@/components/Numbers";
import Villas from "@/components/Villas";
import FloorPlans from "@/components/FloorPlans";
import ZeroWaste from "@/components/ZeroWaste";
import Clubhouse from "@/components/Clubhouse";
import Sports from "@/components/Sports";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import Enquire from "@/components/Enquire";
import Footer from "@/components/Footer";
import FloatingCta from "@/components/FloatingCta";

export default function Home() {
  return (
    <LightboxProvider>
      <Header />
      <main>
        <Hero />
        <Ribbon />
        <Overview />
        <Numbers />
        <Villas />
        <FloorPlans />
        <ZeroWaste />
        <Clubhouse />
        <Sports />
        <Gallery />
        <Location />
        <Enquire />
      </main>
      <Footer />
      <FloatingCta />
    </LightboxProvider>
  );
}
