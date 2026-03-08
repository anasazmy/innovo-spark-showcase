// HeroSection — full-viewport hero with GSAP stagger entrance animation
// and layered concentric circle SVG texture

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ConcentricCircles } from './ConcentricCircles';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const accentRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // — Staggered entrance animation on load
      const tl = gsap.timeline({ delay: 0.2 });

      tl.from(accentRef.current, {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 0.7,
        ease: 'power3.out',
      })
        .from(
          [line1Ref.current, line2Ref.current, line3Ref.current],
          {
            y: 90,
            opacity: 0,
            duration: 1,
            stagger: 0.12,
            ease: 'power3.out',
          },
          '-=0.3'
        )
        .from(
          subRef.current,
          { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.5'
        )
        .from(
          ctasRef.current,
          { y: 20, opacity: 0, duration: 0.7, ease: 'power3.out' },
          '-=0.5'
        )
        .from(
          scrollIndicatorRef.current,
          { opacity: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.2'
        );

      // — Fade scroll indicator as user scrolls away
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '30% top',
        onUpdate: self => {
          gsap.set(scrollIndicatorRef.current, {
            opacity: 1 - self.progress * 4,
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleAnchor = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen bg-innovo-slate flex items-center overflow-hidden"
    >
      {/* — Decorative concentric circles (Aqua on Slate, partially cropped) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large circle cluster — top right, bleeds off edge */}
        <div className="absolute -top-32 -right-64 opacity-[0.18]">
          <ConcentricCircles color="#9ef3ee" size={1000} rings={14} strokeWidth={0.5} />
        </div>
        {/* Smaller cluster — bottom left */}
        <div className="absolute -bottom-48 -left-32 opacity-[0.1]">
          <ConcentricCircles color="#9ef3ee" size={600} rings={8} strokeWidth={0.5} />
        </div>
      </div>

      {/* — Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-40 w-full">
        {/* Aqua accent line */}
        <div ref={accentRef} className="w-14 h-px bg-innovo-aqua mb-10" />

        {/* Headline — each line wrapped in overflow-hidden for slide-up effect */}
        <div className="overflow-hidden mb-1">
          <div ref={line1Ref}>
            <h1 className="font-poppins font-semibold text-white leading-none tracking-tight text-[clamp(3rem,8vw,7rem)]">
              Innovating
            </h1>
          </div>
        </div>
        <div className="overflow-hidden mb-1">
          <div ref={line2Ref}>
            <h1 className="font-poppins font-semibold text-white leading-none tracking-tight text-[clamp(3rem,8vw,7rem)]">
              for a better
            </h1>
          </div>
        </div>
        <div className="overflow-hidden mb-10">
          <div ref={line3Ref}>
            <h1 className="font-poppins font-semibold text-innovo-aqua leading-none tracking-tight text-[clamp(3rem,8vw,7rem)]">
              built tomorrow.
            </h1>
          </div>
        </div>

        {/* Sub-headline */}
        <p
          ref={subRef}
          className="max-w-xl font-poppins font-light text-innovo-grey text-lg lg:text-xl leading-relaxed mb-12"
        >
          Innovo Group transforms construction operations through strategic adoption
          of technology — delivering precision, efficiency, and innovation across
          every project.
        </p>

        {/* CTAs */}
        <div ref={ctasRef} className="flex flex-wrap gap-4">
          <button
            onClick={() => handleAnchor('#projects')}
            className="px-8 py-4 bg-innovo-aqua text-innovo-slate font-poppins font-semibold text-sm tracking-widest uppercase hover:bg-white transition-colors duration-300"
          >
            Explore Projects
          </button>
          <button
            onClick={() => handleAnchor('#contact')}
            className="px-8 py-4 border border-innovo-aqua/60 text-innovo-aqua font-poppins font-semibold text-sm tracking-widest uppercase hover:border-innovo-aqua hover:bg-innovo-aqua/10 transition-all duration-300"
          >
            Get in Touch
          </button>
        </div>
      </div>

      {/* — Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-poppins font-light text-innovo-grey text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <div className="relative w-px h-14 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-innovo-aqua/60 to-transparent animate-[scrollLine_1.8s_ease-in-out_infinite]" />
        </div>
      </div>

      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
};
