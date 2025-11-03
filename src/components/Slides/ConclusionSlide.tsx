import { SlideLayout } from "../Slider/SlideLayout";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, TrendingUp, Zap, Target, Award, Lightbulb, ChevronDown } from "lucide-react";
import { useState } from "react";

export const ConclusionSlide = () => {
  const [expandedBenefit, setExpandedBenefit] = useState<number | null>(null);
  const [expandedRoadmap, setExpandedRoadmap] = useState<number | null>(null);

  const benefits = [
    { 
      icon: TrendingUp, 
      text: "400% Increase in Productivity", 
      gradient: "from-cyan-400 to-blue-500",
      description: "Robots work 5 times faster than manual labor with consistent performance throughout the day, completing 31,200 m² annually versus 6,000 m² with traditional methods."
    },
    { 
      icon: Zap, 
      text: "70% Reduction in Project Timeline", 
      gradient: "from-blue-500 to-purple-500",
      description: "Accelerated project delivery through 24/7 operation capability and elimination of rework, reducing overall construction schedules significantly."
    },
    { 
      icon: Target, 
      text: "99% Precision Accuracy", 
      gradient: "from-purple-500 to-pink-500",
      description: "Advanced sensors and AI-driven control systems ensure millimeter-level precision, eliminating human error and reducing material waste."
    },
    { 
      icon: Award, 
      text: "60% Cost Savings", 
      gradient: "from-pink-500 to-red-500",
      description: "Robot cost per unit is AED 11 versus AED 30 for manual work, generating AED 17 profit per m² with 71% ROI over 3 years."
    }
  ];

  const recommendations = [
    { 
      text: "Begin pilot deployment in Q4 2025", 
      color: "border-cyan-400 bg-cyan-400/10",
      description: "Launch initial pilot projects with 2-3 robots to validate performance, gather data, and refine operational procedures before full-scale deployment."
    },
    { 
      text: "Focus on high-volume, repetitive tasks", 
      color: "border-blue-400 bg-blue-400/10",
      description: "Target floor tiling, plastering, and concrete finishing for maximum ROI where robots excel at repetitive precision work over large areas."
    },
    { 
      text: "Invest in workforce training programs", 
      color: "border-purple-400 bg-purple-400/10",
      description: "Upskill existing workforce to operate, maintain, and supervise robotic systems, ensuring smooth transition and maximizing technology adoption."
    },
    { 
      text: "Monitor and measure ROI continuously", 
      color: "border-pink-400 bg-pink-400/10",
      description: "Track productivity metrics, cost savings, and quality improvements monthly to optimize deployment strategy and demonstrate business value."
    }
  ];

  return (
    <SlideLayout background="dark">
      <div className="max-w-6xl w-full py-8">
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-center mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          Conclusion & Recommendations
        </motion.h1>

        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="inline-block bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400 px-6 py-3 rounded-2xl backdrop-blur-sm">
            <p className="text-base text-cyan-100 leading-relaxed">
              Construction robotics represents a <span className="font-bold text-cyan-400">transformative opportunity</span> to address 
              industry challenges while positioning the organisation as an <span className="font-bold text-cyan-400">innovation leader</span>
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Key Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-6 h-6 text-cyan-400" />
              <h3 className="text-2xl font-bold text-cyan-400">Proven Benefits</h3>
            </div>
            <div className="grid gap-3">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                const isExpanded = expandedBenefit === index;
                return (
                  <motion.div
                    key={index}
                    className={`bg-gradient-to-r ${benefit.gradient} p-[2px] rounded-xl cursor-pointer`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    whileHover={{ y: -2 }}
                    onClick={() => setExpandedBenefit(isExpanded ? null : index)}
                  >
                    <div className="bg-slate-900 rounded-xl overflow-hidden">
                      <div className="p-3 flex items-center gap-3 hover:bg-slate-800 transition-colors">
                        <div className={`bg-gradient-to-br ${benefit.gradient} p-2 rounded-lg`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-white font-semibold text-sm flex-1">{benefit.text}</span>
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="w-4 h-4 text-white" />
                        </motion.div>
                      </div>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-3 pb-3 pt-0">
                              <p className="text-cyan-100 text-xs leading-relaxed bg-slate-800/50 p-3 rounded-lg">
                                {benefit.description}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Strategic Recommendations */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="w-6 h-6 text-cyan-400" />
              <h3 className="text-2xl font-bold text-cyan-400">Strategic Roadmap</h3>
            </div>
            <div className="grid gap-3">
              {recommendations.map((rec, index) => {
                const isExpanded = expandedRoadmap === index;
                return (
                  <motion.div
                    key={index}
                    className={`${rec.color} border-2 rounded-xl backdrop-blur-sm cursor-pointer overflow-hidden`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setExpandedRoadmap(isExpanded ? null : index)}
                  >
                    <div className="p-3">
                      <div className="flex items-center gap-3">
                        <div className="bg-white rounded-full p-1">
                          <CheckCircle2 className="w-4 h-4 text-slate-900" />
                        </div>
                        <span className="text-white font-semibold text-sm flex-1">{rec.text}</span>
                        <motion.div
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="w-4 h-4 text-white" />
                        </motion.div>
                      </div>
                    </div>
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-3 pb-3 pt-0">
                            <p className="text-cyan-100 text-xs leading-relaxed bg-slate-900/50 p-3 rounded-lg">
                              {rec.description}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border-2 border-cyan-400 rounded-2xl p-6 backdrop-blur-sm text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-4 mb-3">
            <div className="h-1 w-16 bg-gradient-to-r from-transparent to-cyan-400 rounded-full" />
            <TrendingUp className="w-8 h-8 text-cyan-400" />
            <div className="h-1 w-16 bg-gradient-to-l from-transparent to-cyan-400 rounded-full" />
          </div>
          <p className="text-xl font-bold text-cyan-100">
            Ready to Transform Construction Excellence
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
};
