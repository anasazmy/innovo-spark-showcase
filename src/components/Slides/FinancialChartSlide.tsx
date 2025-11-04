import { motion } from "framer-motion";
import { SlideLayout } from "../Slider/SlideLayout";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from "recharts";

export const FinancialChartSlide = () => {
  const data = [
    { month: 1, revenue: 49400, investment: 28835, net: 20565, breakeven: 0 },
    { month: 2, revenue: 98800, investment: 57670, net: 41130, breakeven: 0 },
    { month: 3, revenue: 148200, investment: 86505, net: 61695, breakeven: 0 },
    { month: 6, revenue: 296400, investment: 173010, net: 123390, breakeven: 0 },
    { month: 9, revenue: 444600, investment: 259515, net: 185085, breakeven: 0 },
    { month: 12, revenue: 592800, investment: 346020, net: 246780, breakeven: 0 },
    { month: 15, revenue: 741000, investment: 432525, net: 308475, breakeven: 0 },
    { month: 18, revenue: 889200, investment: 519030, net: 370170, breakeven: 0 },
    { month: 21, revenue: 1037400, investment: 605535, net: 431865, breakeven: 1038045 },
    { month: 24, revenue: 1185600, investment: 692040, net: 493560, breakeven: 0 },
    { month: 27, revenue: 1333800, investment: 778545, net: 555255, breakeven: 0 },
    { month: 30, revenue: 1482000, investment: 865050, net: 616950, breakeven: 0 },
    { month: 33, revenue: 1630200, investment: 951555, net: 678645, breakeven: 0 },
    { month: 36, revenue: 1778400, investment: 1038060, net: 740340, breakeven: 0 },
  ];

  return (
    <SlideLayout background="aqua">
      <div className="max-w-7xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl font-semibold text-[#122023] text-center mb-4"
        >
          Financial Outlook & Growth Projections
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-[#122023] text-center mb-12 font-medium"
        >
          36-Month Revenue, Investment & Net Profit Trajectory
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-card/50 backdrop-blur-sm p-8 rounded-xl border border-primary/20"
        >
          <ResponsiveContainer width="100%" height={500}>
            <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis 
                dataKey="month" 
                stroke="#ffffff"
                label={{ value: 'Month', position: 'insideBottom', offset: -5, fill: '#ffffff' }}
              />
              <YAxis 
                stroke="#ffffff"
                label={{ value: 'Amount (AED)', angle: -90, position: 'insideLeft', fill: '#ffffff' }}
                tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0,0,0,0.9)', 
                  border: '1px solid rgba(0,240,255,0.3)',
                  borderRadius: '8px'
                }}
                formatter={(value: number) => `AED ${value.toLocaleString()}`}
              />
              <Legend />
              <ReferenceLine 
                x={21} 
                stroke="#00f0ff" 
                strokeDasharray="3 3"
                label={{ value: 'Break-even (Month 21)', position: 'top', fill: '#00f0ff' }}
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#00f0ff" 
                strokeWidth={3}
                name="Cumulative Revenue"
                dot={{ fill: '#00f0ff', r: 4 }}
                animationDuration={1500}
                animationEasing="ease-out"
              />
              <Line 
                type="monotone" 
                dataKey="investment" 
                stroke="#ff6b6b" 
                strokeWidth={3}
                name="Cumulative Investment"
                dot={{ fill: '#ff6b6b', r: 4 }}
                animationDuration={1500}
                animationEasing="ease-out"
              />
              <Line 
                type="monotone" 
                dataKey="net" 
                stroke="#51cf66" 
                strokeWidth={3}
                name="Net Profit"
                dot={{ fill: '#51cf66', r: 4 }}
                animationDuration={1500}
                animationEasing="ease-out"
              />
            </LineChart>
          </ResponsiveContainer>

          <div className="mt-8 text-center">
            <p className="text-white/80">
              Break-even achieved at <span className="text-primary font-bold">21 months</span> with total 3-year ROI of <span className="text-primary font-bold">71%</span>
            </p>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
};
