import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { DollarSign, TrendingUp, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import financialTable from "@/assets/financial-analysis-table.png";

const AnimatedNumber = ({ target, prefix = "", suffix = "", duration = 2000 }: { target: number; prefix?: string; suffix?: string; duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration]);

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
};

export const FinancialAnalysisSlide = () => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <SlideLayout background="light">
      <div className="max-w-7xl">
        <motion.h1
          className="text-6xl font-bold text-foreground text-center mb-8"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Tile Paver Robot: Cost-Benefit Analysis
        </motion.h1>

        <div className="grid grid-cols-3 gap-8 mb-12">
          <motion.div
            className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl shadow-lg text-white"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <DollarSign className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-3xl font-bold text-center mb-2">
              <AnimatedNumber target={1038045} prefix="AED " />
            </h3>
            <p className="text-center text-blue-100">Total Investment (3 Years)</p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-6 rounded-xl shadow-lg text-white"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <TrendingUp className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-3xl font-bold text-center mb-2">
              <AnimatedNumber target={71} suffix="%" />
            </h3>
            <p className="text-center text-emerald-100">ROI Over 3 Years</p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-xl shadow-lg text-white"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <Clock className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="text-3xl font-bold text-center mb-2">
              <AnimatedNumber target={21} suffix=" Months" />
            </h3>
            <p className="text-center text-purple-100">Break-even / Payback Period</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <motion.div
            className="bg-card p-6 rounded-xl shadow-lg border border-border"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-primary mb-4">Cost Savings Analysis</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-muted-foreground">Human Productivity</span>
                <span className="font-semibold text-foreground">2.5 m²/hr</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-muted-foreground">Robot Productivity</span>
                <span className="font-semibold text-primary">13 m²/hr</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-muted-foreground">Human Cost/Unit</span>
                <span className="font-semibold text-foreground">AED 28</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-muted-foreground">Robot Cost/Unit</span>
                <span className="font-semibold text-primary">AED 11</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-emerald-500 text-white rounded-lg">
                <span className="font-bold">Profit per m²</span>
                <span className="font-bold text-xl">AED 17 (60%)</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-card p-6 rounded-xl shadow-lg border border-border"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-primary mb-4">Financial Overview</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-muted-foreground">Annual Profit</span>
                <span className="font-semibold text-emerald-600">AED 592,800</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-muted-foreground">Total Profit (3 Years)</span>
                <span className="font-semibold text-emerald-600">AED 1,778,400</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-muted-foreground">Net Profit (3 Years)</span>
                <span className="font-semibold text-emerald-600">AED 740,355</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted rounded-lg">
                <span className="text-muted-foreground">Productivity Increase</span>
                <span className="font-semibold text-primary">≈5.2× Tile Mason</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 p-4 rounded-lg text-white text-center">
              <p className="text-sm mb-1">Expected Payback Period</p>
              <p className="text-3xl font-bold">18–24 Months</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-8 text-center"
        >
          <Button
            size="lg"
            onClick={() => setShowDetails(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-xl shadow-lg"
          >
            See Details
          </Button>
        </motion.div>

        {/* Detailed Financial Table Dialog */}
        <Dialog open={showDetails} onOpenChange={setShowDetails}>
          <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-center mb-6">
                Detailed Financial Analysis
              </DialogTitle>
            </DialogHeader>
            <div className="overflow-auto max-h-[75vh]">
              <img 
                src={financialTable} 
                alt="Financial Analysis Table" 
                className="w-full h-auto"
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </SlideLayout>
  );
};
