import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export const ProjectProgressSlide = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay prevented
      });
    }
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <video
        ref={videoRef}
        src="https://res.cloudinary.com/debbvreyw/video/upload/v1762080829/a2267357-dff9-416e-8edb-9bcaf6bbaa88undefined_vkkyeh.mp4"
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover scale-110 -translate-y-8"
      />
      
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-white text-center mb-4"
          style={{
            textShadow: "0 4px 20px rgba(0,0,0,0.7), 0 0 40px rgba(0,240,255,0.3)",
          }}
        >
          Saadiyat Lagoons Case Study
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-white text-center"
          style={{
            textShadow: "0 2px 10px rgba(0,0,0,0.7)",
          }}
        >
          Major Project Progress
        </motion.p>
      </div>
    </div>
  );
};
