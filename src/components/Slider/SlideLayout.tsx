import { ReactNode } from "react";
import innovoLogo from "@/assets/innovo-logo.png";
import innovoLogoDark from "@/assets/innovo-logo-dark.png";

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

  const isDark = background === "dark";

  return (
    <div className={`relative w-full h-full ${bgClass} ${className}`}>
      {/* Logo with backdrop for dark slides */}
      <div className="absolute top-4 left-4 md:top-8 md:left-8 z-10">
        {isDark && (
          <div className="absolute inset-0 -m-0.5 bg-white/5 backdrop-blur-sm rounded-md" />
        )}
        <img
          src={isDark ? innovoLogoDark : innovoLogo}
          alt="Innovo"
          className={`${isDark ? 'h-6' : 'h-16'} w-auto opacity-90 relative z-10`}
        />
      </div>

      {/* Content - Scrollable on mobile */}
      <div className="w-full h-full flex flex-col items-center justify-center px-4 py-20 md:px-8 md:py-24 lg:px-16 overflow-y-auto">
        {children}
      </div>
    </div>
  );
};
