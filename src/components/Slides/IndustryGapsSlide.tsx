import { motion } from "framer-motion";
import { Users, TrendingUp, AlertTriangle } from "lucide-react";
import { SlideLayout } from "../Slider/SlideLayout";
import { useEffect, useRef } from "react";

const challenges = [
  {
    icon: Users,
    title: "Labour Shortages",
    description: "Critical skill gaps threatening project timelines",
  },
  {
    icon: TrendingUp,
    title: "Cost Pressures",
    description: "Rising material and labour costs impacting margins",
  },
  {
    icon: AlertTriangle,
    title: "Quality Control",
    description: "Inconsistent execution leading to rework and delays",
  },
];

export const IndustryGapsSlide = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay prevented
      });
    }
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background Video with Overlay */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-30"
        src="https://res.cloudinary.com/debbvreyw/video/upload/v1761822676/Innovo_II_banb13.mp4"
      />
      <div className="absolute inset-0 bg-black/70" />
      
      <SlideLayout background="aqua" showCircles={false}>
        <div className="max-w-6xl w-full relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-center mb-4"
        >
          Global Construction Industry
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl md:text-3xl text-primary text-center mb-16"
        >
          Critical Productivity Gaps
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {challenges.map((challenge, index) => {
            const Icon = challenge.icon;
            return (
              <motion.div
                key={challenge.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                className="bg-white backdrop-blur-sm border border-primary/20 rounded-lg p-8 text-center hover:border-primary/50 transition-colors"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3,
                  }}
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6"
                >
                  <Icon className="w-10 h-10 text-primary" />
                </motion.div>
                <h3 className="text-2xl font-bold text-[#9EF3EE] mb-4">
                  {challenge.title}
                </h3>
                <p className="text-[#122023] text-lg">
                  {challenge.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideLayout>
    </div>
  );
};
