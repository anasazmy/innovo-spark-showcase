import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";

export const StrategySlide = () => {
  const shortTermItems = [
    {
      title: "Budget Allocation:",
      description: "Invest AED 15M in robotics and technology during 2026."
    },
    {
      title: "Initial Deployment:",
      description: "Introduce one robot of each type for key activities."
    },
    {
      title: "Full Rollout:",
      description: "Complete deployment across all innovo projects by December 2026."
    },
    {
      title: "Partnerships:",
      description: "Engage in collaborations with manufacturers to deliver tailored solutions."
    },
    {
      title: "Continuous Monitoring:",
      description: "Track emerging technologies and integrate updates promptly."
    }
  ];

  const longTermItems = [
    {
      title: "Regional & Global Leadership:",
      description: "Position innovo as a leader in robotics-driven construction."
    },
    {
      title: "Efficiency & Profitability:",
      description: "Reduce subcontractor dependency, minimise manpower, and maximise cost savings."
    },
    {
      title: "Competitive Advantage:",
      description: "Enhance innovo's tender competitiveness through reduced costs and improved productivity."
    },
    {
      title: "Technology Integration:",
      description: "Combine robotics with digital platforms (BIM, AI) for advanced automation."
    },
    {
      title: "Innovation Pipeline:",
      description: "Maintain partnerships and R&D for future-proof solutions."
    }
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-7xl w-full">
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-foreground text-left mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          2.2 Our Strategy
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Short-Term Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">
              Short-Term (Now- Until December 2026)
            </h2>
            <div className="space-y-5">
              {shortTermItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="space-y-1"
                >
                  <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Long-Term Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">
              Long-Term
            </h2>
            <div className="space-y-5">
              {longTermItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="space-y-1"
                >
                  <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
};
