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
      label: "Productivity Increased",
      value: productivityIncrease,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      icon: Clock,
      label: "Time Saving",
      value: timeSaving,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: PoundSterling,
      label: "Cost Saving",
      value: costSaving,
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
                  className="bg-white/20 backdrop-blur-xl rounded-xl p-8 border-2 border-white/30 cursor-pointer shadow-xl"
                >
                  <div className="flex items-center gap-6">
                    <motion.div 
                      className="bg-white/30 backdrop-blur-sm p-4 rounded-full"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className={`w-10 h-10 ${metric.color}`} />
                    </motion.div>
                    <div className="flex-1">
                      <p className="text-foreground/80 text-lg mb-2 font-medium">
                        {metric.label}
                      </p>
                      <motion.p 
                        className={`text-4xl font-bold ${metric.color}`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 + index * 0.2, type: "spring", stiffness: 200 }}
                      >
                        {metric.value}
                      </motion.p>
                      {/* Additional comparison data */}
                      {index === 0 && humanProductivity && robotProductivity && (
                        <div className="mt-3 flex justify-between text-sm text-foreground/70">
                          <span className="flex items-center gap-1.5">
                            <User className="w-5 h-5 text-cyan-500" /> Human: {humanProductivity}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Bot className="w-5 h-5 text-cyan-500" /> Robot: {robotProductivity}
                          </span>
                        </div>
                      )}
                      {index === 1 && humanTimeRate && robotTimeRate && (
                        <div className="mt-3 flex justify-between text-sm text-foreground/70">
                          <span className="flex items-center gap-1.5">
                            <User className="w-5 h-5 text-cyan-500" /> Human: {humanTimeRate}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Bot className="w-5 h-5 text-cyan-500" /> Robot: {robotTimeRate}
                          </span>
                        </div>
                      )}
                      {index === 2 && humanCostRate && robotCostRate && (
                        <div className="mt-3 flex justify-between text-sm text-foreground/70">
                          <span className="flex items-center gap-1.5">
                            <User className="w-5 h-5 text-cyan-500" /> Human: {humanCostRate}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Bot className="w-5 h-5 text-cyan-500" /> Robot: {robotCostRate}
                          </span>
                        </div>
                      )}
                    </div>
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
