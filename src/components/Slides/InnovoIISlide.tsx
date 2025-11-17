import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export const InnovoIISlide = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState<string | null>(null);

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
        src="https://cdn.iomovo.io/YUTOz9p3jehWp_x_wKYbj1JnbA8GkX7wgpDuMw15eY0/a2267357-dff9-416e-8edb-9bcaf6bbaa88undefined.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedData={() => {
          try { videoRef.current?.play(); } catch {}
        }}
        onError={(e) => {
          console.error('Slide 12 video failed to load', e);
          setVideoError('Video failed to load');
        }}
        className="absolute inset-0 w-full h-full object-cover"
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
          Tile Paving Robot – Case Study Video
        </motion.h2>
        {videoError && (
          <p className="text-white/80 text-center text-lg">We couldn’t load the video.</p>
        )}
      </div>
    </div>
  );
};