import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { Bot, User, Grid3x3, Clock, Users } from "lucide-react";

export const AreaCoveredSlide = () => {
  return (
    <SlideLayout background="white">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-semibold text-center mb-12 text-[#122023]"
        >
          Area Covered & Productivity
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 mt-12">
          {/* Robot Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <Bot className="w-16 h-16 text-cyan-400" />
              <h3 className="text-3xl font-bold text-cyan-400">Robot</h3>
            </div>

            <div className="space-y-6">
              <div className="bg-card/30 backdrop-blur-sm border border-cyan-400/30 rounded-xl p-6">
                <Grid3x3 className="w-8 h-8 text-cyan-400 mb-3" />
                <div className="text-foreground">
                  <p className="text-xl font-semibold mb-2">Area covered = 61.0 m²</p>
                  <p className="text-xl font-semibold">Area % of floor = 72%</p>
                </div>
              </div>

              <div className="bg-card/30 backdrop-blur-sm border border-cyan-400/30 rounded-xl p-6">
                <Clock className="w-8 h-8 text-cyan-400 mb-3" />
                <div className="text-foreground">
                  <p className="text-xl font-semibold mb-2">Productivity = 12 m²/hr</p>
                  <p className="text-xl font-semibold">= 96 m²/day</p>
                </div>
              </div>

              <div className="bg-card/30 backdrop-blur-sm border border-cyan-400/30 rounded-xl p-6">
                <Users className="w-8 h-8 text-cyan-400 mb-3" />
                <div className="flex items-center gap-4">
                  <Clock className="w-12 h-12 text-cyan-400" />
                  <div className="text-foreground">
                    <p className="text-xl font-semibold">4.5 hours</p>
                  </div>
                  <Users className="w-12 h-12 text-cyan-400" />
                  <div className="text-foreground">
                    <p className="text-lg">1 operator +</p>
                    <p className="text-lg">1 Masons</p>
                    <p className="text-lg">+ 1 helper</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Human Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <User className="w-16 h-16 text-foreground" />
              <h3 className="text-3xl font-bold text-foreground">Human</h3>
            </div>

            <div className="space-y-6">
              <div className="bg-card/30 backdrop-blur-sm border border-muted/30 rounded-xl p-6">
                <Grid3x3 className="w-8 h-8 text-muted-foreground mb-3" />
                <div className="text-foreground">
                  <p className="text-xl font-semibold mb-2">Area covered = 84.5 m²</p>
                  <p className="text-xl font-semibold">Area % of floor = 100%</p>
                </div>
              </div>

              <div className="bg-card/30 backdrop-blur-sm border border-muted/30 rounded-xl p-6">
                <Clock className="w-8 h-8 text-muted-foreground mb-3" />
                <div className="text-foreground">
                  <p className="text-xl font-semibold mb-2">Productivity = 2.5 m²/hr</p>
                  <p className="text-xl font-semibold">= 20 m²/day</p>
                </div>
              </div>

              <div className="bg-card/30 backdrop-blur-sm border border-muted/30 rounded-xl p-6">
                <Users className="w-8 h-8 text-muted-foreground mb-3" />
                <div className="flex items-center gap-4">
                  <Clock className="w-12 h-12 text-muted-foreground" />
                  <div className="text-foreground">
                    <p className="text-xl font-semibold">24 hours</p>
                  </div>
                  <Users className="w-12 h-12 text-muted-foreground" />
                  <div className="text-foreground">
                    <p className="text-lg">3 Masons</p>
                    <p className="text-lg">+ 3</p>
                    <p className="text-lg">helpers</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
};
