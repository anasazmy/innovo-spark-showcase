import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { Layers, Target, BarChart3, Cpu } from "lucide-react";

export const OverviewSlide = () => {
  const sections = [
    { icon: Target, title: "Strategic Goals & Key Challenges", number: 1 },
    { icon: Layers, title: "Our Strategy", number: 2 },
    { icon: BarChart3, title: "SWOT Analysis & Implementation Process Roadmap", number: 3 },
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-6xl">
        <motion.h1
          className="text-4xl font-bold text-foreground text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          2. Strategic Framework for Robotics Adoption
        </motion.h1>

        <motion.div 
          className="grid grid-cols-1 gap-8 max-w-3xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className="relative bg-card p-6 rounded-2xl shadow-lg border border-border hover:shadow-2xl transition-all duration-300 group"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{ willChange: "transform, opacity" }}
            >
              <div className="absolute -top-5 -left-5 w-14 h-14 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xl font-bold shadow-lg group-hover:scale-110 transition-transform">
                {section.number}
              </div>
              <motion.div
                whileInView={{ scale: [0.8, 1.05, 1], rotate: [0, 5, 0] }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <section.icon className="w-10 h-10 text-primary mb-4 mx-auto" />
              </motion.div>
              <h3 className="text-xl font-semibold text-center text-foreground">
                {section.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SlideLayout>
  );
};
