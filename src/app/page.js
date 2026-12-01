"use client";

import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WitnessSection from "@/components/WitnessSection";
import VideoSection from "@/components/VideoSection";
import FeaturedVideo from "@/components/FeaturedVideo";


import GallerySection from "@/components/GallerySection";
import MissionSection from "@/components/MissionSection";
import AboutSyamSection from "@/components/AboutSyamSection";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";
import HomeVision from "@/components/HomeVision";
import useScrollAnimations from "@/hooks/useScrollAnimations";

export default function HomePage() {
  useScrollAnimations();

  return (
    <>
      <HeroSection />
      <HomeVision />
      <WitnessSection />
      <VideoSection />
      <FeaturedVideo />

      <MissionSection />
      <AboutSyamSection />

      <NewsSection />
      <div 
        className="hero-handwritten text-center" 
        style={{ position: 'relative', margin: '4rem 0 2rem', width: '100%', zIndex: 10 }}
      >
        Gallery
      </div>
      <GallerySection />
      <Footer />
    </>
  );
}
