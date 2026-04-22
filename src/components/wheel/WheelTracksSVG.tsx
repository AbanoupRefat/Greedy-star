export function WheelTracksSVG() {
  return (
    <svg
      className="absolute inset-0 z-0 pointer-events-none w-full h-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="trackWood" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8B4513" />
          <stop offset="100%" stopColor="#5D2A0C" />
        </linearGradient>

        <linearGradient id="trackGold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        <linearGradient id="slatWood" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4A2006" />
          <stop offset="50%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#4A2006" />
        </linearGradient>

        <pattern id="checkeredFloor" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="scale(1 0.6)">
          <rect width="12" height="12" fill="#ef4444" />
          <rect width="6" height="6" fill="#b91c1c" />
          <rect x="6" y="6" width="6" height="6" fill="#b91c1c" />
        </pattern>
      </defs>

      {/* Checkerboard Floor platform */}
      {/* Giving it a perspective effect by clipping it to the bottom area */}
      <polygon
        points="-10,85 110,85 120,105 -20,105"
        fill="url(#checkeredFloor)"
      />
      
      {/* Front lip for the floor to give it depth */}
      <rect x="-10" y="85" width="120" height="3" fill="#7f1d1d" opacity="0.6" />

      {/* Horizontal Slats Behind Tracks */}
      {/* Top slat */}
      <polygon
        points="32,35 68,35 68,38 32,38"
        fill="url(#slatWood)"
        stroke="#451a03"
        strokeWidth="0.5"
      />
      {/* Middle slat */}
      <polygon
        points="22,60 78,60 78,64 22,64"
        fill="url(#slatWood)"
        stroke="#451a03"
        strokeWidth="0.5"
      />
      {/* Bottom slat */}
      <polygon
        points="14,80 86,80 86,86 14,86"
        fill="url(#slatWood)"
        stroke="#451a03"
        strokeWidth="0.5"
      />

      {/* Left Track A-Frame */}
      <polygon
        points="43,15 37,15 10,95 24,95"
        fill="url(#trackWood)"
        stroke="url(#trackGold)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Right Track A-Frame */}
      <polygon
        points="57,15 63,15 90,95 76,95"
        fill="url(#trackWood)"
        stroke="url(#trackGold)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Base Mounts / Caps at the bottom of the tracks */}
      <path d="M 8,95 L 26,95 L 24,100 L 10,100 Z" fill="#4B5563" stroke="#1F2937" strokeWidth="0.5" />
      <path d="M 74,95 L 92,95 L 90,100 L 76,100 Z" fill="#4B5563" stroke="#1F2937" strokeWidth="0.5" />
    </svg>
  )
}
