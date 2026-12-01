"use client";

import FundCTA from "@/components/FundCTA";
import Footer from "@/components/Footer";
import AboutTimeline from "@/components/AboutTimeline";
import RoadmapSection from "@/components/RoadmapSection";
import AboutCerts from "@/components/AboutCerts";
import useScrollAnimations from "@/hooks/useScrollAnimations";

export default function JourneyPage() {
  useScrollAnimations();

  return (
    <div className="about-page">

      <main className="about-content">
        <AboutTimeline />
        <RoadmapSection />
        <AboutCerts />
      </main>

      <FundCTA />

      <Footer />
    </div>
  );
}
