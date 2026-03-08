// PresentationControls — floating presentation overlay
// Prev/Next section buttons, section dots, fullscreen toggle
// Keyboard: ArrowRight / Space = next, ArrowLeft = prev, F = fullscreen

import { useEffect, useState, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-react';
import { getLenis } from '@/lib/lenis-store';

const SECTIONS = [
  { id: 'hero',           label: 'Intro' },
  { id: 'about',          label: 'About' },
  { id: 'pillars',        label: 'Pillars' },
  { id: 'projects',       label: 'Projects' },
  { id: 'stats',          label: 'Impact' },
  { id: 'sustainability', label: 'Sustainability' },
  { id: 'contact',        label: 'Contact' },
];

export const PresentationControls = () => {
  const [current, setCurrent] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [visible, setVisible] = useState(true);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>();

  // — Track active section by scroll position
  useEffect(() => {
    const update = () => {
      const mid = window.innerHeight * 0.5;
      let active = 0;
      SECTIONS.forEach(({ id }, i) => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top;
        if (top <= mid) active = i;
      });
      setCurrent(active);
    };

    window.addEventListener('scroll', update, { passive: true });
    update(); // run once on mount
    return () => window.removeEventListener('scroll', update);
  }, []);

  // — Auto-hide controls, reveal on mouse move
  useEffect(() => {
    const show = () => {
      setVisible(true);
      clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setVisible(false), 3000);
    };
    window.addEventListener('mousemove', show);
    show(); // show initially
    return () => {
      window.removeEventListener('mousemove', show);
      clearTimeout(hideTimer.current);
    };
  }, []);

  const scrollTo = useCallback((index: number) => {
    const { id } = SECTIONS[index];
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(el, { offset: 0, duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const next = useCallback(() => {
    scrollTo(Math.min(current + 1, SECTIONS.length - 1));
  }, [current, scrollTo]);

  const prev = useCallback(() => {
    scrollTo(Math.max(current - 1, 0));
  }, [current, scrollTo]);

  // — Keyboard navigation (ArrowRight/Space = next, ArrowLeft = prev, F = fullscreen)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Don't intercept when typing
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) return;

      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  // — Fullscreen
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const isFirst = current === 0;
  const isLast = current === SECTIONS.length - 1;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 flex items-end justify-between px-6 lg:px-10 pb-6 lg:pb-8 pointer-events-none"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.4s ease',
      }}
    >
      {/* — Left: section label */}
      <div className="pointer-events-none">
        <p className="font-poppins font-light text-innovo-grey/60 text-[10px] tracking-[0.25em] uppercase mb-1">
          {String(current + 1).padStart(2, '0')} / {String(SECTIONS.length).padStart(2, '0')}
        </p>
        <p className="font-poppins font-semibold text-white text-sm tracking-wide">
          {SECTIONS[current].label}
        </p>
      </div>

      {/* — Centre: dot indicators + prev/next */}
      <div
        className="flex items-center gap-3 bg-innovo-slate/80 backdrop-blur-md border border-white/10 px-4 py-3 pointer-events-auto"
        style={{ borderRadius: 0 }}
      >
        {/* Prev */}
        <button
          onClick={prev}
          disabled={isFirst}
          className={`flex items-center justify-center w-8 h-8 transition-all duration-200 ${
            isFirst
              ? 'text-white/20 cursor-default'
              : 'text-innovo-grey hover:text-innovo-aqua hover:bg-innovo-aqua/10'
          }`}
          aria-label="Previous section"
        >
          <ChevronLeft size={16} />
        </button>

        {/* Section dots */}
        <div className="flex items-center gap-1.5">
          {SECTIONS.map((s, i) => (
            <button
              key={s.id}
              onClick={() => scrollTo(i)}
              aria-label={`Go to ${s.label}`}
              className="relative flex items-center justify-center"
              title={s.label}
            >
              <span
                className="block transition-all duration-300 rounded-full"
                style={{
                  width: i === current ? '20px' : '6px',
                  height: '6px',
                  backgroundColor: i === current ? '#9ef3ee' : 'rgba(255,255,255,0.2)',
                }}
              />
            </button>
          ))}
        </div>

        {/* Next */}
        <button
          onClick={next}
          disabled={isLast}
          className={`flex items-center justify-center w-8 h-8 transition-all duration-200 ${
            isLast
              ? 'text-white/20 cursor-default'
              : 'text-innovo-grey hover:text-innovo-aqua hover:bg-innovo-aqua/10'
          }`}
          aria-label="Next section"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* — Right: fullscreen */}
      <div className="pointer-events-auto">
        <button
          onClick={toggleFullscreen}
          className="flex items-center gap-2 bg-innovo-slate/80 backdrop-blur-md border border-white/10 px-4 py-3 text-innovo-grey hover:text-innovo-aqua hover:border-innovo-aqua/30 transition-all duration-300"
          aria-label="Toggle fullscreen"
          title={isFullscreen ? 'Exit fullscreen (F)' : 'Fullscreen (F)'}
        >
          {isFullscreen ? <Minimize size={14} /> : <Maximize size={14} />}
          <span className="font-poppins font-light text-xs tracking-wide hidden sm:block">
            {isFullscreen ? 'Exit' : 'Fullscreen'}
          </span>
        </button>
      </div>
    </div>
  );
};
