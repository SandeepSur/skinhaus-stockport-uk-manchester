export function FloorPlanLines({
  className = "",
  strokeColor = "currentColor",
  strokeWidth = 2,
}: {
  className?: string;
  strokeColor?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer square house */}
      <rect
        data-fp-line
        x="2"
        y="2"
        width="396"
        height="396"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
      />
      {/* Main vertical dividing wall */}
      <line
        data-fp-line
        x1="220"
        y1="2"
        x2="220"
        y2="398"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
      />
      {/* Left column horizontal walls: Face (0-180), Laser (180-280), Body (280-400) */}
      <line
        data-fp-line
        x1="2"
        y1="180"
        x2="220"
        y2="180"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
      />
      <line
        data-fp-line
        x1="2"
        y1="280"
        x2="220"
        y2="280"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
      />
      {/* Right column horizontal wall: Skin (0-230), Massage (230-400) */}
      <line
        data-fp-line
        x1="220"
        y1="230"
        x2="398"
        y2="230"
        stroke={strokeColor}
        strokeWidth={strokeWidth}
      />
    </svg>
  );
}
