import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";

export const ExecutiveSummarySlide = () => {
  return (
    <SlideLayout background="gradient">
      <div className="max-w-6xl space-y-12">
        <motion.h1
          className="text-6xl font-bold text-foreground text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Executive Summary
        </motion.h1>

        <motion.div 
          className="grid grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
        >
          <motion.div
            className="bg-card p-8 rounded-lg shadow-lg border border-border hover:shadow-2xl transition-all duration-300"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
            }}
            whileHover={{ y: -5, scale: 1.02 }}
            style={{ willChange: "transform, opacity" }}
          >
            <h3 className="text-xl font-semibold text-primary mb-4">Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              Transform innovo Group's construction operations through strategic adoption of robotics,
              positioning the company as an industry leader in innovation and efficiency.
            </p>
          </motion.div>

          <motion.div
            className="bg-card p-8 rounded-lg shadow-lg border border-border hover:shadow-2xl transition-all duration-300"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
            }}
            whileHover={{ y: -5, scale: 1.02 }}
            style={{ willChange: "transform, opacity" }}
          >
            <h3 className="text-xl font-semibold text-primary mb-4">Strategic Rationale</h3>
            <ul className="text-muted-foreground space-y-2 text-sm">
              <li>• Enable significant resource utilisation reductions</li>
              <li>• Minimise dependency on subcontractors</li>
              <li>• Unlock new profit opportunities</li>
              <li>• Streamline core construction processes</li>
            </ul>
          </motion.div>

          <motion.div
            className="bg-card p-8 rounded-lg shadow-lg border border-border hover:shadow-2xl transition-all duration-300"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
            }}
            whileHover={{ y: -5, scale: 1.02 }}
            style={{ willChange: "transform, opacity" }}
          >
            <h3 className="text-xl font-semibold text-primary mb-4">Pilot Success</h3>
            <p className="text-muted-foreground leading-relaxed">
              Floor paving robot piloted at Saadiyat Lagoons and St. Regis Residence—
              demonstrated measurable gains in productivity, cost savings, and quality.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-8 mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-lg font-semibold text-primary mb-3">Phased Roadmap</h3>
            <p className="text-sm text-muted-foreground mb-2">
              <strong>Phase I (Until June 2026):</strong> Implement proven robotics on priority projects
            </p>
            <p className="text-sm text-muted-foreground">
              <strong>Phase II (From July 2026):</strong> Monitor emerging technologies and establish
              manufacturer partnerships
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <h3 className="text-lg font-semibold text-primary mb-3">Business Case</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• 10% resource saving where robots deployed</li>
              <li>• 18–24 months payback period</li>
              <li>• Positive impact on profit margins</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
};
