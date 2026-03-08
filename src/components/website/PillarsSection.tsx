// PillarsSection — Three brand pillars with staggered GSAP scroll reveal
// Cards: aqua top border, icon/number, pillar name, description
// Background: subtle concentric circle texture

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ConcentricCircles } from './ConcentricCircles';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    number: '01',
    name: 'People',
    description:
      'Our workforce is our greatest asset. We invest in skilled professionals, foster a culture of continuous learning, and reduce dependency on subcontractors — putting quality and care at every stage of delivery.',
    detail: 'Empowered teams · Reduced subcontractor dependency · Skilled workforce',
  },
  {
    number: '02',
    name: 'Technology',
    description:
      'Strategic adoption of robotics, BIM, and AI allows us to deliver construction outcomes that were previously impossible — with greater speed, precision, and consistency across all project types.',
    detail: 'Robotics · BIM integration · AI-driven processes',
  },
  {
    number: '03',
    name: 'Sustainability',
    description:
      'Innovating for a better built tomorrow means building responsibly today. We embed sustainable thinking into every decision — from materials and methods to long-term environmental impact.',
    detail: 'Responsible construction · Lower waste · Future-focused design',
  },
];

export const PillarsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // — Heading reveal
      gsap.from(headingRef.current?.children ?? [], {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
        },
      });

      // — Cards staggered fade + slide up
      gsap.from(cardsRef.current, {
        opacity: 0,
        y: 60,
        stagger: 0.18,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="pillars"
      className="relative bg-innovo-slate py-32 lg:py-40 overflow-hidden"
    >
      {/* — Concentric circle background texture */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.06]">
          <ConcentricCircles color="#9ef3ee" size={1200} rings={16} strokeWidth={0.5} />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        {/* — Section heading */}
        <div ref={headingRef} className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-innovo-aqua" />
            <span className="font-poppins font-light text-innovo-aqua text-xs tracking-[0.3em] uppercase">
              Our Foundations
            </span>
          </div>
          <h2 className="font-poppins font-semibold text-white text-4xl lg:text-5xl leading-tight max-w-xl">
            Built on three
            <br />
            <span className="text-innovo-aqua">guiding pillars.</span>
          </h2>
        </div>

        {/* — Pillar cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.name}
              ref={el => {
                if (el) cardsRef.current[i] = el;
              }}
              className="group relative bg-white/[0.03] hover:bg-white/[0.06] border border-white/5 hover:border-innovo-aqua/20 transition-all duration-500 p-10 flex flex-col"
              style={{ borderTopColor: '#9ef3ee', borderTopWidth: '1px' }}
            >
              {/* Aqua top accent border */}
              <div className="w-full h-px bg-innovo-aqua mb-10 group-hover:w-1/2 transition-all duration-500" />

              {/* Number */}
              <span className="font-poppins font-light text-innovo-aqua/40 text-sm tracking-widest mb-6">
                {pillar.number}
              </span>

              {/* Pillar name */}
              <h3 className="font-poppins font-semibold text-white text-3xl lg:text-4xl mb-6">
                {pillar.name}
              </h3>

              {/* Description */}
              <p className="font-poppins font-light text-innovo-grey text-sm leading-relaxed flex-grow">
                {pillar.description}
              </p>

              {/* Detail tags */}
              <div className="mt-8 pt-8 border-t border-white/5">
                <p className="font-poppins font-light text-innovo-aqua/60 text-xs leading-relaxed tracking-wide">
                  {pillar.detail}
                </p>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 bg-innovo-aqua/0 group-hover:bg-innovo-aqua/[0.02] transition-colors duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
