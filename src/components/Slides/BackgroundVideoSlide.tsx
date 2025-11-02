import { useEffect, useRef } from "react";

interface BackgroundVideoSlideProps {
  videoUrl: string;
}

const BackgroundVideoSlide = ({ videoUrl }: BackgroundVideoSlideProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay might be blocked; background video can remain paused until user interacts
      });
    }
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <video
        ref={videoRef}
        src={videoUrl}
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
};

export { BackgroundVideoSlide };
