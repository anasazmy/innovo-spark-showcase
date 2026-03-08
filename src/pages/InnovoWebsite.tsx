// InnovoWebsite — Innovo luxury marketing website
// Tech: GSAP + ScrollTrigger for all scroll animations, Lenis for smooth scroll
// Route: /website

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Section components
import { Navbar } from '@/components/website/Navbar';
import { HeroSection } from '@/components/website/HeroSection';
import { BrandStatement } from '@/components/website/BrandStatement';
import { PillarsSection } from '@/components/website/PillarsSection';
import { ProjectsSection } from '@/components/website/ProjectsSection';
import { StatsSection } from '@/components/website/StatsSection';
import { SustainabilitySection } from '@/components/website/SustainabilitySection';
import { ContactSection } from '@/components/website/ContactSection';
import { Footer } from '@/components/website/Footer';
import { PresentationControls } from '@/components/website/PresentationControls';
import { setLenis } from '@/lib/lenis-store';

// Register GSAP plugins globally once
gsap.registerPlugin(ScrollTrigger);

const InnovoWebsite = () => {
  useEffect(() => {
    // — Initialise Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    // — Share instance so PresentationControls can call lenis.scrollTo()
    setLenis(lenis);

    // — Connect Lenis scroll events to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // — Drive Lenis via GSAP ticker for frame-perfect sync
    const rafFn = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(rafFn);

    // Prevent GSAP ticker lag smoothing from interfering with Lenis
    gsap.ticker.lagSmoothing(0);

    // — Cleanup on unmount
    return () => {
      lenis.destroy();
      gsap.ticker.remove(rafFn);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div
      className="relative font-poppins"
      style={{ backgroundColor: '#122023' }}
    >
      {/* Fixed navigation */}
      <Navbar />

      {/* — 1. Hero: full-viewport, GSAP entrance stagger, concentric circles */}
      <HeroSection />

      {/* — 2. Brand Statement / About: word-reveal scrub, parallax image */}
      <BrandStatement />

      {/* — 3. Three Pillars: People · Technology · Sustainability */}
      <PillarsSection />

      {/* — 4. Projects Showcase: horizontally pinned GSAP scroll */}
      <ProjectsSection />

      {/* — 5. Stats: count-up on scroll */}
      <StatsSection />

      {/* — 6. Sustainability: dark image section, concentric circles */}
      <SustainabilitySection />

      {/* — 7. Contact / CTA: form with aqua focus border */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* — Floating presentation controls (prev/next/fullscreen + dots) */}
      <PresentationControls />
    </div>
  );
};

export default InnovoWebsite;
