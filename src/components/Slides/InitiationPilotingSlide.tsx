import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import innovoBrandLogo from "@/assets/innovo-brand-logo.png";
import slateCircles from "@/assets/circles-slate.png";
import guangzhou1 from "@/assets/guangzhou-1.jpg";
import guangzhou2 from "@/assets/guangzhou-2.jpg";

export const InitiationPilotingSlide = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay prevented
      });
    }
  }, []);

  return (
    <div className="relative w-full h-full bg-white">
      {/* Brand Circles Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={slateCircles}
          alt=""
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[35%] h-auto opacity-[0.15]"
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
      <div className="w-full h-full flex flex-col items-center justify-center px-8 md:px-12 lg:px-16 py-20 md:py-24 relative z-10 overflow-auto">
        <motion.h1
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          3. Initiation, Piloting & Implementation
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            {/* Section 3.1 */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-3"
            >
              <h2 className="text-xl md:text-2xl font-bold text-primary">
                3.1 Project Initiation
              </h2>
              <ul className="space-y-2 text-foreground text-sm md:text-base ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Innovo started to explore available Construction Robotics options in the market</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Communication started with the top 4 manufacturers in China</span>
                </li>
              </ul>
            </motion.div>

            {/* Section 3.2 */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="space-y-3"
            >
              <h2 className="text-xl md:text-2xl font-bold text-primary">
                3.2 Technology Assessment
              </h2>
              <ul className="space-y-2 text-foreground text-sm md:text-base ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Exploration Trip to China - Guangzhou Airport</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Demonstration for multiple Construction robots</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Analysing its Productivity, Precision</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Review Overall Performance On The Active Construction Site</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Final Assessment and Notes</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Right Column - Media Content */}
          <div className="space-y-4">
            {/* Video */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="rounded-xl overflow-hidden shadow-lg border border-border"
            >
              <video
                ref={videoRef}
                src="https://res.cloudinary.com/debbvreyw/video/upload/v1762071112/1-Slide-Guangzhou_Airport_Terminal_3_Expansion_-_Site_Visit_7_aepvgi.mp4"
                loop
                muted
                playsInline
                controls
                className="w-full aspect-video object-cover"
              />
            </motion.div>

            {/* Photos Grid */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="rounded-lg overflow-hidden shadow-lg border border-border hover:shadow-xl transition-shadow">
                <img
                  src={guangzhou1}
                  alt="Guangzhou Technology Assessment"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>
              <div className="rounded-lg overflow-hidden shadow-lg border border-border hover:shadow-xl transition-shadow">
                <img
                  src={guangzhou2}
                  alt="Construction Robotics Demonstration"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
