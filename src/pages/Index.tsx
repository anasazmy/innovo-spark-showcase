import { SliderContainer } from "@/components/Slider/SliderContainer";
import { HeroSlide } from "@/components/Slides/HeroSlide";
import { ExecutiveSummarySlide } from "@/components/Slides/ExecutiveSummarySlide";
import { OverviewSlide } from "@/components/Slides/OverviewSlide";
import { IndustryGapsSlide } from "@/components/Slides/IndustryGapsSlide";
import { StrategySlide } from "@/components/Slides/StrategySlide";
import { SWOTSlide } from "@/components/Slides/SWOTSlide";
import { ImplementationRoadmapSlide } from "@/components/Slides/ImplementationRoadmapSlide";
import { RobotsOverviewSlide } from "@/components/Slides/RobotsOverviewSlide";
import { GuangzhouSlide } from "@/components/Slides/GuangzhouSlide";
import { KPISlide } from "@/components/Slides/KPISlide";
import { RobotShowcaseSlide } from "@/components/Slides/RobotShowcaseSlide";
import { VideoSlide } from "@/components/Slides/VideoSlide";
import { FinancialAnalysisSlide } from "@/components/Slides/FinancialAnalysisSlide";
import { FinancialChartSlide } from "@/components/Slides/FinancialChartSlide";
import { InnovoIISlide } from "@/components/Slides/InnovoIISlide";
import { ProjectProgressSlide } from "@/components/Slides/ProjectProgressSlide";
import { TechDeploymentSlide } from "@/components/Slides/TechDeploymentSlide";
import { ClosingSlide } from "@/components/Slides/ClosingSlide";
import floorTilingImg from "@/assets/robots/floor-tiling.png";
import internalPaintImg from "@/assets/robots/internal-paint.png";
import wallPlasterImg from "@/assets/robots/wall-plaster.png";
import concreteLevellingImg from "@/assets/robots/concrete-levelling.png";
import concreteTrowellingImg from "@/assets/robots/concrete-trowelling.png";
import wallsGrindingImg from "@/assets/robots/concrete-walls-grinding.png";
import rebarTyingImg from "@/assets/robots/rebar-tying.png";
import intelligentMarkingImg from "@/assets/robots/intelligent-marking.png";
import inspectionDroneImg from "@/assets/robots/inspection-drone.png";

const Index = () => {
  return (
    <SliderContainer>
      {/* Hero & Executive Summary */}
      <HeroSlide />
      <ExecutiveSummarySlide />
      
      {/* Overview & Context */}
      <OverviewSlide />
      <IndustryGapsSlide />
      
      {/* Strategy & Analysis */}
      <StrategySlide />
      <SWOTSlide />
      <ImplementationRoadmapSlide />
      
      {/* Technology Overview */}
      <RobotsOverviewSlide />
      <GuangzhouSlide />
      
      {/* Business Impact - Floor Tiling */}
      <KPISlide />
      <RobotShowcaseSlide
        title="Floor Tile Paving"
        robotName="P900"
        robotImage={floorTilingImg}
        humanProductivity="2.5 m²/hr"
        robotProductivity="13 m²/hr"
        humanManpower="5 masons + 5 Helpers"
        robotManpower="1 Mason + 1 Operator + 1 Helper"
        humanCost="AED 28"
        robotCost="AED 11"
        profit="AED 17 / m² = 60%"
      />
      <VideoSlide
        title="Floor Tilling Robotics"
        subtitle="Precision Automation for Perfect Results"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073714/1-Tile_Paving_Robot_slhk4n.mp4"
      />
      
      {/* Internal Paint */}
      <RobotShowcaseSlide
        title="Internal Walls/Ceiling Putty, Sanding & Paint"
        robotName="Internal Paint Robot"
        robotImage={internalPaintImg}
        description="Automated interior finishing solution for walls and ceilings"
      />
      <VideoSlide
        title="Internal Paint Robot"
        subtitle="Automated Interior Finishing"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073715/2-Indoor_Painting_Spraying_Wall_Celling_azbk0o.mp4"
      />
      
      {/* Wall Plaster */}
      <RobotShowcaseSlide
        title="Wall Cement Plaster"
        robotName="H301"
        robotImage={wallPlasterImg}
        description="Precision plastering for perfect wall finishes"
      />
      <VideoSlide
        title="Wall Cement Plaster Robot"
        subtitle="Precision Plastering Technology"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073717/6-PLASTERING_ROBOT_1_wvq3dx.mp4"
      />
      
      {/* Concrete Levelling */}
      <RobotShowcaseSlide
        title="Concrete Levelling"
        robotName="Concrete Levelling Robot"
        robotImage={concreteLevellingImg}
        description="Automated concrete surface levelling for superior flatness"
      />
      <VideoSlide
        title="Concrete Levelling Robot"
        subtitle="Perfect Surface Levelling"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073717/7-Concrete_Leveling_Robot_qfqxws.mp4"
      />
      
      {/* Concrete Trowelling */}
      <RobotShowcaseSlide
        title="Concrete Trowelling"
        robotName="Concrete Trowelling Robot"
        robotImage={concreteTrowellingImg}
        description="Automated trowelling for smooth concrete finishes"
      />
      <VideoSlide
        title="Concrete Trowelling Robot"
        subtitle="Smooth Finish Technology"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073718/7-Concrete_Trowel_Robot_zvbrnp.mp4"
      />
      
      {/* Walls Grinding */}
      <RobotShowcaseSlide
        title="Concrete Walls Grinding"
        robotName="Walls Grinding Robot"
        robotImage={wallsGrindingImg}
        description="Precision grinding for concrete wall surfaces"
      />
      <VideoSlide
        title="Concrete Walls Grinding Robot"
        subtitle="Surface Preparation Excellence"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073719/7-Concrete_Grinding_Robot_r9ixph.mp4"
      />
      
      {/* Rebar Tying */}
      <RobotShowcaseSlide
        title="Rebar Tying"
        robotName="HKCRC"
        robotImage={rebarTyingImg}
        description="Automated rebar tying for reinforcement work"
      />
      <VideoSlide
        title="Rebar Tying Robot"
        subtitle="Reinforcement Automation"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073715/3-Rebar_Tying_Robot_mfg2h6.mp4"
      />
      
      {/* Intelligent Marking */}
      <RobotShowcaseSlide
        title="Intelligent Marking"
        robotName="Intelligent Marking Robot"
        robotImage={intelligentMarkingImg}
        description="Precision layout and marking automation"
      />
      <VideoSlide
        title="Intelligent Marking Robot"
        subtitle="Precision Layout Technology"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073715/4-Intelligent_Marking_Robot_rgxuuw.mp4"
      />
      
      {/* Inspection Drone */}
      <RobotShowcaseSlide
        title="Inspection Drone"
        robotName="Inspection Drone System"
        robotImage={inspectionDroneImg}
        description="Advanced aerial inspection and monitoring"
      />
      <VideoSlide
        title="Inspection Drone"
        subtitle="Aerial Monitoring & Quality Control"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073721/8-Site_Inspection_Drones_wlqdzq.mp4"
      />
      
      {/* Case Studies */}
      <VideoSlide
        title="Saadiyat Lagoons Project"
        subtitle="Delivering Excellence in Abu Dhabi"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762089648/94fb62c0-cda4-4b4b-bafc-52038b0de304_nwmmb1.mp4"
        isBackground={true}
      />
      <VideoSlide
        title="St. Regis Residences"
        subtitle="Luxury Redefined Through Innovation"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762089648/d2ed31cb-80fd-4486-9950-4da70a319be5_o7glyb.mp4"
        isBackground={true}
      />
      
      {/* Innovo II Product */}
      <InnovoIISlide />
      
      {/* Financial Analysis */}
      <FinancialAnalysisSlide />
      <FinancialChartSlide />
      
      {/* Major Project Videos */}
      <ProjectProgressSlide />
      <ImplementationRoadmapSlide />
      <TechDeploymentSlide />
      
      {/* Closing */}
      <ClosingSlide />
    </SliderContainer>
  );
};

export default Index;
