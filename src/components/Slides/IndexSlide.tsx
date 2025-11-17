import { motion } from "framer-motion";
import { SlideLayout } from "@/components/Slider/SlideLayout";

export const IndexSlide = () => {
  const sections = [
    { number: "1", title: "Executive Summary" },
    { number: "2", title: "Strategic Framework for Robotics Adoption" },
    { number: "3", title: "Piloting & Implementation" },
    { number: "4", title: "Available Technology & Business Impact" },
    { number: "5", title: "Adoption Plan & Conclusion" },
  ];

  return (
    <SlideLayout background="white">
      <div className="w-full max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-bold mb-16 text-primary"
        >
          Index
        </motion.h1>

        <div className="space-y-6">
          {sections.map((section, index) => (
            <motion.div
              key={section.number}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: 0.2 + index * 0.1,
                ease: [0.43, 0.13, 0.23, 0.96]
              }}
              whileHover={{ 
                x: 10,
                transition: { duration: 0.2 }
              }}
              className="flex items-start gap-6 group cursor-pointer"
            >
              <motion.span 
                className="text-6xl md:text-7xl font-bold text-[#9EF3EE] group-hover:text-[#157a6e] transition-colors duration-300 w-24 flex-shrink-0 text-left"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                {section.number}
              </motion.span>
              <span className="text-2xl md:text-3xl font-medium text-foreground group-hover:text-primary transition-colors duration-300 flex-1 text-left">
                {section.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
};
