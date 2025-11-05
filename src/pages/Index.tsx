import { SliderContainer } from "@/components/Slider/SliderContainer";
import { HeroSlide } from "@/components/Slides/HeroSlide";
import { IndexSlide } from "@/components/Slides/IndexSlide";
import { ExecutiveSummarySlide } from "@/components/Slides/ExecutiveSummarySlide";
import { OverviewSlide } from "@/components/Slides/OverviewSlide";
import { GoalsAndChallengesSlide } from "@/components/Slides/GoalsAndChallengesSlide";
import { StrategySlide } from "@/components/Slides/StrategySlide";
import { SWOTSlide } from "@/components/Slides/SWOTSlide";
import { ImplementationRoadmapSlide } from "@/components/Slides/ImplementationRoadmapSlide";
import { InitiationPilotingSlide } from "@/components/Slides/InitiationPilotingSlide";
import { PilotProjectsSlide } from "@/components/Slides/PilotProjectsSlide";
import { RobotsOverviewSlide } from "@/components/Slides/RobotsOverviewSlide";


import { InnovoIISlide } from "@/components/Slides/InnovoIISlide";
import { ProjectProgressSlide } from "@/components/Slides/ProjectProgressSlide";
import { AreaCoveredSlide } from "@/components/Slides/AreaCoveredSlide";
import { TechDeploymentSlide } from "@/components/Slides/TechDeploymentSlide";
import { NewStrategicRoadmapSlide } from "@/components/Slides/NewStrategicRoadmapSlide";
import { NewConclusionSlide } from "@/components/Slides/NewConclusionSlide";
import { QASlide } from "@/components/Slides/QASlide";
import { RobotMetricsSlide } from "@/components/Slides/RobotMetricsSlide";
import { VideoBackgroundSlide } from "@/components/Slides/VideoBackgroundSlide";
import { AdoptionPlanSlide } from "@/components/Slides/AdoptionPlanSlide";

const Index = () => {
  return (
    <SliderContainer>
      {/* Slide 1: Hero */}
      <HeroSlide />
      
      {/* Slide 2: Index */}
      <IndexSlide />
      
      {/* Slide 3: Executive Summary */}
      <ExecutiveSummarySlide />
      
      {/* Slide 4: Overview */}
      <OverviewSlide />
      
      {/* Slide 5: Strategic Goals & Key Challenges */}
      <GoalsAndChallengesSlide />
      
      {/* Slide 6: Strategy */}
      <StrategySlide />
      
      {/* Slide 7: SWOT */}
      <SWOTSlide />
      
      {/* Slide 8: Implementation Roadmap */}
      <ImplementationRoadmapSlide />
      
      {/* Slide 9: Initiation, Piloting & Implementation */}
      <InitiationPilotingSlide />
      
      {/* Slide 10: Pilot Projects */}
      <PilotProjectsSlide />

      
      {/* Slide 12: Tile Paving Robot Case Study */}
      <InnovoIISlide />
      
      {/* Slides 13-16: Project Progress & Area Covered */}
      <ProjectProgressSlide />
      <AreaCoveredSlide />
      <VideoBackgroundSlide />
      <TechDeploymentSlide />
      
      {/* Available Technology & Business Impact */}
      <RobotsOverviewSlide />
      
      {/* Slides 17-23: Individual Robot Metrics */}
      <RobotMetricsSlide
        title="Indoor Putty, Sanding & Paint Robot"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762315452/Final_2-Indoor_Putty_Sanding_Paint_Robot_mvzwb8.mp4"
        productivityIncrease="3 Times"
        timeSaving="60%"
        costSaving="53%"
      />
      <RobotMetricsSlide 
        title="Wall Cement Plaster Robot"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762315488/Final_3-Wall_Cement_Plaster_Robot_xlli80.mp4"
        productivityIncrease="21 Times"
        timeSaving="95%"
        costSaving="75%"
      />
      <RobotMetricsSlide 
        title="Concrete Levelling Robot"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762317204/Final_4-Concrete_Levelling_Robot_n84kpk.mp4"
        productivityIncrease="9.6 Times"
        timeSaving="89%"
        costSaving="50%"
      />
      <RobotMetricsSlide 
        title="Concrete Trowelling Robot"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762317212/Final_5-Concrete_Trowelling_Robot_ftkyhr.mp4"
        productivityIncrease="16 Times"
        timeSaving="92%"
        costSaving="60%"
      />
      <RobotMetricsSlide 
        title="Concrete Walls Grinding Robot"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762317197/Final_6-Concrete_Walls_Grinding_Robot_o0bdl9.mp4"
        productivityIncrease="2 Times"
        timeSaving="50%"
        costSaving="20%"
      />
      <RobotMetricsSlide 
        title="Rebar Tying Robot"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762317200/Final_7-Rebar_Tying_Robot_y2cr9z.mp4"
        productivityIncrease="1.25 Times"
        timeSaving="20%"
        costSaving="10%"
      />
      <RobotMetricsSlide 
        title="Intelligent Marking Robot"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762317204/final_8-Intelligent_Marking_Robot_lumkfp.mp4"
        productivityIncrease="3.5 Times"
        timeSaving="50%"
        costSaving="20%"
      />
      
      {/* Slide 24: Adoption Plan & Conclusion */}
      <AdoptionPlanSlide />
      
      {/* Slide 25: Strategic Roadmap */}
      <NewStrategicRoadmapSlide />
      
      {/* Slide 25: Conclusion */}
      <NewConclusionSlide />
      
      {/* Slide 26: Q&A */}
      <QASlide />
    </SliderContainer>
  );
};

export default Index;
