import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MarqueeSection from "./components/MarqueeSection";
import SplineSection from "./components/SplineSection";
import ServicesSection from "./components/ServicesSection";
import DifferentiatorSection from "./components/DifferentiatorSection";
import PlansSection from "./components/PlansSection";
import VideoPackagesSection from "./components/VideoPackagesSection";
import QuoterSection from "./components/QuoterSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeSection />
        <SplineSection />
        <ServicesSection />
        <DifferentiatorSection />
        <PlansSection />
        <VideoPackagesSection />
        <QuoterSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
