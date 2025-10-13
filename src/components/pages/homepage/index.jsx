import React from 'react';
import Header from "../../ui/Header";
import HeroSection from './components/HeroSection';
import ServiceShowdown from './components/ServiceShowdown';
import CaseStudyPreview from './components/CaseStudyPreview';
import TestimonialCarousel from './components/TestimonialCrousel';
// import TrustSignals from './components/TrustSignal';
import StickyCtaBar from './components/StickyCtaBar';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="relative">
        <HeroSection />
        <ServiceShowdown />
        <CaseStudyPreview />
        <TestimonialCarousel />
        {/* <TrustSignals /> */}
      </main>

      <StickyCtaBar />
    </div>
  );
};

export default Homepage;