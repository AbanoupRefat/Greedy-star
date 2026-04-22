import type { BetAmount, FoodItem } from '@/types/game'
import { BET_AMOUNTS } from '@/types/game'
import { foodIcons } from '@/assets/icons/FoodIcons'

// Blue diamond SVG
function BlueDiamond({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true" style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.4))' }}>
      <rect
        x="1" y="1" width="10" height="10"
        rx="1"
        transform="rotate(45 6 6)"
        fill="#3b82f6"
        stroke="#93c5fd"
        strokeWidth="0.8"
      />
    </svg>
  )
}

// ── Props ─────────────────────────────────────────────────────────────────
interface WoodenPanelProps {
  selectedBet:         BetAmount
  onBetChange:         (amount: BetAmount) => void
  disabled:            boolean
  diamondsRemaining:   number
  winsToday:           number
  history:             FoodItem[]
}

// ─────────────────────────────────────────────────────────────────────────
export function WoodenPanel({
  selectedBet,
  onBetChange,
  disabled,
  diamondsRemaining,
  winsToday,
  history,
}: WoodenPanelProps) {
  // Display history: pad to 6 items (null = empty circle)
  const displayed = [...history.slice(0, 6)]
  while (displayed.length < 6) displayed.push(null as unknown as FoodItem)

  return (
    <div
      className="w-full relative z-20 rounded-t-3xl border-t-[6px] border-amber-500 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5),_0_-8px_20px_rgba(0,0,0,0.5)]"
      style={{
        background: 'linear-gradient(to bottom, #b45309, #78350f)', // amber-700 to amber-900
        paddingBottom: 'env(safe-area-inset-bottom, 16px)'
      }}
    >
      {/* Wood grain texture overlay */}
      <div
        className="absolute inset-0 rounded-t-3xl pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(87deg, transparent, transparent 3px, rgba(0,0,0,0.05) 3px, rgba(0,0,0,0.05) 6px)',
        }}
        aria-hidden="true"
      />

      {/* ── Main Container: flex column with gap-4 and internal padding ── */}
      <div className="relative flex flex-col gap-5 p-5 pt-8">

        {/* ── Green header banner (overlaps top edge) ─────────────────── */}
        <div
          className="absolute left-1/2 -translate-x-1/2 -top-6 flex items-center justify-center rounded-full px-6 py-2.5 z-30 shadow-[0_4px_12px_rgba(0,0,0,0.6)] border-b-[4px] border-green-800"
          style={{ 
            background: 'linear-gradient(to bottom, #4ade80, #16a34a)', // green-400 to green-600
            minWidth: '75%',
          }}
        >
          <span
            className="text-white font-black tracking-wide"
            style={{ fontFamily: 'var(--font-arabic)', fontSize: '15px', textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}
          >
            اختر مقدار الرهان ◂ اختر الطعام
          </span>
        </div>

        {/* ── Row 1: Bet amount buttons ────────────────────────────────── */}
        <div className="w-full flex flex-row justify-between items-stretch gap-2" dir="ltr">
          {(BET_AMOUNTS as readonly BetAmount[]).slice().reverse().map((amount) => {
            const isActive = selectedBet === amount
            // Tailwind classes as requested for buttons
            const baseButtonClass = "flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-lg font-bold transition-transform active:scale-95"
            
            return (
              <button
                key={amount}
                id={`bet-btn-${amount}`}
                onClick={() => !disabled && onBetChange(amount)}
                disabled={disabled}
                className={`${baseButtonClass} ${
                  isActive 
                    ? "bg-gradient-to-b from-yellow-300 to-yellow-500 text-black shadow-[0_4px_0_rgb(161,98,7)] border border-yellow-200" 
                    : "bg-gradient-to-b from-gray-100 to-gray-300 text-gray-800 shadow-[0_4px_0_rgb(156,163,175)] border border-white"
                }`}
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: amount >= 1000 ? '12px' : '14px',
                  letterSpacing: '0.04em',
                  transform: isActive ? 'translateY(2px)' : 'none', // Press effect
                  boxShadow: isActive ? '0 2px 0 rgb(161,98,7), 0 6px 12px rgba(0,0,0,0.4)' : '0 5px 0 rgb(156,163,175), 0 8px 12px rgba(0,0,0,0.2)', // adjusted shadow for pressed state
                }}
                aria-label={`رهان ${amount}`}
                aria-pressed={isActive}
              >
                <span className="drop-shadow-sm truncate w-full text-center">{amount.toLocaleString('en-US')}</span>
                <div className="mt-1"><BlueDiamond size={16} /></div>
              </button>
            )
          })}
        </div>

        {/* ── Row 2: Stats — Balance | Records | Wins ──────────────────── */}
        <div className="w-full flex flex-row justify-between items-center gap-3 relative z-10">
          
          {/* Left: Remaining Diamonds (gold pill) */}
          <div
            className="flex-1 flex flex-col items-center justify-center rounded-full py-2.5 px-2 border-[3px] border-amber-900 bg-gradient-to-b from-yellow-400 to-amber-500 shadow-[0_4px_8px_rgba(0,0,0,0.4),_inset_0_2px_4px_rgba(255,255,255,0.4)]"
          >
            <span
              className="text-amber-900 font-bold leading-none truncate w-full text-center"
              style={{ fontFamily: 'var(--font-arabic)', fontSize: '10px', textShadow: '0 1px 1px rgba(255,255,255,0.5)' }}
            >
              الماس المتبقي
            </span>
            <span
              className="text-amber-900 font-black leading-tight mt-1 truncate w-full text-center"
              style={{ fontFamily: 'var(--font-display)', fontSize: '15px', textShadow: '0 1px 1px rgba(255,255,255,0.5)' }}
            >
              {diamondsRemaining.toLocaleString('en-US')}
            </span>
          </div>

          {/* Center: My Records button */}
          <button
            id="records-btn"
            className="flex-1 flex flex-col items-center justify-center rounded-full py-3 px-2 border-[3px] border-amber-900 bg-gradient-to-b from-yellow-200 to-amber-400 shadow-[0_4px_8px_rgba(0,0,0,0.5),_inset_0_2px_4px_rgba(255,255,255,0.7)] hover:brightness-110 active:scale-95 transition-all"
            aria-label="سجلاتي"
          >
            <span
              className="text-amber-900 font-black truncate w-full text-center"
              style={{ fontFamily: 'var(--font-arabic)', fontSize: '16px', textShadow: '0 1px 1px rgba(255,255,255,0.6)' }}
            >
              سجلاتي
            </span>
          </button>

          {/* Right: Wins Today (green pill) */}
          <div
            className="flex-1 flex flex-col items-center justify-center rounded-full py-2.5 px-2 border-[3px] border-green-900 bg-gradient-to-b from-green-500 to-emerald-600 shadow-[0_4px_8px_rgba(0,0,0,0.4),_inset_0_2px_4px_rgba(255,255,255,0.3)]"
          >
            <span
              className="text-green-100 font-bold leading-none truncate w-full text-center"
              style={{ fontFamily: 'var(--font-arabic)', fontSize: '10px', textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}
            >
              الفوز اليوم
            </span>
            <span
              className="text-white font-black leading-tight mt-1 truncate w-full text-center"
              style={{ fontFamily: 'var(--font-display)', fontSize: '15px', textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}
            >
              {winsToday.toLocaleString('en-US')}
            </span>
          </div>
        </div>

        {/* ── Row 3: History track ─────────────────────────────────────── */}
        <div className="w-full flex items-center justify-between gap-3 relative z-10" dir="rtl">
          {/* Label "النتائج" on the right (RTL start) */}
          <span
            className="text-[#fef08a] font-black whitespace-nowrap shrink-0"
            style={{ 
              fontFamily: 'var(--font-arabic)', 
              fontSize: '15px',
              textShadow: '0 2px 4px rgba(0,0,0,0.8)'
            }}
          >
            النتائج
          </span>

          {/* Circles track — inner groove using flex to evenly space */}
          <div
            className="flex-1 flex flex-row items-center justify-between px-3 py-2 rounded-full border-t border-amber-900"
            style={{
              background: 'linear-gradient(to bottom, #9a3412, #78350f)',
              boxShadow:  'inset 0 4px 10px rgba(0,0,0,0.8)',
            }}
            dir="ltr"
          >
            {displayed.map((item, idx) => {
              const isNewest = idx === 0 && item !== null
              const Icon     = item ? foodIcons[item.iconKey] : null

              return (
                <div
                  key={idx}
                  className="relative rounded-full flex items-center justify-center shrink-0 border-[3px]"
                  style={{
                    width:       42,
                    height:      42,
                    background:  'linear-gradient(to bottom, #ffffff, #e4e4e7)',
                    borderColor: isNewest ? '#ef4444' : '#a1a1aa',
                    boxShadow:   isNewest 
                      ? '0 0 12px rgba(239,68,68,0.7), inset 0 -3px 6px rgba(0,0,0,0.1)'
                      : 'inset 0 -3px 6px rgba(0,0,0,0.2), 0 2px 4px rgba(0,0,0,0.5)',
                  }}
                >
                  {Icon && <Icon className="w-6 h-6 drop-shadow-md" />}

                  {isNewest && (
                    <div
                      className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-2 py-[2px] rounded-full text-white font-black bg-gradient-to-b from-red-500 to-red-700 border-[2px] border-white whitespace-nowrap shadow-[0_2px_4px_rgba(0,0,0,0.6)]"
                      style={{
                        fontFamily: 'var(--font-arabic)',
                        fontSize:   '10px',
                        transform:  'translateX(-50%) rotate(-6deg)',
                        zIndex:     10,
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

      </div>
    </div>
  )
}
