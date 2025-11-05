import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import ghafImage from "@/assets/ghaf-woods-lacina-eoi.jpg";
import {
  TrendingUp,
  DollarSign,
  Target,
  Award,
  Users,
  BarChart,
  Building,
  Shield,
  Search,
  FileCheck,
} from "lucide-react";

export const NewConclusionSlide = () => {
  const benefits = [
    { icon: TrendingUp, text: "Increased productivity and operational efficiency" },
    { icon: DollarSign, text: "High ROI with positive cash flow" },
    { icon: Target, text: "Enhanced precision and consistent work quality" },
    { icon: Award, text: "Leading a competitive edge in a technology-driven industry" },
    { icon: Users, text: "Reduced dependency on subcontractors" },
    { icon: BarChart, text: "Stronger bid positioning through lower installation costs" },
    { icon: Building, text: "Opportunity to partner with innovative robotics firms" },
  ];

  const recommendations = [
    { icon: Shield, text: "Risks are proactively reassessed and mitigated." },
    { icon: Search, text: "Continuous exploration for emerging technology globally" },
    { icon: FileCheck, text: "Strong contractual guarantees are secured from the supplier" },
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-7xl w-full">
        <motion.h1
          className="text-5xl md:text-6xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-gradient-to-r from-primary via-cyan-400 to-primary bg-clip-text text-transparent">
            Conclusion & Recommendations
          </span>
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column: Content */}
          <div className="space-y-8">
            {/* Key Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-primary mb-4">Key Benefits:</h2>
              <div className="space-y-3">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 + index * 0.05 }}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <Icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-muted-foreground">{benefit.text}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>

            {/* Recommendations */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-primary mb-4">Recommendation:</h2>
              <div className="space-y-3">
                {recommendations.map((rec, index) => {
                  const Icon = rec.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <Icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-muted-foreground">{rec.text}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center justify-center"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl max-w-lg w-full">
              <img
                src={ghafImage}
                alt="Ghaf Woods Project"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
};
