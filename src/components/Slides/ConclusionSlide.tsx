import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { CheckCircle2, RefreshCw, AlertCircle } from "lucide-react";

export const ConclusionSlide = () => {
  const keyBenefits = [
    "Increased productivity and operational efficiency",
    "High ROI (141.2%) with positive cash flow",
    "Enhanced precision and consistent work quality",
    "Competitive edge in a technology-driven industry",
    "Reduced dependency on subcontractors",
    "Stronger bid positioning through lower installation costs",
    "Opportunity to partner with innovative robotics firms"
  ];

  const recommendations = [
    "Risks are proactively mitigated",
    "Start Small (Pilot Or 1 Robot)",
    "Strong contractual guarantees are secured from the supplier"
  ];

  return (
    <SlideLayout background="dark">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold text-center mb-12 text-cyan-400"
        >
          Conclusion
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Key Benefits Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card/30 backdrop-blur-sm border border-green-500/30 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-500" />
              <h3 className="text-2xl font-bold text-green-500">Key Benefits:</h3>
            </div>
            <ul className="space-y-3">
              {keyBenefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="text-green-500 mt-1">➤</span>
                  <span className="text-foreground leading-relaxed">{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Recommendation Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-card/30 backdrop-blur-sm border border-cyan-400/30 rounded-2xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <RefreshCw className="w-10 h-10 text-cyan-400" />
              <h3 className="text-2xl font-bold text-cyan-400">Recommendation:</h3>
            </div>
            <p className="text-foreground text-lg mb-6 font-semibold">
              The project is advisable if:
            </p>
            <ul className="space-y-4">
              {recommendations.map((rec, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <span className="text-cyan-400 mt-1">➤</span>
                  <span className="text-foreground leading-relaxed text-lg">{rec}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-6 py-3">
            <AlertCircle className="w-5 h-5 text-primary" />
            <p className="text-foreground font-semibold">
              Strategic adoption of robotics positions us for long-term success
            </p>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
};
