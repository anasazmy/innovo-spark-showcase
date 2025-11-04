import { motion } from "framer-motion";
import { SlideLayout } from "../Slider/SlideLayout";
import guangzhou1 from "@/assets/guangzhou-1.jpg";
import guangzhou2 from "@/assets/guangzhou-2.jpg";
import guangzhou3 from "@/assets/guangzhou-3.jpg";
import { useState } from "react";

const images = [guangzhou1, guangzhou2, guangzhou3];

export const GuangzhouSlide = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <SlideLayout background="white">
      <div className="max-w-7xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-4"
        >
          Guangzhou Airport Terminal 3
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl text-primary text-center mb-12"
        >
          Exploring Trip to China - Technology Assessment
        </motion.p>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.15 }}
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
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground text-lg">
            Major infrastructure project demonstrating scalable robotics deployment
          </p>
        </motion.div>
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
  );
};
