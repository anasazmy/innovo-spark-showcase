// SustainabilitySection — dark, image-backed section with concentric circle overlay
// Headline animates in, body reveals on scroll

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ConcentricCircles } from './ConcentricCircles';

gsap.registerPlugin(ScrollTrigger);

const commitments = [
  {
    title: 'Smart Resource Use',
    body: 'Robotics cut waste and rework at source — using only what each project requires, precisely.',
  },
  {
    title: 'Longer-Lasting Builds',
    body: 'Consistent, machine-precision work means structures that endure — reducing maintenance and replacement.',
  },
  {
    title: 'Lower Carbon Footprint',
    body: 'Efficient processes and reduced site activity translate directly into a lower environmental impact.',
  },
];

export const SustainabilitySection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // — Heading stagger
      gsap.from(headingRef.current?.children ?? [], {
        opacity: 0,
        y: 40,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
        },
      });

      // — Commitment cards stagger
      gsap.from(contentRef.current?.children ?? [], {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sustainability"
      className="relative min-h-screen bg-innovo-slate flex items-center overflow-hidden py-32 lg:py-0"
    >
      {/* — Full-coverage background image with tint */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1920&h=1080&fit=crop&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Slate overlay — creates the "dark section" feel */}
      <div className="absolute inset-0 bg-innovo-slate/85" />
      {/* Subtle green tint */}
      <div className="absolute inset-0 bg-emerald-950/20" />

      {/* — Decorative concentric circles (White on Slate) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-48 opacity-[0.07]">
          <ConcentricCircles color="#ffffff" size={1100} rings={15} strokeWidth={0.5} />
        </div>
        <div className="absolute bottom-0 left-0 opacity-[0.05]">
          <ConcentricCircles color="#9ef3ee" size={500} rings={7} strokeWidth={0.5} />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16 py-32 lg:py-40 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
          {/* — Left: heading block */}
          <div ref={headingRef}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-innovo-aqua" />
              <span className="font-poppins font-light text-innovo-aqua text-xs tracking-[0.3em] uppercase">
                Sustainability
              </span>
            </div>

            <h2 className="font-poppins font-semibold text-white text-4xl lg:text-6xl leading-tight mb-8">
              Innovating for a
              <br />
              <span className="text-innovo-aqua">better built</span>
              <br />
              tomorrow.
            </h2>

            <p className="font-poppins font-light text-innovo-grey text-base lg:text-lg leading-relaxed max-w-md mb-12">
              Sustainability is not an afterthought at Innovo — it is core to
              how we operate. By combining precision technology with thoughtful
              construction practices, we build structures that are better for
              people and planet alike.
            </p>

            <div className="inline-flex items-center gap-3 border border-innovo-aqua/30 px-6 py-4 hover:border-innovo-aqua hover:bg-innovo-aqua/5 transition-all duration-300 cursor-pointer group">
              <span className="font-poppins font-medium text-innovo-aqua text-sm tracking-wide">
                Our commitment to sustainability
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="text-innovo-aqua group-hover:translate-x-1 transition-transform duration-300"
              >
                <path
                  d="M3 8H13M9 4L13 8L9 12"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* — Right: commitment cards */}
          <div ref={contentRef} className="flex flex-col gap-0.5">
            {commitments.map((c, i) => (
              <div
                key={c.title}
                className="group bg-white/[0.03] hover:bg-white/[0.07] border border-white/5 hover:border-innovo-aqua/20 p-8 transition-all duration-400"
              >
                <div className="flex items-start gap-5">
                  {/* Number */}
                  <span className="font-poppins font-light text-innovo-aqua/40 text-xs tracking-widest mt-1 flex-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-poppins font-semibold text-white text-lg mb-3 group-hover:text-innovo-aqua transition-colors duration-300">
                      {c.title}
                    </h3>
                    <p className="font-poppins font-light text-innovo-grey text-sm leading-relaxed">
                      {c.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
