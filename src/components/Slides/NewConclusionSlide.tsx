import { SlideLayout } from "../Slider/SlideLayout";
import { motion, AnimatePresence } from "framer-motion";
import ghafWoodsImage from "@/assets/ghaf-woods-lacina-eoi.jpg";
import dubaiPoliceImage from "@/assets/dubai-police-academy.png";
import hamdanHospitalImage from "@/assets/hamdan-cancer-hospital.jpg";
import { CheckCircle2, TrendingUp, DollarSign, Award, Lightbulb } from "lucide-react";
import { useState } from "react";
export const NewConclusionSlide = () => {
  const [expandedBenefit, setExpandedBenefit] = useState<number | null>(null);

  const benefits = [
    {
      icon: Lightbulb,
      title: "Strategic and Competitive Advantage",
      description: "Adoption of robotics strengthens Innovo's market position through technological leadership, improved bid competitiveness, and opportunities to collaborate with advanced robotics partners—well aligned with current and future project pipelines."
    },
    {
      icon: TrendingUp,
      title: "Higher Productivity and Efficiency",
      description: "Robotics significantly improve operational speed, consistency, and overall project efficiency, leading to faster completion times and optimized resource use."
    },
    {
      icon: DollarSign,
      title: "Cost Savings and Strong ROI",
      description: "Reduced labor dependency and lower installation costs result in high returns on investment and sustained positive cash flow."
    },
    {
      icon: Award,
      title: "Superior Quality and Precision",
      description: "Automated systems deliver consistent, accurate, and high-quality workmanship, minimizing errors and rework."
    }
  ];

  const projects = [
    { name: "Dubai Police Academy", image: dubaiPoliceImage },
    { name: "Hamdan Bin Rashid Cancer Hospital", image: hamdanHospitalImage },
    { name: "Ghaf Woods", image: ghafWoodsImage }
  ];
  return <SlideLayout background="white">
      <div className="max-w-7xl w-full h-full flex flex-col">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }} 
          className="text-3xl md:text-4xl font-bold text-center mb-6 text-primary"
        >
          Conclusion
        </motion.h2>

        {/* Upper 70% - Key Benefits */}
        <div className="flex-[0.7] mb-6">
          <div className="grid grid-cols-2 gap-4 h-full">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              const isExpanded = expandedBenefit === index;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative bg-card/50 backdrop-blur-sm border-2 border-primary/30 rounded-2xl p-4 cursor-pointer hover:shadow-xl transition-all"
                  onClick={() => setExpandedBenefit(isExpanded ? null : index)}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-bold text-primary mb-1">{benefit.title}</h3>
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="text-xs text-foreground leading-relaxed"
                          >
                            {benefit.description}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom 30% - Project Images */}
        <div className="flex-[0.3]">
          <div className="grid grid-cols-3 gap-4 h-full">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                className="relative group"
              >
                <div className="h-full rounded-xl overflow-hidden shadow-lg">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-primary/90 backdrop-blur-sm py-2 px-3">
                  <p className="text-white text-xs font-bold text-center">{project.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideLayout>;
};