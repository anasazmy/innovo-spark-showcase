// BrandStatement — two-column about section with word-by-word text reveal
// and slow parallax on the construction image

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// The core brand statement, split into words for scrub-reveal animation
const STATEMENT =
  "Transform construction operations through strategic adoption of technology — positioning Innovo as an industry leader in innovation, efficiency, and a better built world.";

const PILLARS_BRIEF = [
  { label: 'People', text: 'Our people drive every project — skilled, empowered, and committed to quality.' },
  { label: 'Technology', text: 'Robotics, BIM, and AI combine to deliver speed and precision at scale.' },
  { label: 'Sustainability', text: 'Every build is a step toward a more responsible, enduring built environment.' },
];

export const BrandStatement = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const imageRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  const words = STATEMENT.split(' ');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // — Word-by-word scrub reveal
      // Each word animates from muted grey → white as user scrolls through section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'center 30%',
          scrub: 1.5,
        },
      });

      wordsRef.current.forEach((word, i) => {
        tl.fromTo(
          word,
          { color: '#3a4e50', opacity: 0.35 },
          { color: '#ffffff', opacity: 1, ease: 'none' },
          i * 0.04
        );
      });

      // — Parallax on image (upward drift as page scrolls)
      gsap.to(imageRef.current, {
        y: '-12%',
        ease: 'none',
        scrollTrigger: {
          trigger: imageWrapRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      // — Entrance for accent + tagline + pillars
      gsap.from([accentRef.current, taglineRef.current], {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      gsap.from(pillarsRef.current?.children ?? [], {
        opacity: 0,
        y: 20,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: pillarsRef.current,
          start: 'top 85%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-innovo-slate py-32 lg:py-40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* — Left: text content */}
          <div>
            {/* Label */}
            <div ref={accentRef} className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-innovo-aqua" />
              <span className="font-poppins font-light text-innovo-aqua text-xs tracking-[0.3em] uppercase">
                About Innovo
              </span>
            </div>

            {/* Word-reveal headline */}
            <p className="font-poppins font-semibold text-3xl lg:text-4xl leading-snug mb-10">
              {words.map((word, i) => (
                <span
                  key={i}
                  ref={el => {
                    if (el) wordsRef.current[i] = el;
                  }}
                  className="inline-block mr-[0.25em]"
                  style={{ color: '#3a4e50', opacity: 0.35 }}
                >
                  {word}
                </span>
              ))}
            </p>

            {/* Supporting copy */}
            <p
              ref={taglineRef}
              className="font-poppins font-light text-innovo-grey text-base lg:text-lg leading-relaxed mb-12"
            >
              Founded on a commitment to People, Technology, and Sustainability,
              Innovo Group is redefining what construction looks like — and what
              it can achieve. From pilot robotics programmes to award-winning
              landmark projects, we build better.
            </p>

            {/* Mini pillars */}
            <div ref={pillarsRef} className="flex flex-col gap-6">
              {PILLARS_BRIEF.map(p => (
                <div key={p.label} className="flex gap-4">
                  <div className="w-0.5 bg-innovo-aqua/40 flex-none" />
                  <div>
                    <p className="font-poppins font-semibold text-white text-sm mb-1">
                      {p.label}
                    </p>
                    <p className="font-poppins font-light text-innovo-grey text-sm leading-relaxed">
                      {p.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* — Right: parallax image */}
          <div
            ref={imageWrapRef}
            className="relative overflow-hidden aspect-[3/4] lg:aspect-auto lg:h-[700px]"
          >
            <div
              ref={imageRef}
              className="absolute inset-0 scale-110"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&h=1100&fit=crop&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            {/* Subtle aqua gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-innovo-slate/60 via-transparent to-transparent" />

            {/* Floating stat badge */}
            <div className="absolute bottom-8 left-8 bg-innovo-slate/90 backdrop-blur-sm border border-innovo-aqua/20 px-6 py-4">
              <p className="font-poppins font-semibold text-innovo-aqua text-3xl">10×</p>
              <p className="font-poppins font-light text-innovo-grey text-xs mt-1 tracking-wide">
                Max productivity increase
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
