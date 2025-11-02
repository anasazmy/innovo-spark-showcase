import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";

export const ImplementationRoadmapSlide = () => {
  const phases = [
    {
      title: "Project Initiation",
      description: "Establish a project team, define project scope, and secure necessary approvals and funding for the implementation of construction robots",
      isActive: false
    },
    {
      title: "Technology Assessment",
      description: "Evaluate and select the most suitable construction robots based on project requirements, existing infrastructure, and budget constraints.",
      isActive: false
    },
    {
      title: "Pilot Implementation",
      description: "Conduct a pilot project to test the selected construction robots in a controlled environment, assess their performance, and gather feedback from the project team.",
      isActive: true
    },
    {
      title: "Infrastructure Preparation",
      description: "Upgrade existing construction sites and facilities to accommodate the integration of construction robots, including necessary infrastructure upgrades and training for personnel.",
      isActive: false
    },
    {
      title: "Phased Rollout",
      description: "Gradually implement the use of construction robots across multiple sites, starting with the most suitable projects and gradually expanding to additional sites based on the lessons learned from the pilot implementation.",
      isActive: false
    },
    {
      title: "Monitoring and Optimization",
      description: "Continuously monitor the performance of the construction robots, gather feedback from the project team, and make necessary adjustments to the implementation plan to optimize the use of the robots and ensure seamless integration with existing construction processes.",
      isActive: false
    }
  ];

  return (
    <SlideLayout background="dark">
      <div className="max-w-7xl w-full">
        <motion.h1
          className="text-5xl md:text-6xl font-bold text-cyan-400 text-center mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Proposed Implementation Plan
        </motion.h1>

        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-red-500 to-red-600 text-white px-8 py-3 rounded-full font-bold text-lg shadow-lg">
            We Are Here
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v10.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
          </div>
        </motion.div>

        <div className="flex items-center justify-center mb-6 flex-wrap">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              className="flex items-center"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
            >
              <div 
                className={`relative ${
                  phase.isActive 
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-black' 
                    : 'bg-gradient-to-r from-blue-400 to-blue-500 text-black'
                } px-8 py-6 font-bold text-center transition-all hover:scale-105`}
                style={{
                  clipPath: index === phases.length - 1 
                    ? 'polygon(10% 0%, 100% 0%, 100% 100%, 10% 100%, 0% 50%)'
                    : 'polygon(10% 0%, 100% 0%, 90% 50%, 100% 100%, 10% 100%, 0% 50%)',
                  minWidth: '200px'
                }}
              >
                <div className="text-base font-bold">{phase.title}</div>
              </div>
              {index < phases.length - 1 && (
                <div className="w-4" style={{ marginLeft: '-16px', zIndex: -1 }} />
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mt-12">
          {phases.map((phase, index) => (
            <motion.div
              key={index}
              className={`${
                phase.isActive
                  ? 'bg-gradient-to-br from-teal-500/20 to-cyan-500/20 border-2 border-cyan-400'
                  : 'bg-card/50 border border-border'
              } p-4 rounded-xl backdrop-blur-sm`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
            >
              <p className="text-xs text-muted-foreground leading-relaxed">{phase.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
};
