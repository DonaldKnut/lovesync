import Hero from "../components/Hero";
import AppShowcase from "../components/AppShowcase";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import DownloadSection from "../components/DownloadSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <AppShowcase />
      <Features />
      <HowItWorks />
      <Testimonials />
      <DownloadSection />
      <Footer />
    </div>
  );
}
