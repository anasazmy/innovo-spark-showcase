import { useEffect, useState } from "react";
import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { fetchSheetAsJson, extractNumericSeries } from "@/lib/xlsx";

export const DataOverviewSlide = () => {
  const [data, setData] = useState<{ label: string; value: number }[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const rows = await fetchSheetAsJson("/data/Construction_Robotics_ROI.xlsx");
        const series = extractNumericSeries(rows);
        if (series.length >= 2) {
          // Use first two numeric columns and average to form a simple benchmark
          const minLen = Math.min(series[0].values.length, series[1].values.length, 10);
          const chart = Array.from({ length: minLen }).map((_, i) => ({
            label: `Benchmark ${i + 1}`,
            value: Math.round(((series[0].values[i] ?? 0) + (series[1].values[i] ?? 0)) / 2),
          }));
          setData(chart);
        } else if (series.length === 1) {
          const minLen = Math.min(series[0].values.length, 10);
          const chart = Array.from({ length: minLen }).map((_, i) => ({
            label: `Benchmark ${i + 1}`,
            value: Math.round(series[0].values[i] ?? 0),
          }));
          setData(chart);
        }
      } catch (e) {
        // Fallback demo data
        setData([
          { label: "Benchmark 1", value: 10 },
          { label: "Benchmark 2", value: 14 },
          { label: "Benchmark 3", value: 8 },
        ]);
      }
    })();
  }, []);

  return (
    <SlideLayout background="white">
      <div className="max-w-5xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-foreground text-center mb-6"
        >
          Data Overview
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-muted-foreground text-center mb-8"
        >
          Current productivity benchmarks (auto‑extracted)
        </motion.p>
        <div className="w-full h-[320px] md:h-[420px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip />
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </SlideLayout>
  );
};
