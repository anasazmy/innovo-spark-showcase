import { motion } from "framer-motion";
import innovoBrandLogo from "@/assets/innovo-brand-logo.png";
import slateCircles from "@/assets/circles-slate.png";

export const InitiationPilotingSlide = () => {
  const phases = [
    { number: "1", title: "Project initiation" },
    { number: "2", title: "Technology Assessment" },
    { number: "3", title: "Pilot Projects (Floor Paving Robot)" },
  ];

  return (
    <div className="relative w-full h-full bg-[#2a3f47]">
      {/* Brand Circles Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={slateCircles}
          alt=""
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[50%] h-auto opacity-[0.08]"
        />
      </div>

      {/* Logo */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 z-10">
        <img
          src={innovoBrandLogo}
          alt="Innovo"
          className="h-10 md:h-14 w-auto"
        />
      </div>

      {/* Content */}
      <div className="w-full h-full flex flex-col items-start justify-center px-8 md:px-16 lg:px-24 py-16 md:py-20 relative z-10">
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#9EF3EE] mb-20"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          3. Initiation, Piloting & Implementation
        </motion.h1>

        <div className="space-y-8 md:space-y-12 max-w-4xl">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-6"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 + 0.3, duration: 0.6 }}
            >
              <span className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#9EF3EE]/40 min-w-[4rem]">
                {phase.number}
              </span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-white pt-2">
                {phase.title}
              </h2>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
