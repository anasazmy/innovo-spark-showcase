import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { Layers, Target, BarChart3, Cpu } from "lucide-react";

export const OverviewSlide = () => {
  const sections = [
    { icon: Target, title: "Industry Context & Why Robots?", number: 1 },
    { icon: Layers, title: "Our Strategy", number: 2 },
    { icon: BarChart3, title: "SWOT Analysis & Process Roadmap", number: 3 },
    { icon: Cpu, title: "Available Technology & innovo's Priorities", number: 4 },
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-6xl">
        <motion.h1
          className="text-6xl font-bold text-foreground text-center mb-20"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Overview
        </motion.h1>

        <motion.div 
          className="grid grid-cols-2 gap-12"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.1 } }
          }}
        >
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className="relative bg-card p-8 rounded-2xl shadow-lg border border-border hover:shadow-2xl transition-all duration-300 group"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{ willChange: "transform, opacity" }}
            >
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform">
                {section.number}
              </div>
              <motion.div
                whileInView={{ scale: [0.8, 1.05, 1], rotate: [0, 5, 0] }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <section.icon className="w-12 h-12 text-primary mb-6 mx-auto" />
              </motion.div>
              <h3 className="text-2xl font-semibold text-center text-foreground">
                {section.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SlideLayout>
  );
};
