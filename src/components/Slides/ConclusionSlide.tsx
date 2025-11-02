import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Zap, Target, Award, Lightbulb } from "lucide-react";
import innovoLogo from "@/assets/innovo-logo-negative.png";

export const ConclusionSlide = () => {
  const benefits = [
    { icon: TrendingUp, text: "400% Increase in Productivity", gradient: "from-cyan-400 to-blue-500" },
    { icon: Zap, text: "70% Reduction in Project Timeline", gradient: "from-blue-500 to-purple-500" },
    { icon: Target, text: "99% Precision Accuracy", gradient: "from-purple-500 to-pink-500" },
    { icon: Award, text: "60% Cost Savings", gradient: "from-pink-500 to-red-500" }
  ];

  const recommendations = [
    { text: "Begin pilot deployment in Q4 2025", color: "border-cyan-400 bg-cyan-400/10" },
    { text: "Focus on high-volume, repetitive tasks", color: "border-blue-400 bg-blue-400/10" },
    { text: "Invest in workforce training programs", color: "border-purple-400 bg-purple-400/10" },
    { text: "Monitor and measure ROI continuously", color: "border-pink-400 bg-pink-400/10" }
  ];

  return (
    <SlideLayout background="dark">
      <div className="max-w-7xl w-full">
        <motion.div
          className="flex items-center justify-center gap-6 mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <img src={innovoLogo} alt="Innovo" className="h-12" />
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Conclusion & Recommendations
          </h1>
        </motion.div>

        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="inline-block bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400 px-8 py-4 rounded-2xl backdrop-blur-sm">
            <p className="text-xl text-cyan-100 leading-relaxed">
              Construction robotics represents a <span className="font-bold text-cyan-400">transformative opportunity</span> to address 
              industry challenges while positioning the organisation as an <span className="font-bold text-cyan-400">innovation leader</span> in 
              the regional construction sector.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Key Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-8 h-8 text-cyan-400" />
              <h3 className="text-3xl font-bold text-cyan-400">Proven Benefits</h3>
            </div>
            <div className="grid gap-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div
                    key={index}
                    className={`bg-gradient-to-r ${benefit.gradient} p-[2px] rounded-xl`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                  >
                    <div className="bg-slate-900 rounded-xl p-4 flex items-center gap-4 hover:bg-slate-800 transition-colors">
                      <div className={`bg-gradient-to-br ${benefit.gradient} p-3 rounded-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-white font-semibold text-lg">{benefit.text}</span>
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
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="w-8 h-8 text-cyan-400" />
              <h3 className="text-3xl font-bold text-cyan-400">Strategic Roadmap</h3>
            </div>
            <div className="grid gap-4">
              {recommendations.map((rec, index) => (
                <motion.div
                  key={index}
                  className={`${rec.color} border-2 rounded-xl p-4 backdrop-blur-sm hover:scale-105 transition-transform`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-white rounded-full p-1">
                      <CheckCircle2 className="w-5 h-5 text-slate-900" />
                    </div>
                    <span className="text-white font-semibold">{rec.text}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 border-2 border-cyan-400 rounded-2xl p-8 backdrop-blur-sm text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-1 w-20 bg-gradient-to-r from-transparent to-cyan-400 rounded-full" />
            <TrendingUp className="w-10 h-10 text-cyan-400" />
            <div className="h-1 w-20 bg-gradient-to-l from-transparent to-cyan-400 rounded-full" />
          </div>
          <p className="text-2xl font-bold text-cyan-100">
            Ready to Transform Construction Excellence
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
};
