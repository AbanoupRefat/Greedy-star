import { useState } from 'react'
import { motion } from 'framer-motion'
import type { BetAmount, FoodItem } from '@/types/game'
import { BET_AMOUNTS } from '@/types/game'
import { foodIcons } from '@/assets/icons/FoodIcons'
import { CoinIcon } from '@/components/ui/CoinIcon'
import { LeaderboardModal } from '@/components/leaderboard/LeaderboardModal'
import { RecordsModal } from '@/components/records/RecordsModal'

interface WoodenPanelProps {
  selectedBet: BetAmount
  onBetChange: (amount: BetAmount) => void
  disabled: boolean
  diamondsRemaining: number
  winsToday: number
  history: FoodItem[]
}

function formatBetLabel(amount: number): string {
  // Matches the photo by showing full numbers (1000, 5000, 10000) without the "K"
  if (amount >= 1_000_000) return `${amount / 1_000_000}M`
  return amount.toString()
}

export function WoodenPanel({
  selectedBet,
  onBetChange,
  disabled,
  diamondsRemaining,
  winsToday,
  history,
}: WoodenPanelProps) {
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false)
  const [isRecordsOpen, setIsRecordsOpen] = useState(false)

  const displayed = [...history.slice(0, 6)]
  while (displayed.length < 6) displayed.push(null as unknown as FoodItem)

  return (
    <>
      <div
        className="w-full relative z-20 rounded-t-3xl border-t-[5px] border-amber-500 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5),_0_-8px_20px_rgba(0,0,0,0.5)]"
        style={{
          background:
            'repeating-linear-gradient(87deg, transparent, transparent 3px, rgba(0,0,0,0.045) 3px, rgba(0,0,0,0.045) 6px), linear-gradient(to bottom, #b45309, #78350f)',
          paddingBottom: 'env(safe-area-inset-bottom, 10px)',
        }}
      >
        {/* ── Main content ── */}
        <div className="relative flex flex-col gap-3 px-1 pt-6 pb-3">

          {/* ── Row 1: Bet buttons — 3D Keyboard Style ── */}
          <div className="w-full flex flex-row justify-between items-center gap-1.5 px-1" dir="ltr">
            {(BET_AMOUNTS as readonly BetAmount[]).slice().reverse().map((amount) => {
              const isActive = selectedBet === amount
              const label = formatBetLabel(amount)

              return (
                <motion.button
                  key={amount}
                  onClick={() => !disabled && onBetChange(amount)}
                  disabled={disabled}
                  whileTap={!disabled ? { y: 6, boxShadow: "0px 0px 0px transparent" } : undefined}
                  animate={{
                    y: isActive ? 2 : 0,
                    boxShadow: isActive
                      ? "0px 4px 0px #b38510, 0px 6px 5px rgba(0,0,0,0.4)" // Active gold 3D base
                      : "0px 6px 0px #a0a4a8, 0px 8px 5px rgba(0,0,0,0.4)"  // Inactive silver 3D base
                  }}
                  className={`relative flex-1 flex flex-row items-center justify-center gap-1 rounded-sm py-2.5 focus-visible:outline-none transition-colors duration-200 border border-white/40 ${disabled ? 'opacity-50 cursor-not-allowed grayscale-[30%]' : ''}`}
                  style={{
                    background: isActive
                      ? 'linear-gradient(180deg, #ffef9e 0%, #f7d046 50%, #eeb62d 100%)'
                      : 'linear-gradient(180deg, #ffffff 0%, #f0f0f0 50%, #d6d8dd 100%)',
                    height: '42px',
                    margin: 5, // Kept your margin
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

                  {/* Changed back to CoinIcon */}
                  <CoinIcon size={18} className="drop-shadow-sm shrink-0" />

                  <span
                    className="tabular-nums font-bold relative z-10"
                    style={{
                      fontFamily: 'serif',
                      fontSize: amount >= 10000 ? '12px' : '14px',
                      color: '#5c3a21', // Dark brown text
                      textShadow: isActive ? '0px 1px 0px rgba(255,255,255,0.4)' : 'none',
                      lineHeight: 1,
                    }}
                    dir="ltr"
                  >
                    {label}
                  </span>
                </motion.button>
              )
            })}
          </div>

          {/* ── Row 2: Stats ── */}
          <div className="w-full flex flex-row justify-between items-stretch gap-2 mt-2">
            {/* Wins Today (green) */}
            <div
              className="flex-1 flex flex-col items-center justify-center rounded-2xl py-2 px-2 border-[2px] border-green-900"
              style={{
                background: 'linear-gradient(to bottom, #22c55e, #15803d)',
                boxShadow: '0 3px 6px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.25)',
              }}
            >
              <span
                className="text-green-100 font-bold leading-none text-center"
                style={{ fontFamily: 'var(--font-arabic)', fontSize: '10px', textShadow: '0 1px 2px rgba(0,0,0,0.7)' }}
              >
                الفوز اليوم
              </span>
              <span
                className="text-white font-black leading-tight tabular-nums"
                style={{ fontFamily: 'var(--font-display)', fontSize: '16px', textShadow: '0 1px 2px rgba(0,0,0,0.7)' }}
              >
                {winsToday.toLocaleString('en-US')}
              </span>
            </div>

            {/* My Records (yellow center) */}
            <button
              onClick={() => setIsRecordsOpen(true)}
              className="flex-[1.3] flex items-center justify-center rounded-2xl py-2 px-2 border-[2px] border-amber-700 hover:brightness-110 active:scale-95 transition-all"
              style={{
                background: 'linear-gradient(to bottom, #fde68a, #f59e0b)',
                boxShadow: '0 3px 6px rgba(0,0,0,0.45), inset 0 2px 4px rgba(255,255,255,0.6)',
              }}
              aria-label="سجلاتي"
            >
              <span
                className="text-amber-900 font-black"
                style={{ fontFamily: 'var(--font-arabic)', fontSize: '17px', textShadow: '0 1px 1px rgba(255,255,255,0.5)' }}
              >
                سجلاتي
              </span>
            </button>

            {/* Diamonds Left (gold) */}
            <div
              className="flex-1 flex flex-col items-center justify-center rounded-2xl py-2 px-2 border-[2px] border-amber-700"
              style={{
                background: 'linear-gradient(to bottom, #fcd34d, #d97706)',
                boxShadow: '0 3px 6px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.4)',
              }}
            >
              <span
                className="text-amber-900 font-bold leading-none text-center"
                style={{ fontFamily: 'var(--font-arabic)', fontSize: '10px', textShadow: '0 1px 1px rgba(255,255,255,0.4)' }}
              >
                العملات المتبقية
              </span>
              <div className="flex items-center gap-1 justify-center mt-0.5">
                <CoinIcon size={13} />
                <span
                  className="text-amber-900 font-black tabular-nums leading-tight"
                  style={{ fontFamily: 'var(--font-display)', fontSize: '16px', textShadow: '0 1px 1px rgba(255,255,255,0.4)' }}
                >
                  {diamondsRemaining.toLocaleString('en-US')}
                </span>
              </div>
            </div>
          </div>

          {/* ── Row 3: Results track ── */}
          <div
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              padding: '7px 12px',
              borderRadius: 999,
              background: 'linear-gradient(to bottom, #9a3412, #78350f)',
              boxShadow: 'inset 0 3px 8px rgba(0,0,0,0.75)',
              border: '1.5px solid rgba(120,53,15,0.6)',
            }}
          >
            {/* Label — shrinks to content, right-side separator, 16px gap after */}
            <div
              style={{
                flexShrink: 0,
                paddingRight: 10,
                marginRight: 15,
                borderRight: '1.5px solid rgba(180,100,20,0.5)',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-arabic)',
                  fontSize: '18px',
                  fontWeight: 900,
                  color: '#fef08a',
                  whiteSpace: 'nowrap',
                  textShadow: '0 1px 3px rgba(0,0,0,0.9)',
                  paddingLeft: 10,
                }}
              >
                النتائج
              </span>
            </div>

            {/* Circles — fit content width, small gap between circles */}
            <div
              className="w-full overflow-hidden"
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: 8,
              }}
            >
              {displayed.map((item, idx) => {
                const isNewest = idx === 0 && item !== null
                const Icon = item ? foodIcons[item.iconKey] : null

                return (
                  <div
                    key={idx}
                    className="relative rounded-full flex items-center justify-center shrink-0 border-2"
                    style={{
                      width: 35,
                      height: 35,
                      background: 'linear-gradient(to bottom, #fff, #e4e4e7)',
                      borderColor: isNewest ? '#ef4444' : '#a1a1aa',
                      boxShadow: isNewest
                        ? '0 0 6px rgba(239,68,68,0.65), inset 0 -1px 3px rgba(0,0,0,0.1)'
                        : 'inset 0 -2px 3px rgba(0,0,0,0.18), 0 1px 3px rgba(0,0,0,0.45)',
                    }}
                  >
                    {Icon && <Icon className="w-[95%] h-[95%] drop-shadow-sm" />}

                    {isNewest && (
                      <div
                        className="absolute -top-[14px] left-1/2 px-1 py-[1px] rounded-full text-white font-black bg-gradient-to-b from-red-500 to-red-700 border border-white whitespace-nowrap shadow-md"
                        style={{
                          fontFamily: 'var(--font-arabic)',
                          fontSize: '7px',
                          transform: 'translateX(-50%) rotate(-6deg)',
                          zIndex: 10,
                        }}
                      >
                        جديد
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* ── Row 4: Today Ranking strip ── */}
          <button
            onClick={() => setIsLeaderboardOpen(true)}
            className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 active:scale-[0.98] transition-transform"
            style={{
              background: 'linear-gradient(to right, #3b1a07, #5c2b0a)',
              boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.7), 0 2px 4px rgba(0,0,0,0.4)',
              border: '1px solid rgba(251,191,36,0.2)',
            }}
            aria-label="فتح الترتيب"
            dir="rtl"
          >
            <div className="flex flex-col items-center shrink-0 border-l border-amber-700/50 pl-2.5">
              <span className="text-amber-300 font-black leading-none" style={{ fontFamily: 'var(--font-arabic)', fontSize: 10 }}>ترتيب</span>
              <span className="text-amber-300 font-black leading-none" style={{ fontFamily: 'var(--font-arabic)', fontSize: 10 }}>اليوم</span>
            </div>

            <span className="text-amber-400 font-black text-lg shrink-0" style={{ fontFamily: 'var(--font-display)', textShadow: '0 0 8px rgba(251,191,36,0.6)' }}>
              1
            </span>

            <div className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-white shrink-0 border-2 border-amber-500/40" style={{ background: '#b45309', fontSize: 12 }}>
              آ
            </div>

            <span className="flex-1 text-amber-100 font-bold truncate text-right" style={{ fontFamily: 'var(--font-arabic)', fontSize: 12 }}>
              آلـسـلـطـانـ♥ـبـانـ
            </span>

            <div className="flex items-center gap-1 shrink-0">
              <CoinIcon size={14} />
              <span className="text-amber-300 font-black tabular-nums" style={{ fontFamily: 'var(--font-display)', fontSize: 12 }}>
                42,300,000
              </span>
            </div>

            <svg viewBox="0 0 24 24" fill="none" className="w-3.5 h-3.5 shrink-0 text-amber-500" aria-hidden="true">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

        </div>
      </div>

      <LeaderboardModal open={isLeaderboardOpen} onClose={() => setIsLeaderboardOpen(false)} />
      <RecordsModal open={isRecordsOpen} onClose={() => setIsRecordsOpen(false)} history={history} />
    </>
  )
}