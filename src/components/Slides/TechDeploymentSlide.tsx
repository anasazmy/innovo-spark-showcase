import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { TrendingUp, Clock, DollarSign } from "lucide-react";

export const TechDeploymentSlide = () => {
  return (
    <SlideLayout background="white">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-semibold text-center mb-8 text-[#122023]"
        >
          Wall Plaster Robot Performance
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Table */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card/30 backdrop-blur-sm border border-primary/30 rounded-xl overflow-hidden"
          >
            <table className="w-full">
              <thead>
                <tr className="bg-primary/10">
                  <th className="p-3 text-left text-foreground font-semibold"></th>
                  <th className="p-3 text-center text-foreground font-semibold">Robot</th>
                  <th className="p-3 text-center text-foreground font-semibold">Human</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border">
                  <td className="p-3 font-semibold text-foreground">Headcount</td>
                  <td className="p-3 text-center text-foreground text-sm">1 operator + 1 Masons + 1 helper</td>
                  <td className="p-3 text-center text-foreground text-sm">1 Masons + 1 helper</td>
                </tr>
                <tr className="border-t border-border bg-muted/5">
                  <td className="p-3 font-semibold text-foreground">Productivity</td>
                  <td className="p-3 text-center text-foreground text-sm">12 m²/hr = 96 m²/day</td>
                  <td className="p-3 text-center text-foreground text-sm">2.5 m²/hr = 20 m²/day</td>
                </tr>
                <tr className="border-t border-border">
                  <td className="p-3 font-semibold text-foreground">Cost</td>
                  <td className="p-3 text-center text-foreground text-sm">11 AED/m²</td>
                  <td className="p-3 text-center text-foreground text-sm">30 AED/m²</td>
                </tr>
              </tbody>
            </table>
          </motion.div>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-emerald-500/10 rounded-xl p-5 border-2 border-emerald-500/20"
            >
              <div className="flex items-center gap-4">
                <div className="bg-emerald-500/10 p-3 rounded-full">
                  <TrendingUp className="w-8 h-8 text-emerald-500" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Productivity Increased</p>
                  <p className="text-3xl font-bold text-emerald-500">4.8 Times</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-blue-500/10 rounded-xl p-5 border-2 border-blue-500/20"
            >
              <div className="flex items-center gap-4">
                <div className="bg-blue-500/10 p-3 rounded-full">
                  <Clock className="w-8 h-8 text-blue-500" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Time Saving</p>
                  <p className="text-3xl font-bold text-blue-500">79%</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="bg-amber-500/10 rounded-xl p-5 border-2 border-amber-500/20"
            >
              <div className="flex items-center gap-4">
                <div className="bg-amber-500/10 p-3 rounded-full">
                  <DollarSign className="w-8 h-8 text-amber-500" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm mb-1">Cost Saving</p>
                  <p className="text-3xl font-bold text-amber-500">63%</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
};
