import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SliderContainerProps {
  children: React.ReactNode[];
}

export const SliderContainer = ({ children }: SliderContainerProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const totalSlides = children.length;

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  }, [currentSlide]);

  const nextSlide = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      goToSlide(currentSlide + 1);
    }
  }, [currentSlide, totalSlides, goToSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      goToSlide(currentSlide - 1);
    }
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);


  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      {/* Fullscreen Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleFullscreen}
        className="absolute top-2 right-2 md:top-4 md:right-4 z-50 bg-background/80 backdrop-blur-sm hover:bg-background transition-all duration-200"
        title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
      >
        <Maximize className="h-5 w-5" />
      </Button>

      <AnimatePresence initial={false} mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          initial={{ 
            opacity: 0, 
            x: direction > 0 ? 100 : -100,
            scale: 0.95,
            rotateY: direction > 0 ? 5 : -5
          }}
          animate={{ 
            opacity: 1, 
            x: 0,
            scale: 1,
            rotateY: 0
          }}
          exit={{ 
            opacity: 0, 
            x: direction > 0 ? -100 : 100,
            scale: 0.95,
            rotateY: direction > 0 ? -5 : 5
          }}
          transition={{ 
            duration: 0.6, 
            ease: [0.43, 0.13, 0.23, 0.96]
          }}
          className="absolute inset-0 overflow-hidden"
          style={{ willChange: "transform, opacity" }}
        >
          {children[currentSlide]}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      {currentSlide > 0 && (
        <Button
          variant="ghost"
          size="icon"
          onClick={prevSlide}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-50 bg-background/80 backdrop-blur-sm hover:bg-background transition-all duration-200"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
      )}

      {currentSlide < totalSlides - 1 && (
        <Button
          variant="ghost"
          size="icon"
          onClick={nextSlide}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-50 bg-background/80 backdrop-blur-sm hover:bg-background transition-all duration-200"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
};
