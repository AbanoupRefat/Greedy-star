import { motion } from 'framer-motion'
import diamondIcon from '@/assets/icons/diamond.svg'

interface HUDProps {
  diamondsRemaining: number
  winsToday: number
  roundsToday: number
}

/** Trophy SVG */
function TrophySVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M8 2h8v8a4 4 0 01-8 0V2z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
      <path d="M5 4H2v2a3 3 0 003 3" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19 4h3v2a3 3 0 01-3 3" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 14v4M9 22h6M10 18h4" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function HUD({ diamondsRemaining, winsToday, roundsToday }: HUDProps) {
  return (
    <div
      className="w-full grid grid-cols-3 gap-2 px-3 py-2 rounded-xl"
      style={{ background: 'rgba(120, 53, 15, 0.9)', border: '2px solid #fbbf24' }}
      role="status"
      aria-label="لوحة المعلومات"
    >
      {/* Diamonds remaining */}
      <motion.div
        className="flex flex-col items-center gap-0.5"
        layout
      >
        <div className="flex items-center gap-1">
          <img src={diamondIcon} alt="Diamond" className="w-4 h-4 drop-shadow-sm" />
          <span
            className="text-[#38bdf8] font-bold tabular-nums"
            style={{ fontFamily: 'var(--font-arabic)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.02em' }}
          >
            الماس المتبقي
          </span>
        </div>
        <motion.span
          key={diamondsRemaining}
          className="text-white font-bold tabular-nums"
          style={{
            fontFamily: 'var(--font-arcade)',
            fontSize: '13px',
            letterSpacing: '0.06em',
            textShadow: '0 0 8px rgba(56,189,248,0.9), 0 0 20px rgba(56,189,248,0.5), 0 2px 4px rgba(0,0,0,0.8)',
          }}
          initial={{ scale: 1.3, color: '#4ade80' }}
          animate={{ scale: 1, color: '#38bdf8' }}
          transition={{ duration: 0.3 }}
        >
          {diamondsRemaining.toLocaleString('ar-EG')}
        </motion.span>
      </motion.div>

      {/* Wins today */}
      <motion.div className="flex flex-col items-center gap-0.5" layout>
        <div className="flex items-center gap-1">
          <TrophySVG className="w-4 h-4" />
          <span
            className="text-[#fbbf24] font-bold"
            style={{ fontFamily: 'var(--font-arabic)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.02em' }}
          >
            الفوز اليوم
          </span>
        </div>
        <motion.span
          key={winsToday}
          className="text-white font-bold tabular-nums"
          style={{
            fontFamily: 'var(--font-arcade)',
            fontSize: '13px',
            letterSpacing: '0.06em',
            textShadow: '0 0 8px rgba(251,191,36,0.8), 0 0 20px rgba(251,191,36,0.4), 0 2px 4px rgba(0,0,0,0.8)',
          }}
          initial={{ scale: 1.3, color: '#4ade80' }}
          animate={{ scale: 1, color: '#fbbf24' }}
          transition={{ duration: 0.3 }}
        >
          {winsToday.toLocaleString('ar-EG')}
        </motion.span>
      </motion.div>

      {/* Records */}
      <div className="flex flex-col items-center gap-0.5">
        <span
          className="text-[#fbbf24] font-bold"
          style={{ fontFamily: 'var(--font-arabic)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.02em' }}
        >
          سجلاتي
        </span>
        <span
          className="text-white font-bold tabular-nums"
          style={{
            fontFamily: 'var(--font-arcade)',
            fontSize: '13px',
            letterSpacing: '0.06em',
            textShadow: '0 0 6px rgba(255,255,255,0.5), 0 2px 4px rgba(0,0,0,0.8)',
          }}
        >
          {roundsToday}
        </span>
      </div>
    </div>
  )
}
