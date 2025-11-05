import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SlideLayout } from "../Slider/SlideLayout";
import floorRobot from "@/assets/floor-tiling-robot.png";
import { useEffect } from "react";

// Type declaration for model-viewer custom element
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': any;
    }
  }
}

export const HeroSlide = () => {
  useEffect(() => {
    const mv = document.getElementById('robotMV-hero') as any;
    if (mv) {
      let angle = 0;
      let direction = 1;
      let verticalOffset = 0;
      let verticalDirection = 1;
      const minYaw = -45;
      const maxYaw = 45;
      const speed = 0.15; // Slower rotation
      const verticalSpeed = 0.05; // Slow vertical movement
      const distance = 2.8;
      const elevation = 70;
      const minElevation = 65;
      const maxElevation = 75;
      
      const handleLoad = () => {
        const animate = () => {
          // Horizontal rotation
          angle += direction * speed;
          if (angle >= maxYaw || angle <= minYaw) direction *= -1;
          
          // Vertical floating movement
          verticalOffset += verticalDirection * verticalSpeed;
          if (verticalOffset >= 5 || verticalOffset <= -5) verticalDirection *= -1;
          
          const currentElevation = elevation + verticalOffset;
          mv.cameraOrbit = `${angle}deg ${currentElevation}deg ${distance}m`;
          requestAnimationFrame(animate);
        };
        animate();
      };
      
      mv.addEventListener('load', handleLoad);
      return () => mv.removeEventListener('load', handleLoad);
    }
  }, []);
  return (
    <SlideLayout background="aqua">
      <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex-1 text-center lg:text-left"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
          >
            Robotics in{" "}
            <span className="text-[#122023]">Construction</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-8"
          >
            <span className="neon-text">Performance, precision, and profitability.</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-muted-foreground text-lg md:text-xl flex items-center gap-2 justify-center lg:justify-start"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="h-5 w-5" />
            </motion.div>
            Use arrow keys or swipe to navigate
          </motion.p>
        </motion.div>

        {/* Robot Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex-1 flex items-center justify-center"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="w-full max-w-2xl h-auto drop-shadow-2xl" style={{ minHeight: '500px' }}>
            <model-viewer
              id="robotMV-hero"
              src="https://res.cloudinary.com/debbvreyw/raw/upload/v1762122627/industrial-robot-arm-3d-model-v1_ieczbw.glb"
              poster={floorRobot}
              disable-zoom="true"
              shadow-intensity="1"
              style={{ width: '100%', height: '500px', background: 'transparent' }}
            />
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
};
