import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";

export const StrategySlide = () => {
  return (
    <SlideLayout background="gradient">
      <div className="max-w-6xl space-y-12">
        <motion.h1
          className="text-6xl font-bold text-foreground text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Our Strategy
        </motion.h1>

        <motion.div
          className="bg-card p-8 rounded-lg shadow-lg border border-primary hover:shadow-2xl transition-all duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{ y: -5, scale: 1.01 }}
          style={{ willChange: "transform, opacity" }}
        >
          <h2 className="text-3xl font-semibold text-primary mb-6">Short-Term (Now–June 2026)</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <div>
                  <strong className="text-foreground">Budget Allocation:</strong>
                  <p className="text-muted-foreground text-sm">Invest AED 15M in robotics and technology during 2026</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <div>
                  <strong className="text-foreground">Initial Deployment:</strong>
                  <p className="text-muted-foreground text-sm">Introduce one robot of each type for key activities</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <div>
                  <strong className="text-foreground">Full Rollout:</strong>
                  <p className="text-muted-foreground text-sm">Complete deployment across all innovo projects by June 2026</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-primary font-bold">•</span>
                <div>
                  <strong className="text-foreground">Partnerships:</strong>
                  <p className="text-muted-foreground text-sm">Engage in collaborations with manufacturers for tailored solutions</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="bg-card p-8 rounded-lg shadow-lg border border-accent hover:shadow-2xl transition-all duration-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          whileHover={{ y: -5, scale: 1.01 }}
          style={{ willChange: "transform, opacity" }}
        >
          <h2 className="text-3xl font-semibold text-accent mb-6">Long-Term</h2>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <div>
                  <strong className="text-foreground">Regional & Global Leadership:</strong>
                  <p className="text-muted-foreground text-sm">Position innovo as a leader in robotics-driven construction</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <div>
                  <strong className="text-foreground">Efficiency & Profitability:</strong>
                  <p className="text-muted-foreground text-sm">Reduce dependency, minimise manpower, maximise cost savings</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <div>
                  <strong className="text-foreground">Technology Integration:</strong>
                  <p className="text-muted-foreground text-sm">Combine robotics with BIM and AI for advanced automation</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <div>
                  <strong className="text-foreground">Innovation Pipeline:</strong>
                  <p className="text-muted-foreground text-sm">Maintain partnerships and R&D for future-proof solutions</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
};
