import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Gauge, Clock, Target, TrendingUp } from "lucide-react";
import { SlideLayout } from "../Slider/SlideLayout";

interface KPI {
  icon: any;
  value: number;
  suffix: string;
  label: string;
  color: string;
}

const kpis: KPI[] = [
  {
    icon: Gauge,
    value: 400,
    suffix: "%",
    label: "Productivity Increase",
    color: "text-primary",
  },
  {
    icon: Clock,
    value: 70,
    suffix: "%",
    label: "Time Reduction",
    color: "text-accent",
  },
  {
    icon: Target,
    value: 99,
    suffix: "%",
    label: "Precision Accuracy",
    color: "text-primary",
  },
  {
    icon: TrendingUp,
    value: 60,
    suffix: "%",
    label: "Cost Savings",
    color: "text-accent",
  },
];

const CountUp = ({ end, duration = 2000, suffix }: { end: number; duration?: number; suffix: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

export const KPISlide = () => {
  return (
    <SlideLayout background="gradient">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-center mb-4"
        >
          Operational Improvements
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-muted-foreground text-center mb-16"
        >
          Quantifiable Performance Gains from Robotics
        </motion.p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.15 }}
                className="bg-card border border-border rounded-lg p-8 text-center hover:shadow-xl hover:shadow-primary/10 transition-shadow"
              >
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6 ${kpi.color}`}
                >
                  <Icon className="w-8 h-8" />
                </motion.div>
                <div className={`text-5xl md:text-6xl font-bold mb-4 neon-text ${kpi.color}`}>
                  <CountUp end={kpi.value} suffix={kpi.suffix} />
                </div>
                <p className="text-muted-foreground text-lg font-medium">
                  {kpi.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
};
