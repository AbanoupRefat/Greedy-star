import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import type { BetAmount } from '@/types/game'
import { BET_AMOUNTS } from '@/types/game'

// Note: I replaced this with an inline DiamondIcon to match your image exactly. 
// You can switch back to this import if you prefer your own icon component.
// import { CoinIcon } from '@/components/ui/CoinIcon'

interface ChipButtonProps {
  amount: BetAmount
  isActive: boolean
  onClick: () => void
  disabled?: boolean
}

function formatLabel(amount: number): string {
  // Matches the image by showing full numbers up to 10,000 without the "K" formatting
  if (amount >= 1_000_000) return `${amount / 1_000_000}M`
  return amount.toString()
}

// Inline SVG to match the blue diamonds from your reference image
const DiamondIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm">
    <path d="M12 2L2 8L12 22L22 8L12 2Z" fill="#8ef1ff" stroke="#2e8ab5" strokeWidth="1" strokeLinejoin="round"/>
    <path d="M2 8H22" stroke="#2e8ab5" strokeWidth="1"/>
    <path d="M12 2L7 8L12 22L17 8L12 2Z" stroke="#2e8ab5" strokeWidth="1" strokeLinejoin="round"/>
    <path d="M12 2V22" stroke="#2e8ab5" strokeWidth="1"/>
  </svg>
)

function ChipButton({ amount, isActive, onClick, disabled }: ChipButtonProps) {
  const label = formatLabel(amount)

  return (
    <motion.button
      id={`chip-btn-${amount}`}
      onClick={onClick}
      disabled={disabled}
      // When tapped, the button pushes all the way down and the shadow disappears
      whileTap={!disabled ? { y: 6, boxShadow: "0px 0px 0px transparent" } : undefined}
      // Active state pushes down slightly compared to inactive
      animate={{
        y: isActive ? 2 : 0,
        boxShadow: isActive
          ? "0px 4px 0px #b38510, 0px 6px 5px rgba(0,0,0,0.4)" // Active gold 3D base
          : "0px 6px 0px #a0a4a8, 0px 8px 5px rgba(0,0,0,0.4)"  // Inactive silver 3D base
      }}
      className={cn(
        'relative flex-shrink-0 flex items-center justify-center gap-1.5 rounded-sm px-2',
        'transition-colors duration-200 border border-white/40 focus-visible:outline-none',
        disabled && 'opacity-50 cursor-not-allowed grayscale-[30%]',
        isActive
          ? 'bg-gradient-to-b from-[#ffef9e] via-[#f7d046] to-[#eeb62d]'
          : 'bg-gradient-to-b from-[#ffffff] via-[#f0f0f0] to-[#d6d8dd]'
      )}
      style={{
        minWidth: '85px',
        height: '46px',
      }}
      aria-label={`رهان ${label}`}
      aria-pressed={isActive}
    >
      {/* Glossy top overlay reflection */}
      <div 
        className="absolute inset-0 rounded-sm pointer-events-none"
        style={{
          boxShadow: isActive
            ? 'inset 0px 2px 2px rgba(255,255,255,0.8)'
            : 'inset 0px 2px 2px rgba(255,255,255,0.9)',
        }}
      />

      <DiamondIcon />

      <span
        className="tabular-nums leading-none font-bold relative z-10"
        style={{
          fontFamily: 'serif', // A cleaner font that matches the image text better
          fontSize: amount >= 10000 ? '14px' : '16px',
          color: '#5c3a21', // Dark brown text color matching the image
          textShadow: isActive ? '0px 1px 0px rgba(255,255,255,0.4)' : 'none'
        }}
        dir="ltr"
      >
        {label}
      </span>
    </motion.button>
  )
}

interface BettingBarProps {
  selectedBet: BetAmount
  onBetChange: (amount: BetAmount) => void
  disabled?: boolean
}

export function BettingBar({ selectedBet, onBetChange, disabled }: BettingBarProps) {
  return (
    <div className="w-full relative pb-3 mt-1">
      {/* Guide text */}
      <div
        className="text-center text-white font-bold mb-4 py-[6px] px-5 mx-auto w-fit"
        style={{
          fontFamily: 'var(--font-arabic)',
          fontSize: '14px',
          fontWeight: 700,
          background: 'linear-gradient(180deg, #16a34a 0%, #14532d 100%)',
          boxShadow: '0 4px 0 #052e16, 0 8px 10px rgba(0,0,0,0.4)',
          textShadow: '0 2px 2px rgba(0,0,0,0.6)',
          border: '2px solid #4ade80',
          clipPath: 'polygon(15% 0, 85% 0, 100% 50%, 85% 100%, 15% 100%, 0% 50%)',
        }}
        aria-label="تعليمات الرهان"
      >
        اختر مقدار الرهان ◂ اختر الطعام
      </div>

      {/* Wooden panel container matching the background in the photo */}
      <div className="mx-auto w-fit p-1.5 rounded-lg bg-[#d58d51] shadow-xl border-[3px] border-[#9c4c23]">
        <div 
          className="bg-[#823a13] rounded flex flex-row-reverse items-center justify-center p-3 gap-3"
          style={{ boxShadow: 'inset 0px 4px 8px rgba(0,0,0,0.4)' }}
          role="radiogroup"
          aria-label="مبالغ الرهان"
        >
          {[...BET_AMOUNTS].reverse().map((amount) => (
            <ChipButton
              key={amount}
              amount={amount}
              isActive={selectedBet === amount}
              onClick={() => onBetChange(amount)}
              disabled={disabled}
            />
          ))}
        </div>
      </div>
    </div>
  )
}