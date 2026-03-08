// ConcentricCircles — reusable decorative SVG keyline component
// Usage: <ConcentricCircles color="#9ef3ee" size={800} rings={10} />

interface ConcentricCirclesProps {
  /** Stroke colour for all rings */
  color?: string;
  /** Overall SVG width/height in px */
  size?: number;
  /** Number of concentric rings */
  rings?: number;
  /** SVG stroke-width (delicate by default) */
  strokeWidth?: number;
  /** Additional className for positioning */
  className?: string;
}

export const ConcentricCircles = ({
  color = '#9ef3ee',
  size = 700,
  rings = 10,
  strokeWidth = 0.5,
  className = '',
}: ConcentricCirclesProps) => {
  const center = size / 2;
  const maxRadius = size / 2;
  const spacing = maxRadius / rings;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      // Allow circles to bleed outside SVG bounds when cropped by parent overflow
      style={{ overflow: 'visible' }}
    >
      {Array.from({ length: rings }, (_, i) => {
        const radius = spacing * (i + 1);
        return (
          <circle
            key={i}
            cx={center}
            cy={center}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
          />
        );
      })}
    </svg>
  );
};
