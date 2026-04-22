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
    <div className="relative flex flex-col items-center" style={{ width: 124, height: 124 }}>
      {/* Countdown box (shown while idle) */}
      {isIdle && (
        <div
          className="absolute -top-9 left-1/2 -translate-x-1/2 px-3 py-1 rounded-md font-bold border-[3px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '20px',
            letterSpacing: '0.06em',
            background: '#fff',
            color: '#ef4444',
            borderColor: '#ef4444',
            boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
            whiteSpace: 'nowrap',
          }}
        >
          {secondsLeft}S
        </div>
      )}

      {/* Star body */}
      <motion.button
        className="relative flex items-center justify-center rounded-full"
        style={{
          width: 110,
          height: 110,
          background: 'linear-gradient(135deg, #fef08a 0%, #ca8a04 100%)',
          border: '5px solid #78350f',
          boxShadow: '0 12px 24px rgba(0,0,0,0.6), inset 0 6px 12px rgba(255,255,255,0.6)',
          cursor: (disabled || !isIdle) ? 'default' : 'pointer',
        }}
        onClick={(disabled || !isIdle) ? undefined : onClick}
        whileHover={(!disabled && isIdle) ? { scale: 1.06 } : {}}
        whileTap={(!disabled && isIdle) ? { scale: 0.94 } : {}}
      >
        {/* Kawaii face */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="flex gap-[9px] mb-1.5">
            {/* Eyes */}
            <div className="w-[10px] h-[14px] bg-[#78350f] rounded-full" />
            <div className="w-[10px] h-[14px] bg-[#78350f] rounded-full" />
          </div>
          {/* Smile */}
          <div className="w-[14px] h-[8px] border-b-[3px] border-[#78350f] rounded-b-full" />
        </div>
      </motion.button>

      {/* Green plaque below star */}
      <div
        className="px-5 py-2 rounded-full text-center font-bold"
        style={{
          marginTop: -10,
          fontFamily: 'var(--font-arabic)',
          fontSize: '14px',
          fontWeight: 900,
          background: 'linear-gradient(to bottom, #10b981, #047857)',
          border: '4px solid #facc15',
          color: '#fff',
          textShadow: '0 2px 4px rgba(0,0,0,0.8)',
          boxShadow: '0 4px 8px rgba(0,0,0,0.6)',
          whiteSpace: 'nowrap',
          zIndex: 10
        }}
      >
        {isSpinning ? 'النتيجة قريبا' : 'حدد الوقت'}
      </div>
    </div>
  )
}
