import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";

export const ImplementationRoadmapSlide = () => {
  const phases = [
    { number: "01", title: "Project Initiation", status: "completed", gradient: "linear-gradient(135deg, #157a6e 0%, #1a9d8f 100%)" },
    { number: "02", title: "Technology Assessment", status: "completed", gradient: "linear-gradient(135deg, #157a6e 0%, #1a9d8f 100%)" },
    { number: "03", title: "Pilot Implementation", status: "current", gradient: "linear-gradient(135deg, #208aae 0%, #2ba3cc 100%)" },
    { number: "04", title: "Monitoring & Optimisation", status: "pending", gradient: "linear-gradient(135deg, #f5f2b8 0%, #fff9d4 100%)" },
    { number: "05", title: "Phased Rollout", status: "pending", gradient: "linear-gradient(135deg, #f5f2b8 0%, #fff9d4 100%)" },
    { number: "06", title: "Infrastructure Preparation", status: "pending", gradient: "linear-gradient(135deg, #f5f2b8 0%, #fff9d4 100%)" }
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-7xl w-full">
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-foreground text-left mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Implementation Process Roadmap
        </motion.h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {phases.map((phase, index) => {
            const isCompleted = phase.status === "completed";
            const isCurrent = phase.status === "current";
            const isPending = phase.status === "pending";
            
            // Reverse the order for second row (items 3, 4, 5)
            const orderClass = index >= 3 ? `order-${8 - index}` : '';

            return (
              <motion.div
                key={index}
                className={`relative p-6 pb-16 rounded-2xl backdrop-blur-sm transition-all hover:scale-105 border-2 ${orderClass}`}
                style={{ 
                  backgroundImage: phase.gradient,
                  borderColor: phase.gradient.includes('#f5f2b8') ? '#f5f2b8' : (phase.gradient.includes('#208aae') ? '#208aae' : '#157a6e')
                }}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: index * 0.15, duration: 0.6, type: "spring" }}
              >
                {/* Arrow Badge - positioned at bottom of card */}
                {index !== 3 && index < phases.length - 1 && (
                  <motion.div 
                    className="absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl shadow-lg"
                    style={{ 
                      backgroundImage: phase.gradient,
                      color: phase.gradient.includes('#f5f2b8') ? '#122023' : '#fff'
                    }}
                    initial={{ rotate: -180, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ delay: index * 0.15 + 0.3, duration: 0.5 }}
                  >
                    {index === 2 ? '↓' : index >= 4 ? '←' : '→'}
                  </motion.div>
                )}
                {index === 5 && (
                  <motion.div 
                    className="absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl shadow-lg"
                    style={{ 
                      backgroundImage: phase.gradient,
                      color: phase.gradient.includes('#f5f2b8') ? '#122023' : '#fff'
                    }}
                    initial={{ rotate: -180, scale: 0 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ delay: index * 0.15 + 0.3, duration: 0.5 }}
                  >
                    ←
                  </motion.div>
                )}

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
                  className="text-xl font-bold mb-2"
                  style={{ color: phase.gradient.includes('#f5f2b8') ? '#122023' : '#fff' }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.15 + 0.5, duration: 0.5 }}
                >
                  {phase.title}
                </motion.h3>

                {/* Status Badge */}
                <motion.div
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold border"
                  style={{ 
                    backgroundColor: phase.gradient.includes('#f5f2b8') ? 'rgba(245, 242, 184, 0.25)' : 'rgba(255, 255, 255, 0.25)',
                    color: phase.gradient.includes('#f5f2b8') ? '#122023' : '#fff',
                    borderColor: phase.gradient.includes('#f5f2b8') ? '#f5f2b8' : '#fff'
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.15 + 0.6, duration: 0.5 }}
                >
                  {isCurrent ? 'IN PROGRESS' : isCompleted ? 'COMPLETED' : 'UPCOMING'}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
};
