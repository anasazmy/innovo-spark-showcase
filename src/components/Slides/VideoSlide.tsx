import { motion } from "framer-motion";
import { SlideLayout } from "../Slider/SlideLayout";
import { useEffect, useRef } from "react";

interface VideoSlideProps {
  title: string;
  subtitle?: string;
  videoUrl: string;
  isBackground?: boolean;
}

export const VideoSlide = ({ title, subtitle, videoUrl, isBackground = false }: VideoSlideProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay prevented, that's okay
      });
    }
  }, []);

  if (isBackground) {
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
        
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white text-center mb-4 drop-shadow-lg"
            style={{
              textShadow: "0 4px 20px rgba(0,0,0,0.5)",
            }}
          >
            {title}
          </motion.h2>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl md:text-3xl text-white/90 text-center drop-shadow-lg"
              style={{
                textShadow: "0 2px 10px rgba(0,0,0,0.5)",
              }}
            >
              {subtitle}
            </motion.p>
          )}
        </div>
      </div>
    );
  }

  return (
    <SlideLayout background="white">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-4"
        >
          {title}
        </motion.h2>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-primary text-center mb-12"
          >
            {subtitle}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="w-full aspect-video rounded-lg overflow-hidden shadow-2xl"
        >
          <video
            ref={videoRef}
            src={videoUrl}
            controls
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </SlideLayout>
  );
};
