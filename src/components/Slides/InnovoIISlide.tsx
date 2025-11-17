import { motion } from "framer-motion";
import { SlideLayout } from "../Slider/SlideLayout";

export const InnovoIISlide = () => {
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
      }} className="w-full rounded-lg overflow-hidden shadow-2xl" style={{ position: 'relative', aspectRatio: '16/9' }}>
              <video 
                autoPlay
                loop
                muted={false}
                playsInline
                controls
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                src="https://cdn.iomovo.io/qmaa52ohhZIq7ZZcw67ckczB2EwXberFJgWb8tDuYKo/Innovo%20Robot%20Final.mp4"
              />
        </motion.div>
      </div>
    </SlideLayout>;
};