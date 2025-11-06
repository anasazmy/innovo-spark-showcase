import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { PoundSterling, TrendingUp, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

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
    <SlideLayout background="white">
      <div className="max-w-7xl h-full flex flex-col">
        <motion.h1
          className="text-3xl md:text-4xl font-semibold text-[#122023] text-center mb-3"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Tile Paver Robot: Cost-Benefit Analysis
        </motion.h1>

        <div className="flex-1">
          <div className="grid grid-cols-3 gap-4 mb-4">
          <motion.div
            className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl shadow-lg text-white"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <PoundSterling className="w-8 h-8 mb-2 mx-auto" />
            <h3 className="text-2xl font-bold text-center mb-1">
              <AnimatedNumber target={1038045} prefix="AED " />
            </h3>
            <p className="text-center text-blue-100 text-sm">Total Investment (3 Years)</p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-4 rounded-xl shadow-lg text-white"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <TrendingUp className="w-8 h-8 mb-2 mx-auto" />
            <h3 className="text-2xl font-bold text-center mb-1">
              <AnimatedNumber target={71} suffix="%" />
            </h3>
            <p className="text-center text-emerald-100 text-sm">ROI Over 3 Years</p>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-xl shadow-lg text-white"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <Clock className="w-8 h-8 mb-2 mx-auto" />
            <h3 className="text-2xl font-bold text-center mb-1">
              <AnimatedNumber target={21} suffix=" Months" />
            </h3>
            <p className="text-center text-purple-100 text-sm">Break-even / Payback Period</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <motion.div
            className="bg-card p-4 rounded-xl shadow-lg border border-border"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-primary mb-3">Cost Savings Analysis</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-muted rounded-lg">
                <span className="text-muted-foreground text-sm">Human Productivity</span>
                <span className="font-semibold text-foreground text-sm">2.5 m²/hr</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-muted rounded-lg">
                <span className="text-muted-foreground text-sm">Robot Productivity</span>
                <span className="font-semibold text-primary text-sm">13 m²/hr</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-muted rounded-lg">
                <span className="text-muted-foreground text-sm">Human Cost/Unit</span>
                <span className="font-semibold text-foreground text-sm">AED 28</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-muted rounded-lg">
                <span className="text-muted-foreground text-sm">Robot Cost/Unit</span>
                <span className="font-semibold text-primary text-sm">AED 11</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-emerald-500 text-white rounded-lg">
                <span className="font-bold text-sm">Profit per m²</span>
                <span className="font-bold text-lg">AED 17 (60%)</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-card p-4 rounded-xl shadow-lg border border-border"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-primary mb-3">Financial Overview</h3>
            <div className="space-y-2 mb-3">
              <div className="flex justify-between items-center p-2 bg-muted rounded-lg">
                <span className="text-muted-foreground text-sm">Annual Profit</span>
                <span className="font-semibold text-emerald-600 text-sm">AED 592,800</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-muted rounded-lg">
                <span className="text-muted-foreground text-sm">Total Profit (3 Years)</span>
                <span className="font-semibold text-emerald-600 text-sm">AED 1,778,400</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-muted rounded-lg">
                <span className="text-muted-foreground text-sm">Net Profit (3 Years)</span>
                <span className="font-semibold text-emerald-600 text-sm">AED 740,355</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-muted rounded-lg">
                <span className="text-muted-foreground text-sm">Productivity Increase</span>
                <span className="font-semibold text-primary text-sm">≈5.2× Tile Mason</span>
              </div>
            </div>
            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 p-3 rounded-lg text-white text-center">
              <p className="text-xs mb-1">Expected Payback Period</p>
              <p className="text-2xl font-bold">18–24 Months</p>
            </div>
          </motion.div>
        </div>

        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-3 text-center"
        >
          <Button
            size="sm"
            onClick={() => setShowDetails(true)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 text-sm rounded-xl shadow-lg"
          >
            See Details
          </Button>
        </motion.div>

        {/* Detailed Financial Table Dialog */}
        <Dialog open={showDetails} onOpenChange={setShowDetails}>
          <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold mb-4">Tile Paver Robot - Cost / Benefits Analysis</DialogTitle>
            </DialogHeader>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-teal-700 text-white">
                    <th className="border border-slate-700 p-3 text-left" colSpan={7}>TILE PAVER ROBOT - COST - BENEFITS ANALYSIS</th>
                  </tr>
                  <tr className="bg-blue-900 text-white">
                    <th className="border border-slate-700 p-2"></th>
                    <th className="border border-slate-700 p-2">Description</th>
                    <th className="border border-slate-700 p-2">Unit</th>
                    <th className="border border-slate-700 p-2">Average Productivity Per Hour</th>
                    <th className="border border-slate-700 p-2">Average Productivity per day (8Hrs)</th>
                    <th className="border border-slate-700 p-2">PRODUCTIVITY /YEAR (300 WORKING DAYS)</th>
                    <th className="border border-slate-700 p-2">Average Unit Rate (AED/m2)</th>
                    <th className="border border-slate-700 p-2">Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-amber-100">
                    <td className="border border-slate-700 p-2 font-bold">A</td>
                    <td className="border border-slate-700 p-2 font-bold" colSpan={7}>ANALYSIS OF COST SAVINGS</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2"></td>
                    <td className="border border-slate-700 p-2 text-red-600 font-semibold">Floor Tile by Mason + Helper</td>
                    <td className="border border-slate-700 p-2">m2</td>
                    <td className="border border-slate-700 p-2">2.5</td>
                    <td className="border border-slate-700 p-2">20</td>
                    <td className="border border-slate-700 p-2">6000</td>
                    <td className="border border-slate-700 p-2 font-bold text-red-600">30</td>
                    <td className="border border-slate-700 p-2">Current SC Rate</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2"></td>
                    <td className="border border-slate-700 p-2 text-green-600 font-semibold">Floor Tile by Robot</td>
                    <td className="border border-slate-700 p-2">m2</td>
                    <td className="border border-slate-700 p-2">13</td>
                    <td className="border border-slate-700 p-2">104</td>
                    <td className="border border-slate-700 p-2">31,200</td>
                    <td className="border border-slate-700 p-2 font-bold text-green-600">11</td>
                    <td className="border border-slate-700 p-2">(346,015/31,200=11)</td>
                  </tr>
                  <tr className="bg-teal-700 text-white">
                    <td className="border border-slate-700 p-3 font-bold" colSpan={8}>Total Investment Cost / Annum Breakdown</td>
                  </tr>
                  <tr className="bg-blue-900 text-white">
                    <td className="border border-slate-700 p-2" colSpan={2}>Description</td>
                    <td className="border border-slate-700 p-2">Rate</td>
                    <td className="border border-slate-700 p-2" colSpan={5}>Amount (AED)</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={2}>Expected Capital Cost of Robot</td>
                    <td className="border border-slate-700 p-2">-</td>
                    <td className="border border-slate-700 p-2" colSpan={5}>350,000.00</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={2}>Finance Costs @ 12%</td>
                    <td className="border border-slate-700 p-2">12%</td>
                    <td className="border border-slate-700 p-2" colSpan={4}>42,000.00</td>
                    <td className="border border-slate-700 p-2">12% per Annum</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={2}>Depreciation @ 33.33% PA</td>
                    <td className="border border-slate-700 p-2">33%</td>
                    <td className="border border-slate-700 p-2" colSpan={4}>116,655.00</td>
                    <td className="border border-slate-700 p-2 text-red-600">Full Depreciation in <strong>3 years</strong></td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={2}>Operator Costs (Mason)/Annum</td>
                    <td className="border border-slate-700 p-2">AED 3500/Month</td>
                    <td className="border border-slate-700 p-2" colSpan={4}>42,000.00</td>
                    <td className="border border-slate-700 p-2">Labour Supply Rate</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={2}>Helper Costs /Annum</td>
                    <td className="border border-slate-700 p-2">AED 3000/Month</td>
                    <td className="border border-slate-700 p-2" colSpan={4}>36,000.00</td>
                    <td className="border border-slate-700 p-2">Labour Supply Rate</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={2}>Power & Consumables /Annum</td>
                    <td className="border border-slate-700 p-2">AED 1000/Month</td>
                    <td className="border border-slate-700 p-2" colSpan={4}>12,000.00</td>
                    <td className="border border-slate-700 p-2">Estimated</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={2}>Maintenance of Robot /Annum</td>
                    <td className="border border-slate-700 p-2">LS</td>
                    <td className="border border-slate-700 p-2" colSpan={4}>10,000.00</td>
                    <td className="border border-slate-700 p-2">Estimated</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2 text-red-600" colSpan={2}>Extra Cost of Tile Cut Pieces (By Subcontractor)</td>
                    <td className="border border-slate-700 p-2">8 AED/M2</td>
                    <td className="border border-slate-700 p-2" colSpan={4}>87,360.00</td>
                    <td className="border border-slate-700 p-2 text-red-600">Avg Areas Completed By Robot <strong>=65%(35% is Cut Pieces)(10,920M2)</strong></td>
                  </tr>
                  <tr className="bg-amber-100">
                    <td className="border border-slate-700 p-2 font-bold" colSpan={2}>Annual Operation Cost</td>
                    <td className="border border-slate-700 p-2"></td>
                    <td className="border border-slate-700 p-2 font-bold text-red-600" colSpan={5}>AED 346,015</td>
                  </tr>
                  <tr className="bg-teal-700 text-white">
                    <td className="border border-slate-700 p-3 font-bold" colSpan={8}>Total Investment Profit / Annum</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={5}>Annual Operating Profit ( Compared to Manual Installation) = ( 31200*30) - (31200 * 11)</td>
                    <td className="border border-slate-700 p-2 font-bold" colSpan={3}>592,800</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={5}>Total  Operating Profit Over <span className="text-red-600 font-bold">3 Years</span></td>
                    <td className="border border-slate-700 p-2 bg-green-200 font-bold" colSpan={3}>1,778,400</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={5}>Total Investment Cost over <span className="text-red-600 font-bold">3 Years</span></td>
                    <td className="border border-slate-700 p-2 bg-red-200 font-bold" colSpan={3}>1,038,045</td>
                  </tr>
                  <tr className="bg-teal-700 text-white">
                    <td className="border border-slate-700 p-3 font-bold" colSpan={8}>ROI Over (36 Months)</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={5}>ROI  (1st Year)</td>
                    <td className="border border-slate-700 p-2 font-bold text-red-600" colSpan={2}>-43%</td>
                    <td className="border border-slate-700 p-2 text-red-600 font-bold">(AED 445,245)</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={5}>ROI  (2nd Year)</td>
                    <td className="border border-slate-700 p-2 font-bold text-green-600" colSpan={2}>14%</td>
                    <td className="border border-slate-700 p-2 text-green-600 font-bold">AED 147,555</td>
                  </tr>
                  <tr className="bg-amber-100">
                    <td className="border border-slate-700 p-2 font-bold text-green-600" colSpan={5}>ROI  (Over 03 Years)</td>
                    <td className="border border-slate-700 p-2 font-bold text-green-600" colSpan={2}>71%</td>
                    <td className="border border-slate-700 p-2 text-green-600 font-bold">AED 740,355</td>
                  </tr>
                  <tr className="bg-teal-700 text-white">
                    <td className="border border-slate-700 p-3 font-bold" colSpan={8}>Break-Even Point</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={5}>Monthly Benefit =  (592,000 / 12)</td>
                    <td className="border border-slate-700 p-2" colSpan={3}>49,400</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={5}>Monthly Investment (over 36 Months)= (1,038,045 / 36)</td>
                    <td className="border border-slate-700 p-2 text-red-600" colSpan={3}>28,835</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 p-2" colSpan={5}>Monthly Net Cash Flow = <span className="text-green-600">Monthly Benefit</span>  - <span className="text-red-600">Monthly Investment</span></td>
                    <td className="border border-slate-700 p-2 text-green-600 font-bold" colSpan={3}>20,565</td>
                  </tr>
                  <tr className="bg-amber-100">
                    <td className="border border-slate-700 p-2 font-bold" colSpan={5}>Break-even Point ( Payback Period )= Total Investment / Monthly Benefits</td>
                    <td className="border border-slate-700 p-2 font-bold text-green-600" colSpan={2}>21.01</td>
                    <td className="border border-slate-700 p-2 text-green-600 font-bold">21 Months</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </SlideLayout>
  );
};
