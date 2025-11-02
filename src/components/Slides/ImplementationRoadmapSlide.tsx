import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { Search, TestTube, Settings, TrendingUp } from "lucide-react";

export const ImplementationRoadmapSlide = () => {
  const phases = [
    {
      icon: Search,
      title: "Technology",
      subtitle: "Project Initiation",
      description: "Evaluate and select the most suitable construction robots based on project requirements, existing infrastructure, and budget constraints.",
    },
    {
      icon: TestTube,
      title: "Pilot",
      subtitle: "Assessment",
      description: "Conduct a pilot project to test the selected construction robots in a controlled environment, assess their performance, and gather feedback from the project team.",
    },
    {
      icon: Settings,
      title: "Infrastructure",
      subtitle: "Implementation Preparation",
      description: "Upgrade existing construction sites and facilities to accommodate the integration of construction robots, including necessary infrastructure upgrades and training for personnel.",
    },
    {
      icon: TrendingUp,
      title: "Monitoring",
      subtitle: "Phased Rollout and Optimisation",
      description: "Gradually implement the use of construction robots across multiple sites, starting with suitable projects and expanding based on lessons learned from pilot implementation.",
    },
  ];

  return (
    <SlideLayout background="gradient">
      <div className="max-w-7xl">
        <motion.h1
          className="text-6xl font-bold text-foreground text-center mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Proposed Implementation Plan
        </motion.h1>

        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="inline-block bg-primary text-primary-foreground px-6 py-2 rounded-full font-semibold text-lg">
            We Are Here ➜
          </div>
        </motion.div>

        <div className="grid grid-cols-4 gap-6">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              className="relative bg-card p-6 rounded-xl shadow-lg border border-border"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 + 0.4, duration: 0.6 }}
            >
              {index === 1 && (
                <div className="absolute -top-3 -right-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full rotate-12 shadow-lg">
                  CURRENT
                </div>
              )}
              <phase.icon className="w-12 h-12 text-primary mb-4 mx-auto" />
              <h3 className="text-xl font-bold text-primary text-center mb-2">{phase.title}</h3>
              <h4 className="text-sm font-semibold text-foreground text-center mb-3">{phase.subtitle}</h4>
              <p className="text-xs text-muted-foreground text-center leading-relaxed">{phase.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-8 bg-card p-6 rounded-xl border border-primary"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <p className="text-sm text-muted-foreground text-center">
            Continuously monitor the performance of the construction robots, gather feedback from the project team, 
            and make necessary adjustments to the implementation plan to optimise the use of the robots and ensure 
            seamless integration with existing construction processes.
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
};
