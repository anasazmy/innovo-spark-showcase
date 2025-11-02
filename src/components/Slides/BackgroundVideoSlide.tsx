import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface BackgroundVideoSlideProps {
  videoUrl: string;
  title?: string;
  subtitle?: string;
}

const BackgroundVideoSlide = ({ videoUrl, title, subtitle }: BackgroundVideoSlideProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay might be blocked; background video can remain paused until user interacts
      });
    }
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <video
        ref={videoRef}
        src={videoUrl}
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {(title || subtitle) && (
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center px-8"
          >
            {subtitle && (
              <p className="text-xl md:text-2xl text-cyan-400 mb-4 font-semibold">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white drop-shadow-2xl">
                {title}
              </h2>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
};

export { BackgroundVideoSlide };
