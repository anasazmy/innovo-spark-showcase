import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock } from "lucide-react";
export const NewStrategicRoadmapSlide = () => {
  const phases = [{
    status: "Done",
    title: "Exploring Available Technology",
    date: "Done",
    icon: CheckCircle2,
    color: "#157a6e"
  }, {
    status: "Done",
    title: "Pilot Projects for tile paving robot",
    date: "Done",
    icon: CheckCircle2,
    color: "#157a6e"
  }, {
    status: "Active",
    title: "Place an Order to pilot one robot of each type",
    date: "Nov 2025",
    icon: Clock,
    color: "#208aae"
  }, {
    status: "Future",
    title: "Robots at the Site for Performance Assessment",
    date: "Jan – June 2026",
    icon: Circle,
    color: "#f5f2b8"
  }, {
    status: "Future",
    title: "Place an order for successful robots",
    date: "July 2026",
    icon: Circle,
    color: "#f5f2b8"
  }, {
    status: "Future",
    title: "All Robot Are Deployed to Projects",
    date: "Dec 2026",
    icon: Circle,
    color: "#f5f2b8"
  }];
  return <SlideLayout background="white">
      <div className="max-w-6xl w-full">
        <motion.h2 initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }} className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: '#9EF3EE' }}>Adoption Plan</motion.h2>

        <div className="relative w-full max-w-6xl">
          {/* Wavy Timeline Path */}
          <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
            <path
              d="M 50 120 Q 200 80, 350 120 T 650 120 Q 800 80, 950 120 T 1250 120"
              stroke="url(#gradient)"
              strokeWidth="8"
              fill="none"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#157a6e', stopOpacity: 1 }} />
                <stop offset="33%" style={{ stopColor: '#208aae', stopOpacity: 1 }} />
                <stop offset="66%" style={{ stopColor: '#f5f2b8', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#f5f2b8', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
          </svg>

          {/* Timeline Items */}
          <div className="relative grid grid-cols-3 gap-8" style={{ zIndex: 1 }}>
            {phases.map((phase, index) => {
              const Icon = phase.icon;
              const isTop = index % 2 === 0;
              const positions = [
                { x: '10%', y: isTop ? '10%' : '70%' },
                { x: '30%', y: isTop ? '70%' : '10%' },
                { x: '50%', y: isTop ? '10%' : '70%' },
                { x: '70%', y: isTop ? '70%' : '10%' },
                { x: '85%', y: isTop ? '10%' : '70%' },
                { x: '95%', y: isTop ? '70%' : '10%' }
              ];
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`flex flex-col items-center text-center ${isTop ? 'mb-16' : 'mt-16'}`}
                  style={{
                    gridColumn: index < 3 ? index + 1 : index - 2,
                    gridRow: index < 3 ? 1 : 2
                  }}
                >
                  {/* Icon Circle */}
                  <div 
                    className="relative w-20 h-20 rounded-full flex items-center justify-center shadow-xl mb-4"
                    style={{
                      backgroundColor: phase.color,
                      border: `3px dashed ${phase.color}`,
                      padding: '8px'
                    }}
                  >
                    <div className="w-full h-full rounded-full bg-white/90 flex items-center justify-center">
                      <Icon 
                        className="w-8 h-8" 
                        style={{ color: phase.color === '#f5f2b8' ? '#122023' : phase.color }} 
                      />
                    </div>
                  </div>

                  {/* Title and Year */}
                  <div className="space-y-2">
                    <h3 
                      className="text-xl font-bold uppercase"
                      style={{ color: phase.color === '#f5f2b8' ? '#122023' : phase.color }}
                    >
                      {phase.status}
                    </h3>
                    <p 
                      className="text-sm font-semibold max-w-[180px]"
                      style={{ color: phase.color === '#f5f2b8' ? '#122023' : phase.color }}
                    >
                      {phase.title}
                    </p>
                    <p 
                      className="text-2xl font-bold"
                      style={{ color: phase.color === '#f5f2b8' ? '#122023' : phase.color }}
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
    </SlideLayout>;
};