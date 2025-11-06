import { ReactNode } from "react";
import innovoBrandLogo from "@/assets/innovo-brand-logo.png";
import aquaCircles from "@/assets/aqua-circles.png";
import whiteCircles from "@/assets/white-circles.png";
import slateCircles from "@/assets/circles-slate.png";

interface SlideLayoutProps {
  children: ReactNode;
  className?: string;
  background?: "white" | "aqua";
  showCircles?: boolean;
  isHeroSlide?: boolean;
}

export const SlideLayout = ({
  children,
  className = "",
  background = "white",
  showCircles = true,
  isHeroSlide = false,
}: SlideLayoutProps) => {
  const bgClass = {
    white: "bg-white",
    aqua: "bg-[#9EF3EE]",
  }[background];

  const circleImage = background === "aqua" ? whiteCircles : slateCircles;

  return (
    <div className={`relative w-full h-full ${bgClass} ${className}`}>
      {/* Brand Circles Background */}
      {showCircles && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <img
            src={circleImage}
            alt=""
            className="absolute right-0 top-1/2 -translate-y-1/2 w-[35%] h-auto opacity-[0.15]"
          />
        </div>
      )}

      {/* Logo */}
      <div className="absolute top-4 left-4 md:top-6 md:left-6 z-10">
        <img
          src={innovoBrandLogo}
          alt="Innovo"
          className={isHeroSlide ? "h-20 md:h-32 w-auto" : "h-10 md:h-14 w-auto"}
        />
      </div>

      {/* Content - No scrolling, fit to viewport */}
      <div className="w-full h-full flex flex-col items-center justify-center px-4 py-16 md:px-8 md:py-20 lg:px-12 overflow-visible relative z-10">
        {children}
      </div>
    </div>
  );
};
