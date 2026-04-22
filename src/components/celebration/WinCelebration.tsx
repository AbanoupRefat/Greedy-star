import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { SpinResult } from '@/types/game'
import { foodIcons } from '@/assets/icons/FoodIcons'
import { CoinIcon } from '@/components/ui/CoinIcon'

interface WinCelebrationProps {
  result: SpinResult
  show: boolean
  onDismiss: () => void
  totalBet: number
}

function FunkyStar({ size = 80 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.5))' }}>
      <defs>
        <linearGradient id="sg2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#eab308" />
        </linearGradient>
      </defs>
      <path d="M50 18 L60 38 L82 41 L66 57 L70 78 L50 68 L30 78 L34 57 L18 41 L40 38 Z"
        fill="url(#sg2)" stroke="#ca8a04" strokeWidth="2" strokeLinejoin="round" />
      <ellipse cx="30" cy="53" rx="5" ry="3.5" fill="#f87171" transform="rotate(-15 30 53)" />
      <ellipse cx="70" cy="53" rx="5" ry="3.5" fill="#f87171" transform="rotate(15 70 53)" />
      <circle cx="41" cy="46" r="5" fill="#1a1a1a" />
      <circle cx="59" cy="46" r="5" fill="#1a1a1a" />
      <circle cx="42" cy="44" r="2" fill="#fff" />
      <circle cx="60" cy="44" r="2" fill="#fff" />
      <path d="M44 54 Q50 59 56 54" stroke="#000" strokeWidth="2" strokeLinecap="round" fill="none" />
      <ellipse cx="50" cy="60" rx="4" ry="6" fill="#f43f5e" />
      <ellipse cx="50" cy="61" rx="2.5" ry="3.5" fill="#fda4af" />
    </svg>
  )
}

function Confetti() {
  const pieces = Array.from({ length: 18 }, (_, i) => ({
    x: `${(i / 17) * 100}%`,
    color: ['#fde047', '#f97316', '#ef4444', '#4ade80', '#60a5fa', '#e879f9'][i % 6],
    delay: (i * 0.12) % 1.5,
    duration: 1.2 + (i % 4) * 0.3,
  }))
  return (
    <div className="absolute inset-x-0 top-0 h-20 overflow-hidden pointer-events-none">
      {pieces.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-sm"
          style={{ left: p.x, background: p.color, top: -8 }}
          animate={{ y: [0, 80], rotate: [0, 360], opacity: [1, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeIn' }}
        />
      ))}
    </div>
  )
}

interface WinnerProps { rank: 1 | 2 | 3; name: string; amount: string; elevated?: boolean }
function Winner({ rank, name, amount, elevated }: WinnerProps) {
  const medalColor = rank === 1 ? '#f59e0b' : rank === 2 ? '#9ca3af' : '#b45309'
  const borderColor = rank === 1 ? '#fbbf24' : rank === 2 ? '#d1d5db' : '#d97706'

  return (
    <div className="flex flex-col items-center gap-1" style={{ marginBottom: elevated ? 0 : 0 }}>
      {/* Rank badge above avatar for 1st place */}
      {rank === 1 && (
        <div className="text-2xl" style={{ lineHeight: 1 }}>👑</div>
      )}
      {/* Avatar circle */}
      <div
        className="rounded-full flex items-center justify-center font-black text-white shadow-lg"
        style={{
          width: rank === 1 ? 56 : 46,
          height: rank === 1 ? 56 : 46,
          background: `linear-gradient(135deg, #6b7280, #374151)`,
          border: `3px solid ${borderColor}`,
          fontSize: rank === 1 ? 22 : 18,
          boxShadow: rank === 1 ? `0 0 16px rgba(245,158,11,0.6)` : 'none',
        }}
      >
        {name[0].toUpperCase()}
      </div>
      {/* Name */}
      <span
        className="font-bold text-[#78350f] truncate text-center"
        style={{ fontFamily: 'var(--font-arabic)', fontSize: 11, maxWidth: 80 }}
      >
        {name}
      </span>
      {/* Amount */}
      <div
        className="flex items-center gap-0.5 px-2 py-0.5 rounded-full"
        style={{ background: 'rgba(120,53,15,0.15)' }}
      >
        <CoinIcon size={11} />
        <span
          className="font-black tabular-nums text-[#78350f]"
          style={{ fontFamily: 'var(--font-display)', fontSize: 10 }}
        >
          {amount}
        </span>
      </div>
      {/* Rank circle at bottom */}
      <div
        className="w-5 h-5 rounded-full flex items-center justify-center text-white font-black shadow-md"
        style={{ background: medalColor, fontSize: 10 }}
      >
        {rank}
      </div>
    </div>
  )
}

export function WinCelebration({ result, show, onDismiss, totalBet }: WinCelebrationProps) {
  const Icon = foodIcons[result.foodItem.iconKey]
  const [seconds, setSeconds] = useState(8)

  useEffect(() => {
    if (!show) { setSeconds(8); return }
    if (seconds <= 0) { onDismiss(); return }
    const t = setTimeout(() => setSeconds(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds, show, onDismiss])

  return (
    <AnimatePresence>
      {show && (
        <div className="absolute inset-0 z-50 flex items-end justify-center pointer-events-none">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50 pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onDismiss}
          />

          {/* Slide-up sheet */}
          <motion.div
            className="relative w-full pointer-events-auto overflow-visible"
            style={{ maxWidth: 520 }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            dir="rtl"
          >
            {/* ── Floating food icon above the panel ── */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-[105px] flex flex-col items-center z-30 pointer-events-none">
              {/* Bouncing food bubble */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div
                  className="flex items-center justify-center rounded-full shadow-2xl"
                  style={{
                    width: 80,
                    height: 80,
                    background: 'radial-gradient(circle at 35% 30%, #fb923c, #c2410c)',
                    border: '4px solid rgba(255,255,255,0.35)',
                    boxShadow: '0 0 28px rgba(251,146,60,0.85), 0 6px 18px rgba(0,0,0,0.5)',
                  }}
                >
                  <Icon className="w-[62%] h-[62%] drop-shadow-md" />
                </div>
              </motion.div>

              {/* Isometric pedestal */}
              <div className="-mt-1">
                <svg width="100" height="48" viewBox="0 0 100 48" aria-hidden="true">
                  <polygon points="50,6 90,20 50,34 10,20" fill="#f87171" stroke="#dc2626" strokeWidth="1.2" />
                  <polygon points="10,20 50,34 50,48 10,34" fill="#dc2626" />
                  <polygon points="90,20 50,34 50,48 90,34" fill="#991b1b" />
                  <g opacity="0.2" stroke="#000" strokeWidth="1">
                    <line x1="22" y1="14" x2="64" y2="28" /><line x1="36" y1="9" x2="78" y2="23" />
                    <line x1="22" y1="26" x2="64" y2="12" /><line x1="36" y1="31" x2="78" y2="17" />
                  </g>
                </svg>
              </div>
            </div>

            {/* ── Panel background ── */}
            <div
              className="w-full pt-[70px] pb-5 px-4 relative overflow-hidden"
              style={{
                background: 'linear-gradient(175deg, #fb923c 0%, #ea6a10 60%, #c2410c 100%)',
                boxShadow: '0 -10px 40px rgba(0,0,0,0.45)',
              }}
            >
              {/* Confetti burst */}
              <Confetti />

              {/* Handle bar */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-1.5 rounded-full bg-white/30" />

              {/* ID + Timer strip */}
              <div className="flex justify-between items-center mb-3 px-1">
                <div
                  className="px-3 py-1 rounded-full text-white/90 font-bold"
                  style={{
                    background: 'rgba(0,0,0,0.2)',
                    fontFamily: 'var(--font-arcade)',
                    fontSize: 11,
                  }}
                >
                  ({seconds}S)
                </div>
                <div
                  className="px-3 py-1 rounded-full text-white/90 font-bold"
                  style={{
                    background: 'rgba(0,0,0,0.2)',
                    fontFamily: 'var(--font-arcade)',
                    fontSize: 11,
                  }}
                >
                  ID:81861{Math.floor(8000 + Math.random() * 400)}
                </div>
              </div>

              {/* ── Info box ── */}
              <div
                className="w-full rounded-2xl px-4 py-4 flex items-center gap-3 mb-5"
                style={{
                  background: 'linear-gradient(to bottom, #92400e, #78350f)',
                  boxShadow: 'inset 0 3px 10px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.3)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                {/* Star mascot */}
                <div className="shrink-0 -ml-1">
                  <FunkyStar size={72} />
                </div>

                {/* Text block */}
                <div className="flex-1 flex flex-col gap-2">
                  {/* Round result */}
                  <div className="flex items-center gap-2">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: 'rgba(251,146,60,0.9)', boxShadow: '0 2px 6px rgba(0,0,0,0.3)' }}
                    >
                      <Icon className="w-[70%] h-[70%]" />
                    </div>
                    <span
                      className="text-white font-bold"
                      style={{ fontFamily: 'var(--font-arabic)', fontSize: 15 }}
                    >
                      نتيجة الجولة: {result.foodItem.nameAr}
                    </span>
                  </div>

                  {/* Wager */}
                  <div className="flex items-center gap-2">
                    <CoinIcon size={16} className="shrink-0" />
                    <span className="text-white/80 font-semibold" style={{ fontFamily: 'var(--font-arabic)', fontSize: 13 }}>
                      رهان هذه الجولة:
                    </span>
                    <span
                      className="text-[#fde68a] font-black tabular-nums"
                      style={{ fontFamily: 'var(--font-display)', fontSize: 15 }}
                    >
                      {totalBet.toLocaleString('en-US')}
                    </span>
                  </div>

                  {/* Win */}
                  <div className="flex items-center gap-2">
                    <span className="text-white/80 font-semibold" style={{ fontFamily: 'var(--font-arabic)', fontSize: 13 }}>
                      ربح هذه الجولة:
                    </span>
                    <span
                      className="font-black tabular-nums"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 16,
                        color: result.diamondsWon > 0 ? '#4ade80' : '#fde68a',
                        textShadow: result.diamondsWon > 0 ? '0 0 12px rgba(74,222,128,0.6)' : 'none',
                      }}
                    >
                      {result.diamondsWon.toLocaleString('en-US')}
                    </span>
                  </div>
                </div>
              </div>

              {/* ── Biggest winner ── */}
              <div className="w-full">
                {/* Divider */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex-1 h-px" style={{ background: 'rgba(120,53,15,0.35)' }} />
                  <span
                    className="text-[#78350f] font-bold whitespace-nowrap"
                    style={{ fontFamily: 'var(--font-arabic)', fontSize: 12 }}
                  >
                    أكبر فائز في هذه الجولة
                  </span>
                  <div className="flex-1 h-px" style={{ background: 'rgba(120,53,15,0.35)' }} />
                </div>

                {/* Podium row — 2nd | 1st | 3rd */}
                {/* Reversed for RTL: in RTL, visual left=3rd, center=1st, right=2nd */}
                <div className="flex items-end justify-center gap-6 pb-1">
                  <Winner rank={3} name="تـحـيـل♥" amount="122,500" />
                  <div style={{ marginBottom: 16 }}>
                    <Winner rank={1} name="ARMANI" amount="200,000" elevated />
                  </div>
                  <Winner rank={2} name="RB" amount="200,000" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
