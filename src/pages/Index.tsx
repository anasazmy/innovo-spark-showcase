import { SliderContainer } from "@/components/Slider/SliderContainer";
import { HeroSlide } from "@/components/Slides/HeroSlide";
import { ExecutiveSummarySlide } from "@/components/Slides/ExecutiveSummarySlide";
import { OverviewSlide } from "@/components/Slides/OverviewSlide";
import { IndustryGapsSlide } from "@/components/Slides/IndustryGapsSlide";
import { WhyRoboticsSlide } from "@/components/Slides/WhyRoboticsSlide";
import { StrategySlide } from "@/components/Slides/StrategySlide";
import { SWOTSlide } from "@/components/Slides/SWOTSlide";
import { ImplementationRoadmapSlide } from "@/components/Slides/ImplementationRoadmapSlide";
import { RobotsOverviewSlide } from "@/components/Slides/RobotsOverviewSlide";
import { GuangzhouSlide } from "@/components/Slides/GuangzhouSlide";
import { KPISlide } from "@/components/Slides/KPISlide";
import { VideoSlide } from "@/components/Slides/VideoSlide";
import { FinancialAnalysisSlide } from "@/components/Slides/FinancialAnalysisSlide";
import { FinancialChartSlide } from "@/components/Slides/FinancialChartSlide";
import { InnovoIISlide } from "@/components/Slides/InnovoIISlide";
import { ProjectProgressSlide } from "@/components/Slides/ProjectProgressSlide";
import { AreaCoveredSlide } from "@/components/Slides/AreaCoveredSlide";
import { TechDeploymentSlide } from "@/components/Slides/TechDeploymentSlide";
import { StrategicRoadmapSlide } from "@/components/Slides/StrategicRoadmapSlide";
import { ConclusionSlide } from "@/components/Slides/ConclusionSlide";
import { QASlide } from "@/components/Slides/QASlide";
import { BackgroundVideoSlide } from "@/components/Slides/BackgroundVideoSlide";

const Index = () => {
  return (
    <SliderContainer>
      {/* Slide 1: Hero */}
      <HeroSlide />
      
      {/* Slide 2: Executive Summary */}
      <ExecutiveSummarySlide />
      
      {/* Slide 3: Overview */}
      <OverviewSlide />
      
      {/* Slide 4: Industry Gaps */}
      <IndustryGapsSlide />
      
      {/* Slide 5: Why Robotics (NEW) */}
      <WhyRoboticsSlide />
      
      {/* Slide 6: Strategy */}
      <StrategySlide />
      
      {/* Slide 7: SWOT */}
      <SWOTSlide />
      
      {/* Slide 8: Implementation Roadmap (Updated) */}
      <ImplementationRoadmapSlide />
      
      {/* Slide 9: Robots Overview */}
      <RobotsOverviewSlide />
      
      {/* Slide 10: Guangzhou */}
      <GuangzhouSlide />
      
      {/* Slide 11: KPI (with See Details button) */}
      <KPISlide />
      
      {/* Slide 12: Floor Tiling Video */}
      <VideoSlide
        title="Floor Tilling Robotics"
        subtitle="Precision Automation for Perfect Results"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762071655/1-Tile_Paving_Robot_g8hhxl.mp4"
      />
      
      {/* Slide 13: Internal Paint Video */}
      <VideoSlide
        title="Internal Paint Robot"
        subtitle="Automated Interior Finishing"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762072252/2-Indoor_Painting_Spraying_Wall_Celling_m2fprr.mp4"
      />
      
      {/* Slide 14-15: Wall Plaster Videos */}
      <VideoSlide
        title="Wall Cement Plaster Robot"
        subtitle="Precision Plastering Technology"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762072731/6-PLASTERING_ROBOT_1_ecoggz.mp4"
      />
      <VideoSlide
        title="Wall Cement Plaster Robot"
        subtitle="Precision Plastering Technology (Part 2)"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762072725/6-PLASTERING_ROBOT_2_zdpomk.mp4"
      />
      
      {/* Slide 16: Concrete Levelling Video */}
      <VideoSlide
        title="Concrete Levelling Robot"
        subtitle="Perfect Surface Levelling"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762072902/7-Concrete_Leveling_Robot_bdey3k.mp4"
      />
      
      {/* Slide 17-19: Concrete Trowelling Videos */}
      <VideoSlide
        title="Concrete Trowelling Robot"
        subtitle="Smooth Finish Technology"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073211/7-Concrete_Trowel_Robot_p3mvbw.mp4"
      />
      <VideoSlide
        title="Concrete Trowel / Levelling / Grinding"
        subtitle="Integrated Operations (Part 1)"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073215/7-Concrete_Trowel-Leveling-Grinding_Robot_1_l1huhv.mp4"
      />
      <VideoSlide
        title="Concrete Trowel / Levelling / Grinding"
        subtitle="Integrated Operations (Part 2)"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073217/7-Concrete_Trowel-Leveling-Grinding_Robot_2_pg0lnr.mp4"
      />
      
      {/* Slide 20: Walls Grinding Video */}
      <VideoSlide
        title="Concrete Walls Grinding Robot"
        subtitle="Surface Preparation Excellence"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073374/7-Concrete_Grinding_Robot_zhdk2k.mp4"
      />
      
      {/* Slide 21: Rebar Tying Video */}
      <VideoSlide
        title="Rebar Tying Robot"
        subtitle="Reinforcement Automation"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762072385/3-Rebar_Tying_Robot_vdkjwd.mp4"
      />
      
      {/* Slide 22: Intelligent Marking Video */}
      <VideoSlide
        title="Intelligent Marking Robot"
        subtitle="Precision Layout Technology"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073566/4-Intelligent_Marking_Robot_qsqy6j.mp4"
      />
      
      {/* Slide 23: Inspection Drone Video */}
      <VideoSlide
        title="Inspection Drone"
        subtitle="Aerial Monitoring & Quality Control"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073721/8-Site_Inspection_Drones_wlqdzq.mp4"
      />
      
      {/* Slide 24: Saadiyat Lagoons Case Study */}
      <BackgroundVideoSlide 
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762089648/94fb62c0-cda4-4b4b-bafc-52038b0de304_nwmmb1.mp4"
        title="Saadiyat Lagoons Project"
        subtitle="Case Study"
      />
      
      {/* Slide 25: St. Regis Residences Case Study */}
      <BackgroundVideoSlide 
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762089648/d2ed31cb-80fd-4486-9950-4da70a319be5_o7glyb.mp4"
        title="St. Regis Residences"
        subtitle="Case Study"
      />
      
      {/* Slide 26: Innovo II Product */}
      <InnovoIISlide />
      
      {/* Slide 27: Financial Analysis (with See Details button) */}
      <FinancialAnalysisSlide />
      
      {/* Slide 28: Financial Chart */}
      <FinancialChartSlide />
      
      {/* Slide 29: Saadiyat Lagoons Case Study - Major Project Progress */}
      <ProjectProgressSlide />
      
      {/* Slide 30: Area Covered & Productivity (Saadiyat Lagoons) */}
      <AreaCoveredSlide />
      
      {/* Slide 31: Major Project Video — Technology Deployment */}
      <TechDeploymentSlide />
      
      {/* Slide 32: St. Regis Residences Case Study */}
      <BackgroundVideoSlide 
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762089648/d2ed31cb-80fd-4486-9950-4da70a319be5_o7glyb.mp4"
        title="St. Regis Residences"
        subtitle="Case Study"
      />
      
      {/* Slide 33: Area Covered & Productivity (St. Regis) */}
      <AreaCoveredSlide />
      
      {/* Slide 34: Strategic Roadmap (Auto-scrolling) */}
      <StrategicRoadmapSlide />
      
      {/* Slide 35: Conclusion (Redesigned to fit) */}
      <ConclusionSlide />
      
      {/* Slide 36: Q&A and Thanks (PDF Download enabled) */}
      <QASlide />
    </SliderContainer>
  );
};

export default Index;
