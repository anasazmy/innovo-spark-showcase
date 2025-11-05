import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { TrendingUp, Clock, DollarSign, Users } from "lucide-react";

export const TechDeploymentSlide = () => {
  const tableData = [
    { metric: "Headcount", robot: "1 operator + 1 Masons + 1 helper", human: "1 Masons + 1 helper" },
    { metric: "Productivity", robot: "12 m²/hr = 96 m²/day", human: "2.5 m²/hr = 20 m²/day" },
    { metric: "Cost", robot: "11 AED/m²", human: "30 AED/m²" }
  ];

  const kpis = [
    {
      icon: TrendingUp,
      title: "Productivity Increased",
      value: "4.8 Times",
      color: "#157a6e"
    },
    {
      icon: Clock,
      title: "Time Saving",
      value: "79%",
      color: "#208aae"
    },
    {
      icon: DollarSign,
      title: "Cost Saving",
      value: "63%",
      color: "#f5f2b8"
    }
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-primary via-cyan-400 to-primary bg-clip-text text-transparent"
        >
          Wall Plaster Robot Performance
        </motion.h2>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="bg-white rounded-xl shadow-lg border border-border overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-primary/10">
                  <th className="p-4 text-left text-foreground font-bold text-lg border-r border-border">#</th>
                  <th className="p-4 text-left text-foreground font-bold text-lg border-r border-border">Robot</th>
                  <th className="p-4 text-left text-foreground font-bold text-lg">Human</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, index) => (
                  <motion.tr
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="border-t border-border hover:bg-primary/5 transition-colors"
                  >
                    <td className="p-4 font-semibold text-foreground border-r border-border">
                      {row.metric}
                    </td>
                    <td className="p-4 text-foreground border-r border-border">
                      {row.robot}
                    </td>
                    <td className="p-4 text-foreground">
                      {row.human}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="relative overflow-hidden rounded-xl shadow-lg border-2 p-6"
                style={{ 
                  backgroundColor: kpi.color,
                  borderColor: kpi.color
                }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  >
                    <Icon 
                      className="w-12 h-12" 
                      style={{ color: kpi.color === '#f5f2b8' ? '#122023' : '#fff' }}
                    />
                  </motion.div>
                  <h3 
                    className="text-lg font-bold"
                    style={{ color: kpi.color === '#f5f2b8' ? '#122023' : '#fff' }}
                  >
                    {kpi.title}
                  </h3>
                  <p 
                    className="text-3xl font-bold"
                    style={{ color: kpi.color === '#f5f2b8' ? '#122023' : '#fff' }}
                  >
                    {kpi.value}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideLayout>
  );
};
