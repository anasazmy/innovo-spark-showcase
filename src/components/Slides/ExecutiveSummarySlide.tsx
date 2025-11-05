import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";

export const ExecutiveSummarySlide = () => {
  return (
    <SlideLayout background="aqua">
      <div className="max-w-6xl space-y-12">
        <motion.h1
          className="text-6xl font-semibold text-[#122023] text-center mb-16"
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
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex justify-center mb-4"
            >
              <div className="p-4 rounded-full bg-primary/10">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
            </motion.div>
            <h3 className="text-xl font-semibold text-primary mb-4 text-center">Vision</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Transform Innovo Group's construction operations through strategic adoption of robotics,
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
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex justify-center mb-4"
            >
              <div className="p-4 rounded-full bg-primary/10">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </motion.div>
            <h3 className="text-xl font-semibold text-primary mb-4 text-center">Strategic Rationale</h3>
            <ul className="text-muted-foreground space-y-2 text-xs">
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
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex justify-center mb-4"
            >
              <div className="p-4 rounded-full bg-primary/10">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
            </motion.div>
            <h3 className="text-xl font-semibold text-primary mb-4 text-center">Pilot Success</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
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
