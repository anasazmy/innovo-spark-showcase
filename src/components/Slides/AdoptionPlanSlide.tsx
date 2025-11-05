import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";

export const AdoptionPlanSlide = () => {
  return (
    <SlideLayout background="white">
      <div className="max-w-7xl w-full flex items-center justify-center h-full">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold text-center"
          style={{ color: '#9EF3EE' }}
        >
          5. Adoption Plan & Conclusion
        </motion.h2>
      </div>
    </SlideLayout>
  );
};
