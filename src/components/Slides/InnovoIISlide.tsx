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
              <iframe 
                loading="lazy" 
                title="Gumlet video player"
                src="https://play.gumlet.io/embed/6915b04179556512263de29b?background=false&autoplay=true&loop=true&disableControls=false&muted=false"
                style={{ border: 'none', position: 'absolute', top: 0, left: 0, height: '100%', width: '100%' }}
                allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen;"
              />
        </motion.div>
      </div>
    </SlideLayout>;
};