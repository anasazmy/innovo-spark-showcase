import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle, Target, Shield } from "lucide-react";

export const SWOTSlide = () => {
  return (
    <SlideLayout background="light">
      <div className="max-w-7xl">
        <motion.h1
          className="text-6xl font-bold text-foreground text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          SWOT Analysis
        </motion.h1>

        <div className="grid grid-cols-2 gap-8">
          {/* Strengths */}
          <motion.div
            className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950 dark:to-emerald-900 p-6 rounded-xl border-2 border-emerald-500"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-8 h-8 text-emerald-600" />
              <h3 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">Strengths</h3>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li>• innovo vision for technology-driven built environment</li>
              <li>• Strong financial stability</li>
              <li>• Quality commitment</li>
              <li>• Robust project backlog and pipeline</li>
              <li>• Experienced workforce</li>
            </ul>
          </motion.div>

          {/* Weaknesses */}
          <motion.div
            className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950 dark:to-amber-900 p-6 rounded-xl border-2 border-amber-500"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-8 h-8 text-amber-600" />
              <h3 className="text-2xl font-bold text-amber-700 dark:text-amber-400">Weaknesses</h3>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li>• Performance assumptions exclude breakdowns/disputes</li>
              <li>• Requires skilled personnel for operation/maintenance</li>
              <li>• Potential resistance from traditional workforce</li>
              <li>• Limited versatility in complex/dynamic tasks</li>
            </ul>
          </motion.div>

          {/* Opportunities */}
          <motion.div
            className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 p-6 rounded-xl border-2 border-blue-500"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-blue-700 dark:text-blue-400">Opportunities</h3>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li>• Competitive advantage in technology-driven industry</li>
              <li>• Less dependency on subcontractors</li>
              <li>• R&D partnerships with robotics firms</li>
              <li>• Competitive edge in bids through cost reduction</li>
              <li>• High ROI & positive cash flow</li>
              <li>• Higher productivity and quality</li>
            </ul>
          </motion.div>

          {/* Threats */}
          <motion.div
            className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 p-6 rounded-xl border-2 border-red-500"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-red-600" />
              <h3 className="text-2xl font-bold text-red-700 dark:text-red-400">Threats</h3>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li>• UAE harsh summer weather conditions</li>
              <li>• Technological failures or malfunctions</li>
              <li>• Rapid tech changes causing obsolescence</li>
              <li>• Legal/regulatory barriers</li>
              <li>• No local support; after-sale service uncertainty</li>
              <li>• Spare parts delay</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
};
