import { ReactNode } from "react";
import innovoLogo from "@/assets/innovo-logo.png";

interface SlideLayoutProps {
  children: ReactNode;
  className?: string;
  background?: "light" | "dark" | "gradient";
}

export const SlideLayout = ({
  children,
  className = "",
  background = "light",
}: SlideLayoutProps) => {
  const bgClass = {
    light: "bg-background",
    dark: "bg-secondary",
    gradient: "bg-gradient-to-br from-background via-muted to-background",
  }[background];

  return (
    <div className={`relative w-full h-full ${bgClass} ${className}`}>
      {/* Logo */}
      <div className="absolute top-8 left-8 z-10">
        <img
          src={innovoLogo}
          alt="Innovo"
          className="h-12 w-auto opacity-90"
        />
      </div>

      {/* Content */}
      <div className="w-full h-full flex flex-col items-center justify-center px-8 md:px-16 lg:px-24">
        {children}
      </div>
    </div>
  );
};
