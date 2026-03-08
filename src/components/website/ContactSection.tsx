// ContactSection — centered form with aqua focus borders and CTA button
// Headline animates in on scroll via GSAP ScrollTrigger

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ConcentricCircles } from './ConcentricCircles';

gsap.registerPlugin(ScrollTrigger);

export const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // — Heading reveal
      gsap.from(headingRef.current?.children ?? [], {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
        },
      });

      // — Form fields stagger
      gsap.from(formRef.current?.querySelectorAll('.form-field') ?? [], {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: formRef.current,
          start: 'top 80%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    'w-full bg-innovo-slate border border-white/10 text-white font-poppins font-light text-sm px-5 py-4 outline-none placeholder:text-innovo-grey/50 focus:border-innovo-aqua transition-colors duration-300';

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-innovo-slate py-32 lg:py-40 overflow-hidden"
    >
      {/* — Decorative circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 opacity-[0.07]">
          <ConcentricCircles color="#9ef3ee" size={1000} rings={13} strokeWidth={0.5} />
        </div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-16">
        {/* — Section heading */}
        <div ref={headingRef} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-8 h-px bg-innovo-aqua" />
            <span className="font-poppins font-light text-innovo-aqua text-xs tracking-[0.3em] uppercase">
              Contact Us
            </span>
            <div className="w-8 h-px bg-innovo-aqua" />
          </div>

          <h2 className="font-poppins font-semibold text-white text-4xl lg:text-5xl leading-tight mb-6">
            Start a conversation
            <br />
            <span className="text-innovo-aqua">about your project.</span>
          </h2>

          <p className="font-poppins font-light text-innovo-grey text-base leading-relaxed max-w-lg mx-auto">
            Whether you have a project brief or an open question, we would love
            to hear from you. Our team responds within one business day.
          </p>
        </div>

        {/* — Form */}
        {!submitted ? (
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-3"
          >
            {/* Row: Name + Email */}
            <div className="form-field grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Full Name"
                required
                className={inputClass}
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <input
              type="tel"
              placeholder="Phone Number"
              className={`form-field ${inputClass}`}
            />

            {/* Message */}
            <textarea
              placeholder="Tell us about your project..."
              required
              rows={5}
              className={`form-field ${inputClass} resize-none`}
            />

            {/* Submit */}
            <div className="form-field mt-2">
              <button
                type="submit"
                className="group w-full sm:w-auto px-12 py-5 bg-innovo-aqua text-innovo-slate font-poppins font-semibold text-sm tracking-widest uppercase hover:bg-white transition-colors duration-300 flex items-center justify-center gap-3"
              >
                Send Message
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="group-hover:translate-x-1 transition-transform duration-300"
                >
                  <path
                    d="M3 8H13M9 4L13 8L9 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </form>
        ) : (
          // — Success state
          <div className="text-center py-16 border border-innovo-aqua/20 bg-innovo-aqua/5">
            <div className="w-12 h-12 border border-innovo-aqua flex items-center justify-center mx-auto mb-6">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M4 10l4 4 8-8"
                  stroke="#9ef3ee"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h3 className="font-poppins font-semibold text-white text-2xl mb-3">
              Message received.
            </h3>
            <p className="font-poppins font-light text-innovo-grey text-sm leading-relaxed">
              Thank you for reaching out. A member of the Innovo team will be
              in touch within one business day.
            </p>
          </div>
        )}

        {/* — Contact detail */}
        <div className="mt-16 pt-12 border-t border-white/5 flex flex-col sm:flex-row gap-8 items-center justify-center">
          <div className="text-center">
            <p className="font-poppins font-light text-innovo-grey/60 text-xs tracking-widest uppercase mb-1">
              Quality Director
            </p>
            <p className="font-poppins font-medium text-white text-sm">
              Ehab Ramzy
            </p>
          </div>
          <div className="w-px h-8 bg-white/10 hidden sm:block" />
          <div className="text-center">
            <p className="font-poppins font-light text-innovo-grey/60 text-xs tracking-widest uppercase mb-1">
              Company
            </p>
            <p className="font-poppins font-medium text-innovo-aqua text-sm">
              Innovo Group
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
