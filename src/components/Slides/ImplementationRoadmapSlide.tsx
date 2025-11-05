import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";

export const ImplementationRoadmapSlide = () => {
  const phases = [
    { number: "→", title: "Project Initiation", status: "completed", color: "bg-[#157a6e]" },
    { number: "→", title: "Technology Assessment", status: "completed", color: "bg-[#157a6e]" },
    { number: "→", title: "Pilot Implementation", status: "current", color: "bg-[#208aae]" },
    { number: "→", title: "Infrastructure Preparation", status: "pending", color: "bg-[#f5f2b8]" },
    { number: "→", title: "Phased Rollout", status: "pending", color: "bg-[#f5f2b8]" },
    { number: "→", title: "Monitoring & Optimization", status: "pending", color: "bg-[#f5f2b8]" }
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-7xl w-full">
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-12 text-[#122023]"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Technology Implementation Roadmap
        </motion.h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {phases.map((phase, index) => {
            const isCompleted = phase.status === "completed";
            const isCurrent = phase.status === "current";
            const isPending = phase.status === "pending";

            return (
              <motion.div
                key={index}
                className={`relative p-6 rounded-2xl backdrop-blur-sm transition-all hover:scale-105 ${
                  isCurrent 
                    ? 'bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border-2 border-cyan-400 shadow-lg shadow-cyan-400/20' 
                    : isCompleted
                    ? 'bg-gradient-to-br from-emerald-500/20 to-green-500/20 border-2 border-emerald-400'
                    : 'bg-gradient-to-br from-slate-700/30 to-slate-800/30 border-2 border-slate-600'
                }`}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.15, duration: 0.6, type: "spring" }}
              >
                {/* Arrow Badge */}
                <motion.div 
                  className={`absolute -top-4 -right-4 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg ${
                    phase.color
                  } ${phase.color === 'bg-[#f5f2b8]' ? 'text-[#122023]' : 'text-white'}`}
                  initial={{ rotate: -180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ delay: index * 0.15 + 0.3, duration: 0.5 }}
                >
                  {phase.number}
                </motion.div>

                {/* Status Icon */}
                <motion.div 
                  className="mb-4"
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.15 + 0.4, duration: 0.5 }}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  ) : isCurrent ? (
                    <div className="relative">
                      <Circle className="w-8 h-8 text-cyan-400 animate-pulse" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-4 h-4 rounded-full bg-cyan-400 animate-ping" />
                      </div>
                    </div>
                  ) : (
                    <Circle className="w-8 h-8 text-slate-500" />
                  )}
                </motion.div>

                {/* Phase Title */}
                <motion.h3 
                  className={`text-xl font-bold mb-2 ${
                    isCurrent ? 'text-cyan-300' : isCompleted ? 'text-emerald-300' : 'text-slate-300'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 + 0.5, duration: 0.5 }}
                >
                  {phase.title}
                </motion.h3>

                {/* Status Badge */}
                <motion.div
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    isCurrent 
                      ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400' 
                      : isCompleted
                      ? 'bg-emerald-400/20 text-emerald-300 border border-emerald-400'
                      : 'bg-slate-600/20 text-slate-400 border border-slate-600'
                  }`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.15 + 0.6, duration: 0.5 }}
                >
                  {isCurrent ? 'IN PROGRESS' : isCompleted ? 'COMPLETED' : 'UPCOMING'}
                </motion.div>

                {/* Current Phase Highlight */}
                {isCurrent && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl border-2 border-cyan-400"
                    animate={{ 
                      boxShadow: [
                        '0 0 20px rgba(34, 211, 238, 0.3)',
                        '0 0 40px rgba(34, 211, 238, 0.5)',
                        '0 0 20px rgba(34, 211, 238, 0.3)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
};
