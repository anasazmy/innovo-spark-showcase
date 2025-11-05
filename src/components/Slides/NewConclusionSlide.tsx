import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import ghafWoodsImage from "@/assets/ghaf-woods-lacina-eoi.jpg";
import { CheckCircle2, Target } from "lucide-react";

export const NewConclusionSlide = () => {
  const benefits = [
    "Increased productivity and operational efficiency",
    "High ROI with positive cash flow",
    "Enhanced precision and consistent work quality",
    "Leading a competitive edge in a technology-driven industry",
    "Reduced dependency on subcontractors",
    "Stronger bid positioning through lower installation costs",
    "Opportunity to partner with innovative robotics firms"
  ];

  const recommendations = [
    "Risks are proactively reassessed and mitigated",
    "Continuous exploration for emerging technology globally",
    "Strong contractual guarantees are secured from the supplier"
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-7xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center mb-8 text-primary"
        >
          Conclusion & Recommendations
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Left Column - Benefits and Recommendations */}
          <div className="space-y-6">
            {/* Key Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-6"
            >
              <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6" />
                Key Benefits
              </h3>
              <ul className="space-y-2">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground text-base font-semibold">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Recommendations */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-6"
            >
              <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-3">
                <Target className="w-6 h-6" />
                Recommendation
              </h3>
              <ul className="space-y-2">
                {recommendations.map((recommendation, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-2"
                  >
                    <Target className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground text-base font-semibold">{recommendation}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="h-full"
          >
            <img
              src={ghafWoodsImage}
              alt="Ghaf Woods Project"
              className="w-full h-full object-cover rounded-2xl shadow-lg max-h-[500px]"
            />
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
};
