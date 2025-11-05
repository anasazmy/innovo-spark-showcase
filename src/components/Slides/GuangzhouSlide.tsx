import { motion } from "framer-motion";
import { SlideLayout } from "../Slider/SlideLayout";
import guangzhouBg from "@/assets/guangzhou-bg.jpg";
import guangzhou2 from "@/assets/guangzhou-2.jpg";
import guangzhou3 from "@/assets/guangzhou-3.jpg";
import { useState, useEffect, useRef } from "react";

const images = [guangzhou2, guangzhou3];

export const GuangzhouSlide = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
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
      {/* Background Image with Blur */}
      <div className="absolute inset-0">
        <img
          src={guangzhouBg}
          alt="Guangzhou Airport Background"
          className="w-full h-full object-cover blur-[2px]"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <SlideLayout background="aqua" showCircles={false} className="!bg-transparent">
        <div className="max-w-7xl w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
              Guangzhou Airport
            </h2>
            <p className="text-2xl md:text-3xl font-semibold text-primary">
              Exploration Trip to China
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Video */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full aspect-video rounded-lg overflow-hidden shadow-2xl"
            >
              <video
                ref={videoRef}
                src="https://res.cloudinary.com/debbvreyw/video/upload/v1762071112/1-Slide-Guangzhou_Airport_Terminal_3_Expansion_-_Site_Visit_7_aepvgi.mp4"
                controls
                loop
                playsInline
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Image Grid */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-4"
            >
              {images.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                  className="relative group cursor-pointer overflow-hidden rounded-lg aspect-video"
                  onClick={() => setSelectedImage(img)}
                >
                  <img
                    src={img}
                    alt={`Guangzhou site ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-8"
            onClick={() => setSelectedImage(null)}
          >
            <img
              src={selectedImage}
              alt="Full size"
              className="max-w-full max-h-full object-contain"
            />
          </motion.div>
        )}
      </SlideLayout>
    </div>
  );
};
