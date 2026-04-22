/** Decorative wooden ferris-wheel spokes — rotate with the slots */

interface WheelSpokesProps {
  count?: number
  radius?: number
  size?: number
}

export function WheelSpokes({ count = 8, radius = 120, size = 300 }: WheelSpokesProps) {
  const cx = size / 2
  const cy = size / 2
  const angleStep = 360 / count

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
    >
      {/* Outer ring */}
      <circle
        cx={cx}
        cy={cy}
        r={radius + 18}
        stroke="#92400e"
        strokeWidth="8"
        fill="#b45309"
      />
      {/* Inner ring */}
      <circle
        cx={cx}
        cy={cy}
        r={38}
        fill="#92400e"
        stroke="#fbbf24"
        strokeWidth="4"
      />

      {/* Spokes */}
      {Array.from({ length: count }).map((_, i) => {
        const angle = (angleStep * i - 90) * (Math.PI / 180)
        const x2 = cx + Math.cos(angle) * (radius + 10)
        const y2 = cy + Math.sin(angle) * (radius + 10)
        return (
          <g key={i}>
            {/* Main spoke */}
            <line
              x1={cx}
              y1={cy}
              x2={x2}
              y2={y2}
              stroke="#92400e"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Spoke highlight */}
            <line
              x1={cx}
              y1={cy}
              x2={cx + Math.cos(angle) * (radius + 10) * 0.98}
              y2={cy + Math.sin(angle) * (radius + 10) * 0.98}
              stroke="rgba(255,255,255,0.15)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )
      })}

      {/* Hub bolts */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (45 * i) * (Math.PI / 180)
        return (
          <circle
            key={i}
            cx={cx + Math.cos(angle) * 24}
            cy={cy + Math.sin(angle) * 24}
            r={3}
            fill="#fbbf24"
          />
        )
      })}

      {/* Center hub */}
      <circle cx={cx} cy={cy} r={18} fill="#b45309" stroke="#fbbf24" strokeWidth="3" />
      <circle cx={cx} cy={cy} r={8} fill="#fbbf24" />
    </svg>
  )
}
