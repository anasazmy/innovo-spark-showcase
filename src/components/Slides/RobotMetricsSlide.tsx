import { motion } from "framer-motion";
import { SlideLayout } from "../Slider/SlideLayout";
import { useEffect, useRef } from "react";
import { TrendingUp, Clock, PoundSterling, User, Bot } from "lucide-react";

interface RobotMetricsSlideProps {
  title: string;
  videoUrl: string;
  productivityIncrease: string;
  timeSaving: string;
  costSaving: string;
  humanProductivity?: string;
  robotProductivity?: string;
  humanTimeRate?: string;
  robotTimeRate?: string;
  humanCostRate?: string;
  robotCostRate?: string;
}

export const RobotMetricsSlide = ({
  title,
  videoUrl,
  productivityIncrease,
  timeSaving,
  costSaving,
  humanProductivity,
  robotProductivity,
  humanTimeRate,
  robotTimeRate,
  humanCostRate,
  robotCostRate,
}: RobotMetricsSlideProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay prevented
      });
    }
  }, []);

  const metrics = [
    {
      icon: TrendingUp,
      label: "Productivity",
      value: productivityIncrease,
      arrow: "↑",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      icon: Clock,
      label: "Time",
      value: timeSaving,
      arrow: "↓",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: PoundSterling,
      label: "Cost",
      value: costSaving,
      arrow: "↓",
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-7xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-foreground text-center mb-8"
        >
          {title}
        </motion.h2>

        <div className="grid md:grid-cols-[2.5fr_1fr] gap-8 items-center">
          {/* Video */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full aspect-video rounded-lg overflow-hidden shadow-2xl"
          >
            <video
              ref={videoRef}
              src={videoUrl}
              autoPlay
              controls
              loop
              muted={false}
              playsInline
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: 0.6 + index * 0.2,
                    ease: [0.43, 0.13, 0.23, 0.96]
                  }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    transition: { duration: 0.2 }
                  }}
                  className="bg-white/20 backdrop-blur-xl rounded-xl p-4 border-2 border-white/30 cursor-pointer shadow-xl"
                >
                  {/* Centered Title with icon */}
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <motion.div 
                      className="bg-white/30 backdrop-blur-sm p-3 rounded-full"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="w-6 h-6 text-black" />
                    </motion.div>
                    <p className="text-black text-xl font-bold whitespace-nowrap">
                      {metric.label}
                    </p>
                  </div>
                  
                  {/* Bottom row: Arrow + Value on left, Human/Robot comparison on right - all in one line */}
                  <div className="flex items-center justify-between gap-3">
                    {/* Left: Arrow and value */}
                    <div className="flex items-center gap-2 shrink-0">
                      <motion.span 
                        className={`text-2xl font-bold ${metric.color}`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 + index * 0.2, type: "spring", stiffness: 200 }}
                      >
                        {metric.arrow}
                      </motion.span>
                      <motion.p 
                        className={`text-2xl font-bold ${metric.color}`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 + index * 0.2, type: "spring", stiffness: 200 }}
                      >
                        {metric.value.replace("Times", "X")}
                      </motion.p>
                    </div>

                    {/* Right: Human and Robot comparison - icons above text */}
                    {index === 0 && humanProductivity && robotProductivity && (
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="flex flex-col items-center gap-1">
                          <User className="w-8 h-8 text-cyan-500" />
                          <span className="text-sm text-foreground/70 font-medium whitespace-nowrap">{humanProductivity}</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <Bot className="w-8 h-8 text-cyan-500" />
                          <span className="text-sm text-foreground/70 font-medium whitespace-nowrap">{robotProductivity}</span>
                        </div>
                      </div>
                    )}
                    {index === 1 && humanTimeRate && robotTimeRate && (
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="flex flex-col items-center gap-1">
                          <User className="w-8 h-8 text-cyan-500" />
                          <span className="text-sm text-foreground/70 font-medium whitespace-nowrap">{humanTimeRate}</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <Bot className="w-8 h-8 text-cyan-500" />
                          <span className="text-sm text-foreground/70 font-medium whitespace-nowrap">{robotTimeRate}</span>
                        </div>
                      </div>
                    )}
                    {index === 2 && humanCostRate && robotCostRate && (
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="flex flex-col items-center gap-1">
                          <User className="w-8 h-8 text-cyan-500" />
                          <span className="text-sm text-foreground/70 font-medium whitespace-nowrap">{humanCostRate}</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <Bot className="w-8 h-8 text-cyan-500" />
                          <span className="text-sm text-foreground/70 font-medium whitespace-nowrap">{robotCostRate}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
};
