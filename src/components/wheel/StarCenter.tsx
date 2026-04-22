import { motion } from 'framer-motion'

interface StarCenterProps {
  secondsLeft: number
  onClick?: () => void
  disabled?: boolean
  spinState: string
}

export function StarCenter({ secondsLeft, onClick, disabled, spinState }: StarCenterProps) {
  const isIdle     = spinState === 'idle'
  const isSpinning = spinState === 'spinning'

  return (
    <div className="relative flex justify-center items-center">
      <motion.button
        className="relative flex items-center justify-center rounded-full overflow-hidden outline-none"
        style={{
          width: 140,
          height: 140,
          background: '#064e3b', // Deep green interior background
          border: '6px solid #fbbf24', // Gold rim
          boxShadow: '0 0 0 6px #d97706, inset 0 8px 16px rgba(0,0,0,0.6)', // Outer orange rim + inner shadow
          cursor: (disabled || !isIdle) ? 'default' : 'pointer',
        }}
        onClick={(disabled || !isIdle) ? undefined : onClick}
        whileHover={(!disabled && isIdle) ? { scale: 1.05 } : {}}
        whileTap={(!disabled && isIdle) ? { scale: 0.95 } : {}}
      >
        {/* Dark Teal Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#047857_0%,#064e3b_100%)] opacity-80" />

        {/* 3D Cute Star Character */}
        <div 
          className="absolute flex justify-center items-center" 
          style={{ 
            top: '8%', // Shifted towards top half so it peeks over the green base
            transform: 'translateY(5px)'
          }}
        >
          <svg width="105" height="105" viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 -4px 6px rgba(0,0,0,0.4))' }}>
            <defs>
              <linearGradient id="starGradBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="50%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#eab308" />
              </linearGradient>
            </defs>
            {/* Base Star Shape (uses thick stroke for perfectly rounded, chubby corners) */}
            <path 
              d="M50 18 L60 38 L82 41 L66 57 L70 78 L50 68 L30 78 L34 57 L18 41 L40 38 Z" 
              fill="url(#starGradBody)" 
              stroke="url(#starGradBody)" 
              strokeWidth="14" 
              strokeLinejoin="round" 
            />
            {/* Cheek Blush */}
            <ellipse cx="29" cy="52" rx="4.5" ry="3.5" fill="#f87171" transform="rotate(-15 29 52)" />
            <ellipse cx="71" cy="52" rx="4.5" ry="3.5" fill="#f87171" transform="rotate(15 71 52)" />
            
            {/* Eyes */}
            <circle cx="41" cy="46" r="4.5" fill="#000" />
            <circle cx="59" cy="46" r="4.5" fill="#000" />
            
            {/* Tiny "3"-ish Nose (angled curve) */}
            <path d="M49 48 Q52 49 49 51" stroke="#000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            
            {/* Open Mouth (Pink Oval) */}
            <ellipse cx="50" cy="56" rx="3.5" ry="5.5" fill="#f43f5e" />
            <ellipse cx="50" cy="57" rx="2" ry="3" fill="#fda4af" /> {/* inner tongue highlight */}
          </svg>
        </div>

        {/* Lower Green Panel Overlay */}
        <div 
          className="absolute bottom-0 w-full flex flex-col items-center justify-start z-10"
          style={{
            height: '48%', // Covers bottom half
            background: 'linear-gradient(to bottom, #16a34a 0%, #15803d 100%)',
            borderTop: '3px solid #064e3b', // distinct line where it overlaps star
            boxShadow: 'inset 0 4px 6px rgba(255,255,255,0.1)',
            paddingTop: '6px',
          }}
        >
          {/* Label Text */}
          <span 
            className="text-white z-20 whitespace-nowrap" 
            style={{ 
              fontSize: '14px', 
              fontWeight: 800, 
              letterSpacing: '0.02em',
              textShadow: '0 1px 2px rgba(0,0,0,0.6)',
              marginBottom: '-2px'
            }}
          >
            {isSpinning ? 'النتيجة قريب' : 'حدد الوقت'}
          </span>
          
          {/* Numbers Countdown */}
          <span 
            className="z-20 tabular-nums drop-shadow-md"
            style={{ 
              color: '#fef08a', // bright yellow
              fontFamily: 'var(--font-arcade)',
              fontSize: '32px', 
              fontWeight: 900, 
              lineHeight: 1,
              textShadow: '0 2px 4px rgba(0,0,0,0.8), 0 0 10px rgba(253,224,71,0.4)',
            }}
          >
            {secondsLeft}S
          </span>
        </div>
      </motion.button>
    </div>
  )
}
