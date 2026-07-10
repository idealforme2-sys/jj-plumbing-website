import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CinematicEntrance from "./components/CinematicEntrance";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import SignatureServices from "./components/SignatureServices";
import HowItWorks from "./components/HowItWorks";
import CoreValues from "./components/CoreValues";
import WhyChooseUs from "./components/WhyChooseUs";
import YardTransformation from "./components/YardTransformation";
import QuoteTool from "./components/QuoteTool";
import Reviews from "./components/Reviews";
import ServiceArea from "./components/ServiceArea";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  const [showEntrance, setShowEntrance] = useState(true);

  useEffect(() => {
    // Hide entrance after animation sequence completes
    const timer = setTimeout(() => setShowEntrance(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen font-sans bg-bg-light text-text-dark selection:bg-accent selection:text-primary overflow-x-clip">
      <AnimatePresence>
        {showEntrance && <CinematicEntrance onComplete={() => setShowEntrance(false)} />}
      </AnimatePresence>

      <Navigation />
      
      <main>
        <Hero />
        <SignatureServices />
        <HowItWorks />
        <CoreValues />
        <WhyChooseUs />
        <YardTransformation />
        <QuoteTool />
        <Reviews />
        <ServiceArea />
        <FAQ />
        <FinalCTA />
      </main>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-transparent pointer-events-none z-40 lg:hidden flex justify-center pb-6">
        <div className="pointer-events-auto flex w-full max-w-sm gap-2 shadow-2xl rounded-full bg-primary/95 backdrop-blur border border-white/10 p-1.5">
          <a href="tel:#" className="flex-1 bg-white/10 text-text-light text-center py-3 rounded-full font-bold text-sm hover:bg-white/20 transition-colors">Call</a>
          <a href="#quote" className="flex-[2] bg-accent text-primary text-center py-3 rounded-full font-bold text-sm hover:bg-white transition-colors">Request Quote</a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
