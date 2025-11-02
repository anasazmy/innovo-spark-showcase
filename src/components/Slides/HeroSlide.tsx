import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { SlideLayout } from "../Slider/SlideLayout";
import floorRobot from "@/assets/floor-tiling-robot.png";

export const HeroSlide = () => {
  return (
    <SlideLayout background="gradient">
      <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 text-center lg:text-left"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
          >
            Robotics in{" "}
            <span className="text-primary">Construction</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-8"
          >
            <span className="neon-text">Performance.</span>{" "}
            <span className="neon-text">Precision.</span>{" "}
            <span className="neon-text">Profitability.</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-muted-foreground text-lg md:text-xl flex items-center gap-2 justify-center lg:justify-start"
          >
            <ChevronDown className="h-5 w-5 animate-bounce" />
            Use arrow keys or swipe to navigate
          </motion.p>
        </motion.div>

        {/* Robot Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex-1 flex items-center justify-center"
        >
          <motion.img
            src={floorRobot}
            alt="Floor Tiling Robot"
            className="w-full max-w-2xl h-auto drop-shadow-2xl"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>
      </div>
    </SlideLayout>
  );
};
