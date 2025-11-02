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
    <SlideLayout background="light">
      <div className="max-w-6xl">
        <motion.h1
          className="text-6xl font-bold text-foreground text-center mb-20"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Overview
        </motion.h1>

        <div className="grid grid-cols-2 gap-12">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className="relative bg-card p-8 rounded-2xl shadow-lg border border-border hover:shadow-xl transition-all duration-300 group"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform">
                {section.number}
              </div>
              <section.icon className="w-12 h-12 text-primary mb-6 mx-auto" />
              <h3 className="text-2xl font-semibold text-center text-foreground">
                {section.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
};
