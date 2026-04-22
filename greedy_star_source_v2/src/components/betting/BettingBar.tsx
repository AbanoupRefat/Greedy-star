import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import type { BetAmount } from '@/types/game'
import { BET_AMOUNTS } from '@/types/game'

// Import the real SVG assets
import diamondIcon from '@/assets/icons/diamond.svg'
import woodPanelBg from '@/assets/icons/wood-panel.svg'

interface ChipButtonProps {
  amount: BetAmount
  isActive: boolean
  onClick: () => void
  disabled?: boolean
}

function ChipButton({ amount, isActive, onClick, disabled }: ChipButtonProps) {
  const label = amount.toLocaleString('ar-EG')

  return (
    <motion.button
      id={`chip-btn-${amount}`}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'relative flex flex-row items-center justify-center gap-1.5',
        'font-bold transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80]',
        disabled && 'opacity-50 cursor-not-allowed',
        isActive ? 'z-10' : 'z-0'
      )}
      style={{
        width: 72,
        height: 36,
        // The background uses the wood SVG panel for active, silver filter for inactive
        backgroundImage: `url(${woodPanelBg})`,
        backgroundSize: '100% 100%',
        // Grayscale out inactive chips slightly to pop the active one
        filter: isActive ? 'none' : 'grayscale(100%) brightness(0.85)',
      }}
      aria-label={`رهان ${label} ماس`}
      aria-pressed={isActive}
      whileTap={!disabled ? {
        scale: 0.9,
        transition: { duration: 0.1 }
      } : {}}
      animate={isActive ? {
        y: -6,
        scale: 1.15,
        transition: { duration: 0.2, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] }
      } : {
        y: 0,
        scale: 1,
        transition: { duration: 0.2 }
      }}
    >
      <span
        className="text-white tabular-nums leading-none"
        style={{
          fontFamily: 'var(--font-arcade)',
          fontSize: amount >= 10000 ? '8px' : '10px',
          letterSpacing: amount >= 10000 ? '0.02em' : '0.05em',
          textShadow: '0 1px 3px rgba(0,0,0,0.9), 0 0 6px rgba(251,191,36,0.4)'
        }}
        dir="ltr"
      >
        {label}
      </span>
      {/* 3D Blue Diamond SVG */}
      <img src={diamondIcon} alt="diamond" className="w-5 h-5 drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]" />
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
    <div className="w-full relative pb-4">
      {/* Guide text */}
      <div
        className="text-center text-white font-bold mb-3 py-1 px-4 mx-auto w-fit"
        style={{
          fontFamily: 'var(--font-arabic)',
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.04em',
          background: 'linear-gradient(to right, transparent, rgba(16, 185, 129, 0.8), transparent)',
          textShadow: '0 1px 4px rgba(0,0,0,0.9)'
        }}
        aria-label="تعليمات الرهان"
      >
        اختر مقدار الرهان ◂ اختر الطعام
      </div>

      {/* A large wooden stand behind the chips */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-b from-[#8b4513] to-[#5c2e0b] rounded-t-xl border-t-2 border-[#d2691e] shadow-[inset_0_4px_8px_rgba(0,0,0,0.4)]" />

      {/* Chip buttons row */}
      <div
        className="relative flex flex-row-reverse items-end justify-center w-full px-2"
        role="radiogroup"
        aria-label="مبالغ الرهان"
      >
        {/* We map in correct order for UI, but row-reverse flips them so largest is right or left */}
        {[...BET_AMOUNTS].reverse().map((amount, i) => (
          <div key={amount} className={cn("relative mx-auto", i !== 0 && "-ml-2")}>
            <ChipButton
              amount={amount}
              isActive={selectedBet === amount}
              onClick={() => onBetChange(amount)}
              disabled={disabled}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
