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
      color: "emerald",
    },
    {
      status: "Done",
      title: "Pilot Projects",
      date: "Done",
      icon: CheckCircle2,
      color: "emerald",
    },
    {
      status: "Active",
      title: "Place Order",
      date: "Nov 2025",
      icon: Clock,
      color: "cyan",
    },
    {
      status: "Future",
      title: "Robots on Site",
      date: "Jan 2026",
      icon: Circle,
      color: "slate",
    },
    {
      status: "Future",
      title: "Monitor & Assessment for Robot Performance",
      date: "Feb – Mar 2026",
      icon: Circle,
      color: "slate",
    },
    {
      status: "Future",
      title: "Place Order for Successful Robots",
      date: "April 2026",
      icon: Circle,
      color: "slate",
    },
    {
      status: "Future",
      title: "All Robot Are Deployed to Projects",
      date: "Jun 2026",
      icon: Circle,
      color: "slate",
    },
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-primary via-cyan-400 to-primary bg-clip-text text-transparent"
        >
          Strategic Roadmap for Robotics Adoption
        </motion.h2>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 via-cyan-400 to-slate-300" />

          {/* Timeline Items */}
          <div className="space-y-6">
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
                  className="relative flex items-center gap-6 pl-20"
                >
                  {/* Icon Circle */}
                  <div
                    className={`absolute left-0 w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${
                      isDone
                        ? "bg-emerald-500"
                        : isActive
                        ? "bg-cyan-400 ring-4 ring-cyan-400/30 animate-pulse"
                        : "bg-slate-400"
                    }`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content Box */}
                  <motion.div
                    className={`flex-1 p-6 rounded-xl border-2 ${
                      isDone
                        ? "bg-emerald-500/10 border-emerald-500"
                        : isActive
                        ? "bg-cyan-400/10 border-cyan-400 shadow-lg shadow-cyan-400/20"
                        : "bg-slate-100 border-slate-300"
                    }`}
                    whileHover={{ scale: 1.02, y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3
                          className={`text-lg font-bold mb-1 ${
                            isDone
                              ? "text-emerald-700"
                              : isActive
                              ? "text-cyan-700"
                              : "text-slate-600"
                          }`}
                        >
                          {phase.title}
                        </h3>
                        <p
                          className={`text-sm font-semibold ${
                            isDone
                              ? "text-emerald-600"
                              : isActive
                              ? "text-cyan-600"
                              : "text-slate-500"
                          }`}
                        >
                          {phase.date}
                        </p>
                      </div>
                      <div
                        className={`px-4 py-2 rounded-full text-xs font-bold ${
                          isDone
                            ? "bg-emerald-500 text-white"
                            : isActive
                            ? "bg-cyan-400 text-white"
                            : "bg-slate-300 text-slate-600"
                        }`}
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
