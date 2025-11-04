import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import floorTiling from "@/assets/robots/floor-tiling.png";
import internalPaint from "@/assets/robots/internal-paint.png";
import wallPlaster from "@/assets/robots/wall-plaster.png";
import concreteLevelling from "@/assets/robots/concrete-levelling.png";
import concreteTrowelling from "@/assets/robots/concrete-trowelling.png";
import wallsGrinding from "@/assets/robots/concrete-walls-grinding.png";
import rebarTying from "@/assets/robots/rebar-tying.png";
import intelligentMarking from "@/assets/robots/intelligent-marking.png";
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
    { name: "Inspection Drone", model: "", image: inspectionDrone },
  ];

  return (
    <SlideLayout background="white">
      <div className="max-w-7xl">
        <motion.h1
          className="text-6xl font-bold text-foreground text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Selected Construction Robotics
        </motion.h1>

        <motion.div 
          className="grid grid-cols-3 gap-6 max-h-[600px] overflow-y-auto pr-4"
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
              className="bg-card rounded-xl shadow-lg overflow-hidden border border-border hover:shadow-2xl transition-all duration-300"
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
                  className="w-full h-full object-contain max-h-[180px]"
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
  );
};
