import { motion } from "framer-motion";
import { SlideLayout } from "@/components/Slider/SlideLayout";

export const PilotProjectsSlide = () => {
  const projects = [
    { number: "1", title: "Saadiyat Lagoons (Abu Dhabi) – Case Study" },
    { number: "2", title: "St Regis Residences (Dubai) – Case Study" },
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
          3.3 Pilot Projects (Floor Paving Robot)
        </motion.h1>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.number}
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
              className="flex items-center gap-6 group cursor-pointer"
            >
              <motion.span 
                className="text-6xl md:text-7xl font-bold text-primary/30 group-hover:text-primary transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                {project.number}
              </motion.span>
              <span className="text-2xl md:text-3xl font-medium text-foreground group-hover:text-primary transition-colors duration-300">
                {project.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
};
