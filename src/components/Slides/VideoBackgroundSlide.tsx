import { useEffect, useRef } from "react";

export const VideoBackgroundSlide = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay prevented
      });
    }
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <video
        ref={videoRef}
        src="https://res.cloudinary.com/debbvreyw/video/upload/v1762080806/da106483-9f5b-4f82-8ac9-499808343d26_rablcg.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
};
