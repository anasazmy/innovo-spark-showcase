import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export const StrategicRoadmapSlide = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollbarRef = useRef<HTMLDivElement>(null);
  const autoScrollRef = useRef<number | null>(null);
  const pauseTimeoutRef = useRef<number | null>(null);

  const phases = [
    {
      status: "Done",
      title: "Exploring Available Technology",
      date: "Done",
      bgColor: "bg-green-500/20",
      borderColor: "border-green-500",
      textColor: "text-green-500"
    },
    {
      status: "Done",
      title: "Pilot Projects",
      date: "Done",
      bgColor: "bg-green-500/20",
      borderColor: "border-green-500",
      textColor: "text-green-500"
    },
    {
      status: "Active",
      title: "Place Order",
      date: "Nov 2025",
      bgColor: "bg-cyan-400/30",
      borderColor: "border-cyan-400",
      textColor: "text-cyan-400"
    },
    {
      status: "Future",
      title: "Robots on Site",
      date: "Jan 2026",
      bgColor: "bg-gray-500/20",
      borderColor: "border-gray-500",
      textColor: "text-gray-400"
    },
    {
      status: "Future",
      title: "Monitor & Assessment for Robot Performance",
      date: "Feb – Mar 2026",
      bgColor: "bg-gray-500/20",
      borderColor: "border-gray-500",
      textColor: "text-gray-400"
    },
    {
      status: "Future",
      title: "Place Order for Successful Robots",
      date: "April 2026",
      bgColor: "bg-gray-500/20",
      borderColor: "border-gray-500",
      textColor: "text-gray-400"
    },
    {
      status: "Future",
      title: "All Robot Are Deployed to Projects",
      date: "Jun 2026",
      bgColor: "bg-gray-500/20",
      borderColor: "border-gray-500",
      textColor: "text-gray-400"
    }
  ];

  // Auto-scroll functionality
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const startAutoScroll = () => {
      if (isPaused) return;
      
      autoScrollRef.current = window.setInterval(() => {
        if (!container || isPaused) return;
        
        const maxScroll = container.scrollWidth - container.clientWidth;
        const currentScroll = container.scrollLeft;
        
        if (currentScroll >= maxScroll) {
          container.scrollLeft = 0;
        } else {
          container.scrollLeft += 1;
        }
      }, 30);
    };

    startAutoScroll();

    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
    };
  }, [isPaused]);

  // Track scroll progress
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const maxScroll = container.scrollWidth - container.clientWidth;
      const currentScroll = container.scrollLeft;
      const progress = maxScroll > 0 ? (currentScroll / maxScroll) * 100 : 0;
      setScrollProgress(progress);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  // Pause auto-scroll on user interaction
  const handleUserInteraction = () => {
    setIsPaused(true);
    
    if (pauseTimeoutRef.current) {
      clearTimeout(pauseTimeoutRef.current);
    }
    
    pauseTimeoutRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, 5000);
  };

  const handleScrollbarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const scrollbar = scrollbarRef.current;
    const container = scrollContainerRef.current;
    if (!scrollbar || !container) return;

    const rect = scrollbar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const maxScroll = container.scrollWidth - container.clientWidth;
    container.scrollLeft = percentage * maxScroll;
  };

  const handleScrollbarDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const scrollbar = scrollbarRef.current;
    const container = scrollContainerRef.current;
    if (!scrollbar || !container) return;

    const rect = scrollbar.getBoundingClientRect();
    const dragX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, dragX / rect.width));
    const maxScroll = container.scrollWidth - container.clientWidth;
    container.scrollLeft = percentage * maxScroll;
  };

  // Get indicator color based on phase status
  const getIndicatorColor = (index: number) => {
    const currentPhaseIndex = phases.findIndex(p => p.status === "Active");
    if (index < currentPhaseIndex) return "bg-green-500"; // Done
    if (index === currentPhaseIndex) return "bg-cyan-400"; // Current
    return "bg-gray-500"; // Future
  };

  return (
    <SlideLayout background="aqua">
      <div className="max-w-7xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-cyan-400"
        >
          Strategic Roadmap for Robotics Adoption
        </motion.h2>

        <div className="relative">
          {/* Scrollable Timeline Container */}
          <div 
            ref={scrollContainerRef}
            className="overflow-x-auto pb-8 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onClick={handleUserInteraction}
            onMouseDown={handleUserInteraction}
            onTouchStart={handleUserInteraction}
          >
            <style>{`
              .overflow-x-auto::-webkit-scrollbar {
                display: none;
              }
            `}</style>
            <motion.div 
              className="flex items-center gap-4"
              style={{ width: 'max-content', minWidth: '100%' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              {phases.map((phase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="relative flex flex-col items-center min-w-[250px]"
                >
                  {/* Phase Box */}
                  <motion.div 
                    className={`${phase.bgColor} ${phase.borderColor} border-2 rounded-2xl p-6 mb-6 backdrop-blur-sm ${phase.status === 'Active' ? 'ring-4 ring-cyan-400/50 shadow-lg shadow-cyan-400/30' : ''}`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-center">
                      <p className={`text-sm font-semibold ${phase.textColor} mb-2`}>{phase.title}</p>
                    </div>
                  </motion.div>

                  {/* Date Badge */}
                  <motion.div 
                    className={`${phase.bgColor} ${phase.borderColor} border rounded-full px-6 py-2 backdrop-blur-sm`}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className={`text-sm font-bold ${phase.textColor} whitespace-nowrap`}>{phase.date}</p>
                  </motion.div>

                  {/* Arrow between phases */}
                  {index < phases.length - 1 && (
                    <motion.div 
                      className="absolute top-16 -right-8 transform"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    >
                      <ArrowRight className="w-12 h-12 text-cyan-400/50" />
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          {/* Interactive Scrollbar */}
          <div className="mt-8 w-full">
            <div 
              ref={scrollbarRef}
              className="relative w-full h-3 bg-slate-700 rounded-full overflow-hidden cursor-pointer"
              onClick={handleScrollbarClick}
              onMouseMove={handleScrollbarDrag}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
            >
              {/* Phase indicators on scrollbar */}
              <div className="absolute inset-0 flex items-center">
                {phases.map((_, index) => (
                  <div
                    key={index}
                    className="flex-1 h-full flex items-center justify-center"
                  >
                    <div className={`w-2 h-2 rounded-full ${getIndicatorColor(index)}`} />
                  </div>
                ))}
              </div>
              
              {/* Progress indicator */}
              <motion.div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-500 via-cyan-400 to-cyan-400 rounded-full"
                style={{ width: `${scrollProgress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};