import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import robotsBg from "@/assets/robots-overview-bg.jpg";
import floorTiling from "@/assets/robots/floor-tiling.jpg";
import internalPaint from "@/assets/robots/internal-paint.jpg";
import wallPlaster from "@/assets/robots/wall-plaster.jpg";
import concreteLevelling from "@/assets/robots/concrete-levelling.jpg";
import concreteTrowelling from "@/assets/robots/concrete-trowelling.jpg";
import wallsGrinding from "@/assets/robots/concrete-walls-grinding.jpg";
import rebarTying from "@/assets/robots/rebar-tying.jpg";
import intelligentMarking from "@/assets/robots/intelligent-marking.jpg";
import inspectionDrone from "@/assets/robots/inspection-drone.png";

export const RobotsOverviewSlide = () => {
  const robots = [
    { name: "Floor Tilling", model: "P900", image: floorTiling },
    { name: "Internal Paint", model: "", image: internalPaint },
    { name: "Wall Plaster", model: "H301", image: wallPlaster },
    { name: "Concrete Levelling", model: "", image: concreteLevelling },
    { name: "Concrete Trowelling", model: "", image: concreteTrowelling },
    { name: "Walls Grinding", model: "", image: wallsGrinding },
    { name: "Rebar Tying", model: "HKCRC", image: rebarTying },
    { name: "Intelligent Marking", model: "", image: intelligentMarking },
  ];

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Background Image with Blur */}
      <div className="absolute inset-0">
        <img
          src={robotsBg}
          alt="Robots Overview Background"
          className="w-full h-full object-cover blur-[2px]"
        />
        <div className="absolute inset-0 bg-white/60" />
      </div>

      <SlideLayout background="aqua" showCircles={false} className="!bg-transparent">
        <div className="max-w-7xl">
        <motion.h1
          className="text-4xl font-bold text-foreground text-center mb-6"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Selected Construction Robotics
        </motion.h1>

        <motion.div 
          className="grid grid-cols-4 gap-6 justify-items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            visible: { transition: { staggerChildren: 0.08 } }
          }}
        >
          {robots.map((robot, index) => (
            <motion.div
              key={index}
              className="bg-card rounded-xl shadow-lg overflow-hidden border border-border hover:shadow-2xl transition-all duration-300 w-full max-w-[200px]"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              whileHover={{ y: -5, scale: 1.05 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              style={{ willChange: "transform, opacity" }}
            >
              <div className="aspect-square bg-gradient-to-br from-muted to-background p-3 flex items-center justify-center">
                <img
                  src={robot.image}
                  alt={robot.name}
                  className="w-full h-full object-contain max-h-[140px]"
                />
              </div>
              <div className="p-3 text-center bg-primary/5">
                <h3 className="font-semibold text-foreground text-base">{robot.name}</h3>
                {robot.model && (
                  <p className="text-primary text-sm mt-1">{robot.model}</p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SlideLayout>
    </div>
  );
};
