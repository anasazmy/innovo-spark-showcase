import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock } from "lucide-react";
export const NewStrategicRoadmapSlide = () => {
  const phases = [
    {
      status: "Done",
      title: "Exploring Available Technology",
      date: "",
      icon: CheckCircle2,
      color: "#157a6e",
    },
    {
      status: "Done",
      title: "Pilot Projects for tile paving robot",
      date: "",
      icon: CheckCircle2,
      color: "#157a6e",
    },
    {
      status: "Active",
      title: "Place an Order to pilot one robot of each type",
      date: "Dec 2025",
      icon: Clock,
      color: "#208aae",
    },
    {
      status: "Future",
      title: "Robots at the Site for Performance Assessment",
      date: "Jan – June 2026",
      icon: Circle,
      color: "#f5f2b8",
    },
    {
      status: "Future",
      title: "Place an order for successful robots",
      date: "July 2026",
      icon: Circle,
      color: "#f5f2b8",
    },
    {
      status: "Future",
      title: "All Robot Are Deployed to Projects",
      date: "Dec 2026",
      icon: Circle,
      color: "#f5f2b8",
    },
  ];
  return (
    <SlideLayout background="white">
      <div className="max-w-7xl w-full h-full flex flex-col">
        <motion.h2
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          style={{ color: "#00CED1" }}
        >
          Adoption Plan
        </motion.h2>

        <div className="relative w-full flex-1 flex items-center">
          {/* Wavy Timeline Path */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1200 500"
            preserveAspectRatio="xMidYMid meet"
            style={{ zIndex: 0 }}
          >
            <path
              d="M 100 250 Q 200 150, 300 250 T 500 250 T 700 250 T 900 250 T 1100 250"
              stroke="url(#gradient)"
              strokeWidth="6"
              fill="none"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: "#157a6e", stopOpacity: 1 }} />
                <stop offset="35%" style={{ stopColor: "#157a6e", stopOpacity: 1 }} />
                <stop offset="40%" style={{ stopColor: "#208aae", stopOpacity: 1 }} />
                <stop offset="50%" style={{ stopColor: "#208aae", stopOpacity: 1 }} />
                <stop offset="55%" style={{ stopColor: "#f5f2b8", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#f5f2b8", stopOpacity: 1 }} />
              </linearGradient>
            </defs>
          </svg>

          {/* Timeline Items */}
          <div className="relative w-full flex justify-between items-center px-12" style={{ zIndex: 1 }}>
            {phases.map((phase, index) => {
              const Icon = phase.icon;
              const isTop = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  style={{ willChange: "transform, opacity" }}
                  className={`flex flex-col items-center text-center w-[160px] ${isTop ? "mb-64" : "mt-28"} cursor-pointer`}
                >
                  {/* Icon Circle */}
                  <motion.div
                    className="relative w-16 h-16 rounded-full flex items-center justify-center shadow-xl mb-3"
                    whileHover={{ scale: 1.1, rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 0.3 }}
                    style={{
                      backgroundColor: phase.color,
                      border: `3px solid ${phase.color}`,
                      padding: "6px",
                    }}
                  >
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                      <Icon
                        className="w-7 h-7"
                        style={{ color: phase.color === "#f5f2b8" ? "#122023" : phase.color }}
                      />
                    </div>
                  </motion.div>

                  {/* Title and Year */}
                  <div className="space-y-1">
                    <h3
                      className="text-base font-bold uppercase"
                      style={{ color: phase.color === "#f5f2b8" ? "#122023" : phase.color }}
                    >
                      {phase.status}
                    </h3>
                    <p
                      className="text-xs font-semibold leading-tight"
                      style={{ color: phase.color === "#f5f2b8" ? "#122023" : phase.color }}
                    >
                      {phase.title}
                    </p>
                    <p
                      className="text-lg font-bold"
                      style={{ color: phase.color === "#f5f2b8" ? "#122023" : phase.color }}
                    >
                      {phase.date}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
