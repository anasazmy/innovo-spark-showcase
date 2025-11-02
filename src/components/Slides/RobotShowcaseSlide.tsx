import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";

interface RobotShowcaseSlideProps {
  title: string;
  robotName: string;
  robotImage: string;
  humanProductivity?: string;
  robotProductivity?: string;
  humanManpower?: string;
  robotManpower?: string;
  humanCost?: string;
  robotCost?: string;
  profit?: string;
  description?: string;
}

export const RobotShowcaseSlide = ({
  title,
  robotName,
  robotImage,
  humanProductivity,
  robotProductivity,
  humanManpower,
  robotManpower,
  humanCost,
  robotCost,
  profit,
  description,
}: RobotShowcaseSlideProps) => {
  return (
    <SlideLayout background="light">
      <div className="max-w-7xl">
        <motion.h1
          className="text-6xl font-bold text-foreground text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {title}
        </motion.h1>

        <div className="grid grid-cols-2 gap-12 items-center">
          {/* Robot Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <img
              src={robotImage}
              alt={title}
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
            {robotName && (
              <div className="absolute bottom-4 right-4 bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg font-semibold">
                {robotName}
              </div>
            )}
          </motion.div>

          {/* Comparison Table */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {description && (
              <p className="text-lg text-muted-foreground mb-6">{description}</p>
            )}

            <div className="bg-card rounded-xl shadow-lg border border-border overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-muted">
                    <th className="p-4 text-left text-foreground font-semibold">Criteria</th>
                    <th className="p-4 text-left text-foreground font-semibold">Human</th>
                    <th className="p-4 text-left text-primary font-semibold">Robot</th>
                  </tr>
                </thead>
                <tbody>
                  {humanProductivity && robotProductivity && (
                    <tr className="border-t border-border">
                      <td className="p-4 text-muted-foreground">Productivity</td>
                      <td className="p-4 text-foreground">{humanProductivity}</td>
                      <td className="p-4 text-primary font-semibold">{robotProductivity}</td>
                    </tr>
                  )}
                  {humanManpower && robotManpower && (
                    <tr className="border-t border-border">
                      <td className="p-4 text-muted-foreground">Manpower</td>
                      <td className="p-4 text-foreground">{humanManpower}</td>
                      <td className="p-4 text-primary font-semibold">{robotManpower}</td>
                    </tr>
                  )}
                  {humanCost && robotCost && (
                    <tr className="border-t border-border">
                      <td className="p-4 text-muted-foreground">Cost / unit</td>
                      <td className="p-4 text-foreground">{humanCost}</td>
                      <td className="p-4 text-primary font-semibold">{robotCost}</td>
                    </tr>
                  )}
                  {profit && (
                    <tr className="border-t border-border bg-emerald-50 dark:bg-emerald-950">
                      <td className="p-4 text-foreground font-semibold">Profit</td>
                      <td colSpan={2} className="p-4 text-emerald-600 dark:text-emerald-400 font-bold text-lg">
                        {profit}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </SlideLayout>
  );
};
