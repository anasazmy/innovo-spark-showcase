// StatsSection — full-width section with count-up animation on scroll
// Numbers animate up when entering the viewport via GSAP ScrollTrigger

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ConcentricCircles } from './ConcentricCircles';

gsap.registerPlugin(ScrollTrigger);

interface Stat {
  prefix?: string;
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
}

const stats: Stat[] = [
  { value: 10, suffix: '×', label: 'Max productivity increase', prefix: 'Up to ' },
  { value: 72, suffix: '%', label: 'Max cost savings achieved', prefix: 'Up to ' },
  { value: 7, suffix: '', label: 'Robot technologies deployed' },
  { value: 3, suffix: 'M AED', label: 'Robotics investment commitment', prefix: '£' },
];

export const StatsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const countersRef = useRef<HTMLSpanElement[]>([]);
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

      // — Count-up for each stat when entering viewport
      stats.forEach((stat, i) => {
        const el = countersRef.current[i];
        if (!el) return;

        const counter = { val: 0 };

        gsap.to(counter, {
          val: stat.value,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true, // only trigger once
          },
          onUpdate() {
            const display =
              stat.decimals != null
                ? counter.val.toFixed(stat.decimals)
                : Math.round(counter.val).toString();
            el.textContent = display;
          },
        });
      });

      // — Stat items stagger in
      gsap.from('.stat-item', {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="stats"
      className="relative bg-innovo-slate py-32 lg:py-40 overflow-hidden"
    >
      {/* — Decorative circles (White on Slate, low opacity) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-48 -right-48 opacity-[0.05]">
          <ConcentricCircles color="#ffffff" size={900} rings={12} strokeWidth={0.5} />
        </div>
        <div className="absolute -top-32 -left-32 opacity-[0.04]">
          <ConcentricCircles color="#ffffff" size={500} rings={7} strokeWidth={0.5} />
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-16">
        {/* — Heading */}
        <div ref={headingRef} className="mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-innovo-aqua" />
            <span className="font-poppins font-light text-innovo-aqua text-xs tracking-[0.3em] uppercase">
              Real Impact
            </span>
          </div>
          <h2 className="font-poppins font-semibold text-white text-4xl lg:text-5xl leading-tight">
            Numbers that
            <br />
            <span className="text-innovo-aqua">speak for themselves.</span>
          </h2>
        </div>

        {/* — Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="stat-item bg-innovo-slate p-10 lg:p-12 flex flex-col gap-3 group hover:bg-white/[0.03] transition-colors duration-500"
            >
              {/* Aqua dot accent */}
              <div className="w-1.5 h-1.5 bg-innovo-aqua rounded-full mb-4" />

              {/* Value — count-up target */}
              <div className="flex items-end gap-1">
                {stat.prefix && (
                  <span className="font-poppins font-light text-innovo-grey text-base mb-2">
                    {stat.prefix}
                  </span>
                )}
                <span
                  ref={el => {
                    if (el) countersRef.current[i] = el;
                  }}
                  className="font-poppins font-semibold text-white text-6xl lg:text-7xl leading-none"
                >
                  0
                </span>
                <span className="font-poppins font-semibold text-innovo-aqua text-4xl lg:text-5xl leading-none mb-1">
                  {stat.suffix}
                </span>
              </div>

              {/* Label */}
              <p className="font-poppins font-light text-innovo-grey text-sm leading-relaxed mt-2">
                {stat.label}
              </p>

              {/* Hover accent line */}
              <div className="w-0 group-hover:w-8 h-px bg-innovo-aqua transition-all duration-500 mt-4" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
