import { SliderContainer } from "@/components/Slider/SliderContainer";
import { HeroSlide } from "@/components/Slides/HeroSlide";
import { IndustryGapsSlide } from "@/components/Slides/IndustryGapsSlide";
import { KPISlide } from "@/components/Slides/KPISlide";
import { GuangzhouSlide } from "@/components/Slides/GuangzhouSlide";
import { VideoSlide } from "@/components/Slides/VideoSlide";
import { ClosingSlide } from "@/components/Slides/ClosingSlide";

const Index = () => {
  return (
    <SliderContainer>
      <HeroSlide />
      <IndustryGapsSlide />
      <KPISlide />
      <VideoSlide
        title="Floor Tiling Robotics"
        subtitle="Precision Automation for Perfect Results"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762073714/1-Tile_Paving_Robot_slhk4n.mp4"
      />
      <GuangzhouSlide />
      <VideoSlide
        title="Saadiyat Lagoons Project"
        subtitle="Delivering Excellence in Abu Dhabi"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762077942/Saadiyat_Lagoons_Project_ilmj4d.mp4"
        isBackground={true}
      />
      <VideoSlide
        title="St. Regis Residences"
        subtitle="Luxury Redefined Through Innovation"
        videoUrl="https://res.cloudinary.com/debbvreyw/video/upload/v1762077942/St._regis_Resedince_Project_pcnckr.mp4"
        isBackground={true}
      />
      <ClosingSlide />
    </SliderContainer>
  );
};

export default Index;
