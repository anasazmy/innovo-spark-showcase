// ProjectsSection — horizontally pinned scroll section
// GSAP ScrollTrigger pins the section while cards slide in from right

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    name: 'Dubai Police Academy',
    category: 'Institutional · UAE',
    stat: '10× robot productivity gain',
    image:
      'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&h=900&fit=crop&q=80',
    description: 'Redefining institutional excellence through precision construction and advanced deployment of robotic technologies.',
  },
  {
    id: 2,
    name: 'Hamdan Cancer Hospital',
    category: 'Healthcare · UAE',
    stat: '72% cost reduction achieved',
    image:
      'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=1400&h=900&fit=crop&q=80',
    description: 'Precision in healthcare infrastructure — delivering Hamdan Bin Rashid Cancer Hospital to the highest standard.',
  },
  {
    id: 3,
    name: 'Ghaf Woods',
    category: 'Sustainable Living · UAE',
    stat: '3× faster wall finishing',
    image:
      'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1400&h=900&fit=crop&q=80',
    description: 'A landmark in sustainable urban living — embedding green principles and robotic efficiency throughout.',
  },
  {
    id: 4,
    name: 'Saadiyat Lagoons',
    category: 'Luxury Residential · UAE',
    stat: '67% time saved on interiors',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1400&h=900&fit=crop&q=80',
    description: 'Luxury coastal living on Saadiyat Island, delivered with the speed and quality only advanced technology can provide.',
  },
  {
    id: 5,
    name: 'St Regis Residences',
    category: 'Ultra-Luxury · UAE',
    stat: '90% plaster time reduction',
    image:
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1400&h=900&fit=crop&q=80',
    description: 'Ultra-luxury hospitality delivered to uncompromising specifications — where craftsmanship meets innovation.',
  },
];

export const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current!;
      const track = trackRef.current!;
      const totalWidth = track.scrollWidth - section.offsetWidth;

      // — Pin the section and scroll the track horizontally
      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1.2,
          end: () => '+=' + totalWidth,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-innovo-slate overflow-hidden"
      style={{ height: '100svh' }}
    >
      {/* — Section label (fixed position within the pinned section) */}
      <div className="absolute top-10 left-6 lg:left-16 z-20 flex items-center gap-3">
        <div className="w-8 h-px bg-innovo-aqua" />
        <span className="font-poppins font-light text-innovo-aqua text-xs tracking-[0.3em] uppercase">
          Featured Projects
        </span>
      </div>

      {/* — Scroll hint */}
      <div className="absolute bottom-10 right-6 lg:right-16 z-20 flex items-center gap-3">
        <span className="font-poppins font-light text-innovo-grey text-xs tracking-widest uppercase">
          Scroll to explore
        </span>
        <div className="flex gap-1">
          {projects.map((_, i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-innovo-grey/40" />
          ))}
        </div>
      </div>

      {/* — Horizontal track (wider than viewport) */}
      <div
        ref={trackRef}
        className="flex h-full will-change-transform"
        style={{ width: `${projects.length * 100}vw` }}
      >
        {projects.map((project, i) => (
          <div
            key={project.id}
            className="project-card relative flex-none w-screen h-full overflow-hidden"
          >
            {/* Full-bleed background image */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${project.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />

            {/* Gradient overlay — slate from bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-innovo-slate via-innovo-slate/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-innovo-slate/60 to-transparent" />

            {/* — Card content */}
            <div className="absolute bottom-0 left-0 right-0 p-10 lg:p-16 max-w-3xl">
              {/* Project number */}
              <span className="font-poppins font-light text-innovo-aqua/50 text-xs tracking-[0.4em] uppercase mb-4 block">
                {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>

              {/* Category */}
              <p className="font-poppins font-light text-innovo-grey text-sm tracking-wide mb-3">
                {project.category}
              </p>

              {/* Project name */}
              <h2 className="font-poppins font-semibold text-white text-4xl lg:text-6xl leading-tight mb-4">
                {project.name}
              </h2>

              {/* Description */}
              <p className="font-poppins font-light text-innovo-grey/80 text-base leading-relaxed max-w-lg mb-8">
                {project.description}
              </p>

              {/* Key stat — in Aqua */}
              <div className="inline-flex items-center gap-3 border border-innovo-aqua/30 px-5 py-3">
                <div className="w-1.5 h-1.5 bg-innovo-aqua rounded-full" />
                <span className="font-poppins font-medium text-innovo-aqua text-sm tracking-wide">
                  {project.stat}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
