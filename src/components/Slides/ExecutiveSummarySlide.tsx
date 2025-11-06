import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
export const ExecutiveSummarySlide = () => {
  return <SlideLayout background="aqua">
      <div className="max-w-6xl space-y-12">
        <motion.h1 className="text-6xl font-semibold text-[#122023] text-center mb-16" initial={{
        opacity: 0,
        y: -50
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8
      }}>1. Executive Summary</motion.h1>

        <motion.div className="grid grid-cols-3 gap-8" initial="hidden" whileInView="visible" viewport={{
        once: true,
        amount: 0.3
      }} variants={{
        visible: {
          transition: {
            staggerChildren: 0.15
          }
        }
      }}>
          <motion.div className="bg-card p-8 rounded-lg shadow-lg border border-border hover:shadow-2xl transition-all duration-300" variants={{
          hidden: {
            opacity: 0,
            y: 30
          },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.5,
              ease: "easeOut"
            }
          }
        }} whileHover={{
          y: -5,
          scale: 1.02
        }} style={{
          willChange: "transform, opacity"
        }}>
            <motion.div initial={{
            scale: 0
          }} animate={{
            scale: 1
          }} transition={{
            duration: 0.5,
            delay: 0.3
          }} className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-[#122023]/10">
                <svg className="w-8 h-8 text-[#122023]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
            </motion.div>
            <h3 className="text-xl font-semibold text-[#122023] mb-4 text-center">Vision</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Transform innovo Group's construction operations through strategic adoption of robotics,
              positioning the company as an industry leader in innovation and efficiency.
            </p>
          </motion.div>

          <motion.div className="bg-card p-8 rounded-lg shadow-lg border border-border hover:shadow-2xl transition-all duration-300" variants={{
          hidden: {
            opacity: 0,
            y: 30
          },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.5,
              ease: "easeOut"
            }
          }
        }} whileHover={{
          y: -5,
          scale: 1.02
        }} style={{
          willChange: "transform, opacity"
        }}>
            <motion.div initial={{
            scale: 0
          }} animate={{
            scale: 1
          }} transition={{
            duration: 0.5,
            delay: 0.4
          }} className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-[#122023]/10">
                <svg className="w-8 h-8 text-[#122023]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </motion.div>
            <h3 className="text-xl font-semibold text-[#122023] mb-4 text-center">Strategic Rationale</h3>
            <ul className="text-muted-foreground space-y-2 text-xs">
              <li>• Enable significant resource utilisation reductions</li>
              <li>• Minimise dependency on subcontractors</li>
              <li>• Unlock new profit opportunities</li>
              <li>• Streamline core construction processes</li>
            </ul>
          </motion.div>

          <motion.div className="bg-card p-8 rounded-lg shadow-lg border border-border hover:shadow-2xl transition-all duration-300" variants={{
          hidden: {
            opacity: 0,
            y: 30
          },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.5,
              ease: "easeOut"
            }
          }
        }} whileHover={{
          y: -5,
          scale: 1.02
        }} style={{
          willChange: "transform, opacity"
        }}>
            <motion.div initial={{
            scale: 0
          }} animate={{
            scale: 1
          }} transition={{
            duration: 0.5,
            delay: 0.5
          }} className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-[#122023]/10">
                <svg className="w-8 h-8 text-[#122023]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
            </motion.div>
            <h3 className="text-xl font-semibold text-[#122023] mb-4 text-center">Pilot Success</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Floor paving robot has been piloted at Saadiyat Lagoons and St Regis Residence, demonstrated measurable gains in productivity, cost savings, and quality
            </p>
          </motion.div>
        </motion.div>

        <motion.div className="grid grid-cols-3 gap-8 mt-12" initial="hidden" whileInView="visible" viewport={{
        once: true,
        amount: 0.3
      }} variants={{
        visible: {
          transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3
          }
        }
      }}>
          <motion.div className="bg-card p-8 rounded-lg shadow-lg border border-border hover:shadow-2xl transition-all duration-300" variants={{
          hidden: {
            opacity: 0,
            y: 30
          },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.5,
              ease: "easeOut"
            }
          }
        }} whileHover={{
          y: -5,
          scale: 1.02
        }} style={{
          willChange: "transform, opacity"
        }}>
            <motion.div initial={{
            scale: 0
          }} animate={{
            scale: 1
          }} transition={{
            duration: 0.5,
            delay: 0.6
          }} className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-[#122023]/10">
                <svg className="w-8 h-8 text-[#122023]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
            </motion.div>
            <h3 className="text-xl font-semibold text-[#122023] mb-4 text-center">Phased Roadmap</h3>
            <ul className="text-muted-foreground space-y-2 text-xs">
              <li>• <strong>Phase I (Until Dec 2026):</strong> Piloting, assessment, and placing order.</li>
              <li>• <strong>Phase II (Nov 2025 onward):</strong> Eyes on new emerging technologies, partnerships with manufacturers, tailored-to-purpose robots.</li>
            </ul>
          </motion.div>

          <motion.div className="bg-card p-8 rounded-lg shadow-lg border border-border hover:shadow-2xl transition-all duration-300" variants={{
          hidden: {
            opacity: 0,
            y: 30
          },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.5,
              ease: "easeOut"
            }
          }
        }} whileHover={{
          y: -5,
          scale: 1.02
        }} style={{
          willChange: "transform, opacity"
        }}>
            <motion.div initial={{
            scale: 0
          }} animate={{
            scale: 1
          }} transition={{
            duration: 0.5,
            delay: 0.7
          }} className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-[#122023]/10">
                <svg className="w-8 h-8 text-[#122023]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </motion.div>
            <h3 className="text-xl font-semibold text-[#122023] mb-4 text-center">Business Case</h3>
            <ul className="text-muted-foreground space-y-2 text-xs">
              <li>• <strong>Resource Savings:</strong> Reduce labour</li>
              <li>• <strong>Cost Advantage:</strong> Lower costs to strengthen bid competitiveness.</li>
              <li>• <strong>High ROI:</strong> Fast payback and positive cash flow.</li>
              <li>• <strong>Higher Productivity & Quality</strong></li>
            </ul>
          </motion.div>

          <motion.div className="bg-card p-8 rounded-lg shadow-lg border border-border hover:shadow-2xl transition-all duration-300" variants={{
          hidden: {
            opacity: 0,
            y: 30
          },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.5,
              ease: "easeOut"
            }
          }
        }} whileHover={{
          y: -5,
          scale: 1.02
        }} style={{
          willChange: "transform, opacity"
        }}>
            <motion.div initial={{
            scale: 0
          }} animate={{
            scale: 1
          }} transition={{
            duration: 0.5,
            delay: 0.8
          }} className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-[#122023]/10">
                <svg className="w-8 h-8 text-[#122023]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
            </motion.div>
            <h3 className="text-xl font-semibold text-[#122023] mb-4 text-center">Call to Action</h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              Board endorsement is sought to invest in scaling robotics adoption, ensuring innovo's continued leadership and competitiveness.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </SlideLayout>;
};