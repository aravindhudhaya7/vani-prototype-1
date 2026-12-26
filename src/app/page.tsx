import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeBar from "@/components/MarqueeBar";
import FoundationsStats from "@/components/FoundationsStats";
import ExploreGrid from "@/components/ExploreGrid";
import ChampionsGrid from "@/components/ChampionsGrid";
import Trustees from "@/components/Trustees";
import VirtualTour from "@/components/VirtualTour";
import WhatsNew from "@/components/WhatsNew";
import Testimonials from "@/components/Testimonials";
import AdmissionForm from "@/components/AdmissionForm";
import SisterSchools from "@/components/SisterSchools";
import ContactMap from "@/components/ContactMap";
import Footer from "@/components/Footer";
import EnquiryDrawer from "@/components/EnquiryDrawer";
import BackToTop from "@/components/BackToTop";

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <MarqueeBar />
        <FoundationsStats />
        <Trustees />
        <ExploreGrid />
        <ChampionsGrid />
        <VirtualTour />
        <WhatsNew />
        <Testimonials />
        <AdmissionForm />
        <SisterSchools />
        <ContactMap />
      </main>
      <Footer />
      <EnquiryDrawer />
      <BackToTop />
    </>
  );
}
