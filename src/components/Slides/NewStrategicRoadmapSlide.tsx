import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock } from "lucide-react";

export const NewStrategicRoadmapSlide = () => {
  const phases = [
    {
      status: "Done",
      title: "Exploring Available Technology",
      date: "Done",
      icon: CheckCircle2,
      color: "#157a6e",
    },
    {
      status: "Done",
      title: "Pilot Projects",
      date: "Done",
      icon: CheckCircle2,
      color: "#157a6e",
    },
    {
      status: "Active",
      title: "Place Order",
      date: "Nov 2025",
      icon: Clock,
      color: "#208aae",
    },
    {
      status: "Future",
      title: "Robots on Site",
      date: "Jan 2026",
      icon: Circle,
      color: "#f5f2b8",
    },
    {
      status: "Future",
      title: "Monitor & Assessment for Robot Performance",
      date: "Feb – Mar 2026",
      icon: Circle,
      color: "#f5f2b8",
    },
    {
      status: "Future",
      title: "Place Order for Successful Robots",
      date: "April 2026",
      icon: Circle,
      color: "#f5f2b8",
    },
    {
      status: "Future",
      title: "All Robot Are Deployed to Projects",
      date: "Jun 2026",
      icon: Circle,
      color: "#f5f2b8",
    },
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-primary via-cyan-400 to-primary bg-clip-text text-transparent"
        >
          Strategic Roadmap for Robotics Adoption
        </motion.h2>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-[#157a6e] via-[#208aae] to-[#f5f2b8]" />

          {/* Timeline Items */}
          <div className="space-y-4">
            {phases.map((phase, index) => {
              const Icon = phase.icon;
              const isActive = phase.status === "Active";
              const isDone = phase.status === "Done";

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative flex items-center gap-4 pl-16"
                >
                  {/* Icon Circle */}
                  <div
                    className="absolute left-0 w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: phase.color }}
                  >
                    <Icon 
                      className="w-6 h-6" 
                      style={{ color: phase.color === '#f5f2b8' ? '#122023' : '#fff' }}
                    />
                  </div>

                  {/* Content Box */}
                  <motion.div
                    className="flex-1 p-4 rounded-xl border-2"
                    style={{ 
                      backgroundColor: `${phase.color}20`,
                      borderColor: phase.color
                    }}
                    whileHover={{ scale: 1.02, y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3
                          className="text-base font-bold mb-1"
                          style={{ color: phase.color === '#f5f2b8' ? '#122023' : phase.color }}
                        >
                          {phase.title}
                        </h3>
                        <p
                          className="text-sm font-semibold"
                          style={{ color: phase.color === '#f5f2b8' ? '#122023' : phase.color }}
                        >
                          {phase.date}
                        </p>
                      </div>
                      <div
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ 
                          backgroundColor: phase.color,
                          color: phase.color === '#f5f2b8' ? '#122023' : '#fff'
                        }}
                      >
                        {phase.status.toUpperCase()}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
