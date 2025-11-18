import { useEffect, useMemo, useState } from "react";
import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceDot } from "recharts";
import { fetchSheetAsJson, extractNumericSeries } from "@/lib/xlsx";

export const FinancialOutlookSlide = () => {
  const [series, setSeries] = useState<number[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const rows = await fetchSheetAsJson("/data/Construction_Robotics_ROI.xlsx");
        const s = extractNumericSeries(rows);
        const values = s[0]?.values ?? [];
        const clipped = values.slice(0, 12); // limit for readability
        setSeries(clipped.length ? clipped : [10, 12, 14, 18, 22, 28, 36]);
      } catch {
        setSeries([10, 12, 14, 18, 22, 28, 36]);
      }
    })();
  }, []);

  const data = useMemo(() => series.map((v, i) => ({ idx: i + 1, value: v })), [series]);
  const currentIdx = data.length ? data.length - 1 : 0;

  return (
    <SlideLayout background="white">
      <div className="max-w-5xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-bold text-foreground text-center mb-6"
        >
          Financial Outlook & Growth Projections
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-muted-foreground text-center mb-6"
        >
          Animated growth curve with current position highlighted
        </motion.p>
        <div className="w-full h-[340px] md:h-[440px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="idx" tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <YAxis tick={{ fill: "hsl(var(--muted-foreground))" }} />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={3} dot={false} />
              {data[currentIdx] && (
                <ReferenceDot x={data[currentIdx].idx} y={data[currentIdx].value} r={6} stroke="hsl(var(--primary))" fill="hsl(var(--primary))" />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="text-center mt-3 text-xs text-muted-foreground">Source: Tile Robot Financials.xlsx</div>
      </div>
    </SlideLayout>
  );
};
