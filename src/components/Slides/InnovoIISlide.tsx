import { motion } from "framer-motion";
import { SlideLayout } from "../Slider/SlideLayout";
import { useEffect, useRef } from "react";
export const InnovoIISlide = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay prevented
      });
    }
  }, []);
  return <SlideLayout background="white">
      <div className="max-w-6xl w-full mt-12">
        <motion.h2 initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }} className="text-4xl md:text-5xl font-bold text-foreground text-center mb-12 lg:text-5xl">
          Tile Paving Robot – Case Study Video
        </motion.h2>

        <motion.div initial={{
        opacity: 0,
        scale: 0.95
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.6,
        delay: 0.4
      }} className="w-full aspect-video rounded-lg overflow-hidden shadow-2xl">
              <video ref={videoRef} src="https://res.cloudinary.com/debbvreyw/video/upload/v1762417159/Innovo_Robot_Final_zqa0hd.mp4" controls loop playsInline className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </SlideLayout>;
};