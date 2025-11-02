import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { Users, TrendingUp, Award } from "lucide-react";

export const WhyRoboticsSlide = () => {
  const benefits = [
    {
      icon: Users,
      title: "Less Dependency on Subcontractors",
      description: "Reduce reliance on external labor and maintain better control over project timelines and quality"
    },
    {
      icon: TrendingUp,
      title: "High Productivity and Quality of Work",
      description: "Achieve superior consistency, precision, and efficiency in construction operations"
    },
    {
      icon: Award,
      title: "Generate Profit and Lead UAE Construction Innovation",
      description: "Drive profitability while positioning as a leader in construction technology adoption"
    }
  ];

  return (
    <SlideLayout background="gradient">
      <div className="max-w-6xl w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold text-center mb-16 bg-gradient-to-r from-primary via-cyan-400 to-primary bg-clip-text text-transparent"
        >
          Why Robotics?
        </motion.h2>

        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="relative group"
            >
              <motion.div 
                className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 h-full hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                style={{ willChange: "transform, opacity" }}
              >
                <div className="flex flex-col items-center text-center gap-6">
                  <motion.div 
                    className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors"
                    whileInView={{ scale: [0.8, 1.05, 1], rotate: [0, 5, 0] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <benefit.icon className="w-12 h-12 text-primary" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SlideLayout>
  );
};
