import { motion } from "framer-motion";
import { SlideLayout } from "../Slider/SlideLayout";
import { useEffect, useRef } from "react";
import { TrendingUp, Clock, PoundSterling } from "lucide-react";

interface RobotMetricsSlideProps {
  title: string;
  videoUrl: string;
  productivityIncrease: string;
  timeSaving: string;
  costSaving: string;
}

export const RobotMetricsSlide = ({
  title,
  videoUrl,
  productivityIncrease,
  timeSaving,
  costSaving,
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
              controls
              loop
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
                  className={`${metric.bgColor} rounded-xl p-6 border-2 border-${metric.color.replace('text-', '')}/20 cursor-pointer`}
                >
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className={`${metric.bgColor} p-3 rounded-full`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className={`w-8 h-8 ${metric.color}`} />
                    </motion.div>
                    <div>
                      <p className="text-muted-foreground text-sm mb-1">
                        {metric.label}
                      </p>
                      <motion.p 
                        className={`text-3xl font-bold ${metric.color}`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 + index * 0.2, type: "spring", stiffness: 200 }}
                      >
                        {metric.value}
                      </motion.p>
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
