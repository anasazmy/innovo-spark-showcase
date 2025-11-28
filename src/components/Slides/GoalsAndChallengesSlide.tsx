import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { Users, TrendingUp, Award, AlertTriangle, PoundSterling, ThumbsDown, Rocket } from "lucide-react";
import innovoBrandLogo from "@/assets/innovo-brand-logo.png";
import slateCircles from "@/assets/circles-slate.png";

export const GoalsAndChallengesSlide = () => {
  const goals = [
    {
      icon: Rocket,
      title: "Lead UAE construction innovation",
    },
    {
      icon: Users,
      title: "Less Dependency on Subcontractors",
    },
    {
      icon: TrendingUp,
      title: "High Productivity",
    },
    {
      icon: Award,
      title: "High Quality Of Work",
    },
    {
      icon: PoundSterling,
      title: "Generate Profit",
    }
  ];

  const challenges = [
    {
      icon: Users,
      title: "Skilled Labour Shortage In the UAE",
    },
    {
      icon: TrendingUp,
      title: "Subcontractors' Price Escalation",
    },
    {
      icon: ThumbsDown,
      title: "Poor Workmanship Creating Quality Issues",
    }
  ];

  return (
    <div className="relative w-full h-full overflow-hidden bg-white">
      {/* Brand Circles Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={slateCircles}
          alt=""
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[35%] h-auto opacity-[0.15]"
        />
      </div>

      {/* Logo */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 z-10">
        <img
          src={innovoBrandLogo}
          alt="Innovo"
          className="h-10 md:h-14 w-auto"
        />
      </div>

      {/* Content */}
      <div className="w-full h-full flex flex-col items-center justify-center px-4 py-16 md:px-8 md:py-20 lg:px-12 relative z-10">
        <div className="max-w-7xl w-full">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-foreground text-left mb-12"
          >
            Strategic Goals & Key Challenges
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Goals Section */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
              style={{ willChange: "transform, opacity" }}
              className="bg-gradient-to-br from-[#157a6e]/10 to-[#9EF3EE]/20 p-8 rounded-2xl shadow-lg border-2 border-[#157a6e]/30 hover:shadow-2xl transition-shadow duration-300"
            >
              <h3 className="text-3xl font-bold text-[#157a6e] mb-8">Goals</h3>
              <div className="space-y-6">
                {goals.map((goal, index) => {
                  const Icon = goal.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <div className="flex-shrink-0">
                        <Icon className="w-8 h-8 text-[#157a6e]" />
                      </div>
                      <p className="text-foreground text-lg">{goal.title}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Challenges Section */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -5, scale: 1.02 }}
              style={{ willChange: "transform, opacity" }}
              className="bg-gradient-to-br from-[#122023]/10 to-slate-200/30 p-8 rounded-2xl shadow-lg border-2 border-[#122023]/30 hover:shadow-2xl transition-shadow duration-300"
            >
              <h3 className="text-3xl font-bold text-[#122023] mb-8">Challenges</h3>
              <div className="space-y-6">
                {challenges.map((challenge, index) => {
                  const Icon = challenge.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-4"
                    >
                      <div className="flex-shrink-0">
                        <Icon className="w-8 h-8 text-[#122023]" />
                      </div>
                      <p className="text-foreground text-lg">{challenge.title}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
