import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const StrategicRoadmapSlide = () => {
  const phases = [
    {
      status: "Done",
      title: "Exploring Available Technology",
      date: "Done",
      bgColor: "bg-cyan-400/20",
      borderColor: "border-cyan-400"
    },
    {
      status: "Done",
      title: "Pilot Projects",
      date: "Done",
      bgColor: "bg-cyan-400/20",
      borderColor: "border-cyan-400"
    },
    {
      status: "Active",
      title: "Place Order",
      date: "Nov 2025",
      bgColor: "bg-primary/30",
      borderColor: "border-primary"
    },
    {
      status: "Future",
      title: "Robots on Site",
      date: "Jan 2026",
      bgColor: "bg-cyan-400/20",
      borderColor: "border-cyan-400"
    },
    {
      status: "Future",
      title: "Monitor & Assessment for Robot Performance",
      date: "Feb – Mar 2026",
      bgColor: "bg-card/50",
      borderColor: "border-muted"
    },
    {
      status: "Future",
      title: "Place Order for Successful Robots",
      date: "April 2026",
      bgColor: "bg-cyan-400/20",
      borderColor: "border-cyan-400"
    },
    {
      status: "Future",
      title: "All Robot Are Deployed to Projects",
      date: "Jun 2026",
      bgColor: "bg-card/50",
      borderColor: "border-muted"
    }
  ];

  return (
    <SlideLayout background="dark">
      <div className="max-w-7xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-cyan-400"
        >
          Strategic Roadmap for Robotics Adoption
        </motion.h2>

        <div className="relative overflow-hidden">
          {/* Animated Timeline Container */}
          <motion.div 
            className="flex items-center gap-4 pb-8"
            animate={{ 
              x: [0, -100, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ width: 'max-content' }}
          >
            {phases.map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative flex flex-col items-center min-w-[200px]"
              >
                {/* Phase Box */}
                <div className={`${phase.bgColor} ${phase.borderColor} border-2 rounded-2xl p-6 mb-6 backdrop-blur-sm ${phase.status === 'Active' ? 'ring-4 ring-primary/50 shadow-lg shadow-primary/30' : ''}`}>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-foreground mb-2">{phase.title}</p>
                  </div>
                </div>

                {/* Date Badge */}
                <div className={`${phase.bgColor} ${phase.borderColor} border rounded-full px-6 py-2 backdrop-blur-sm`}>
                  <p className="text-sm font-bold text-foreground whitespace-nowrap">{phase.date}</p>
                </div>

                {/* Arrow between phases */}
                {index < phases.length - 1 && (
                  <div className="absolute top-16 -right-8 transform">
                    <ArrowRight className="w-12 h-12 text-cyan-400/50" />
                  </div>
                )}

                {/* Curved Arrow Above for certain phases */}
                {(index === 0 || index === 2 || index === 4) && index < phases.length - 1 && (
                  <svg className="absolute -top-16 left-1/2 w-32 h-20" viewBox="0 0 100 50">
                    <path
                      d="M 10 40 Q 50 10, 90 40"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      className="text-cyan-400/30"
                    />
                    <path
                      d="M 90 40 L 85 35 M 90 40 L 85 45"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-cyan-400/30"
                    />
                  </svg>
                )}
              </motion.div>
            ))}
          </motion.div>
          
          {/* Scrollbar for manual control */}
          <div className="mt-4 w-full h-2 bg-slate-700 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-cyan-400 rounded-full"
              animate={{ 
                x: ['0%', '50%', '0%'],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ width: '30%' }}
            />
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
