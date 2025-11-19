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
        videoUrl="https://cdn.iomovo.io/7WXoV4Z8hZ7QsNaPDic7GWDURylJUMwL_F5p0KRDP5U/Final%202-Indoor%20Putty%2C%20Sanding%20%26%20Paint%20Robot.mp4"
        productivityIncrease="3 Times"
        timeSaving="67%"
        costSaving="71%"
        humanProductivity="120 m2/Day"
        robotProductivity="360 m2/Day"
        humanTimeRate="15 m2/hr"
        robotTimeRate="45 m2/hr"
        humanCostRate="12 AED/m2"
        robotCostRate="3.42 AED/m2"
      />
      <RobotMetricsSlide 
        title="Wall Cement Plaster Robot"
        videoUrl="https://cdn.iomovo.io/P_1vd2r_JnHRzdA0Vmon3QiILA87Bw5oOGGMBAO6rbU/Final%203-Wall%20Cement%20Plaster%20Robot.mp4"
        productivityIncrease="10 Times"
        timeSaving="90%"
        costSaving="72%"
        humanProductivity="25 m2/Day"
        robotProductivity="250 m2/Day"
        humanTimeRate="3.125 m2/hr"
        robotTimeRate="30 m2/hr"
        humanCostRate="20 AED/m2"
        robotCostRate="5.7 AED/m2"
      />
      <RobotMetricsSlide 
        title="Concrete Levelling Robot"
        videoUrl="https://cdn.iomovo.io/5aqqKBCuwgbFeRQR8adh628zW2XtD5edW3rvNjFSrSo/Final%204-Concrete%20Levelling%20Robot.mp4"
        productivityIncrease="3 Times"
        timeSaving="70%"
        costSaving="61%"
        humanProductivity="150 m2/Day"
        robotProductivity="500 m2/Day"
        humanTimeRate="18.75 m2/hr"
        robotTimeRate="62.5 m2/hr"
        humanCostRate="3 AED/m2"
        robotCostRate="1.18 AED/m2"
      />
      <RobotMetricsSlide 
        title="Concrete Trowelling Robot"
        videoUrl="https://cdn.iomovo.io/02eOfAAADupKV4AY4NQeVmGNxuztSfM2L5QYT52mTkI/Final%205-Concrete%20Trowelling%20Robot.mp4"
        productivityIncrease="4 Times"
        timeSaving="75%"
        costSaving="70%"
        humanProductivity="250 m2/Day"
        robotProductivity="1000 m2/Day"
        humanTimeRate="31.25 m2/hr"
        robotTimeRate="125 m2/hr"
        humanCostRate="2 AED/m2"
        robotCostRate="0.6 AED/m2"
      />
      <RobotMetricsSlide 
        title="Concrete Walls Grinding Robot"
        videoUrl="https://cdn.iomovo.io/yHXNAtX4GsOhXeDoufYg5_I5S_OMTsmAVTsPxkQk1sM/Final%206-Concrete%20Walls%20Grinding%20Robot.mp4"
        productivityIncrease="2 Times"
        timeSaving="55%"
        costSaving="45%"
        humanProductivity="45 m2/Day"
        robotProductivity="100 m2/Day"
        humanTimeRate="5.6 m2/hr"
        robotTimeRate="12.5 m2/hr"
        humanCostRate="8 AED/m2"
        robotCostRate="4.4 AED/m2"
      />
      <RobotMetricsSlide 
        title="Rebar Tying Robot"
        videoUrl="https://cdn.iomovo.io/2Qr7IDNQ7PX-5vsRBZ-0mzFvX5qmd95X05jidGhQ7Uo/Final%207-Rebar%20Tying%20Robot.mp4"
        productivityIncrease="1.25 Times"
        timeSaving="20%"
        costSaving="0%"
        humanProductivity="72 m2/Day"
        robotProductivity="90 m2/Day"
        humanTimeRate="9 m2/hr"
        robotTimeRate="11.25 m2/hr"
        humanCostRate="1.23 AED/m2"
        robotCostRate="4.39 AED/m2"
      />
      <RobotMetricsSlide 
        title="Intelligent Scribing Robot"
        videoUrl="https://cdn.iomovo.io/7y8vTHVZp9k5pIpgBgnoga9SGRFuUbMe-jHhoRALbaY/final%208-Intelligent%20Marking%20Robot.mp4"
        productivityIncrease="3.5 Times"
        timeSaving="71%"
        costSaving="72%"
        humanProductivity="200 m2/Day"
        robotProductivity="700 m2/Day"
        humanTimeRate="25 m2/hr"
        robotTimeRate="87.5 m2/hr"
        humanCostRate="2.12 AED/m2"
        robotCostRate="0.6 AED/m2"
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
