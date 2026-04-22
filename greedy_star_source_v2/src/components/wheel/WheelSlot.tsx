import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { foodIcons } from '@/assets/icons/FoodIcons'
import type { FoodItem } from '@/types/game'

const JOY_BOUNCE: [number, number, number, number] = [0.34, 1.56, 0.64, 1]

interface WheelSlotProps {
  item: FoodItem
  isWinner: boolean
  /** Angle in degrees for positioning around the wheel (0 = top) */
  angle: number
  /** Radius from center in px */
  radius: number
  /** Center of wheel in px (used for absolute positioning math) */
  wheelSize: number
}

export function WheelSlot({ item, isWinner, angle, radius, wheelSize }: WheelSlotProps) {
  const cx = wheelSize / 2
  const cy = wheelSize / 2
  const rad = (angle - 90) * (Math.PI / 180)
  const x = cx + Math.cos(rad) * radius
  const y = cy + Math.sin(rad) * radius

  const Icon = foodIcons[item.iconKey]

  return (
    <motion.div
      className={cn(
        'absolute flex flex-col items-center justify-center',
        'rounded-full border-4 border-[#fbbf24]',
        'bg-gradient-to-b from-[#fb923c] to-[#ea580c]',
        'shadow-[0_4px_12px_rgba(0,0,0,0.4),inset_0_2px_4px_rgba(255,255,255,0.2)]',
        'select-none cursor-default',
        isWinner && 'slot-winning',
      )}
      style={{
        width: 72,
        height: 72,
        left: x - 36,
        top: y - 36,
        position: 'absolute',
      }}
      animate={isWinner ? {
        scale: [1, 1.25, 1.1],
        transition: {
          duration: 0.5,
          ease: JOY_BOUNCE,
          times: [0, 0.6, 1],
        }
      } : {}}
      whileHover={{ scale: 1.05 }}
    >
      {/* Food icon */}
      <Icon className="w-9 h-9 mb-0.5" />

      {/* Arabic label */}
      <span
        className="text-white font-bold leading-none"
        style={{
          fontFamily: 'var(--font-arabic)',
          fontSize: '9px',
          textShadow: '0 1px 2px rgba(0,0,0,0.6)',
        }}
      >
        {item.nameAr}
      </span>

      {/* Multiplier */}
      <span
        className="text-white font-bold leading-none"
        style={{
          fontFamily: 'var(--font-arabic)',
          fontSize: '8px',
          textShadow: '0 1px 2px rgba(0,0,0,0.6)',
        }}
      >
        {item.multiplier}×
      </span>

      {/* Winner green ring overlay */}
      {isWinner && (
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-[#4ade80]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: JOY_BOUNCE }}
        />
      )}
    </motion.div>
  )
}
