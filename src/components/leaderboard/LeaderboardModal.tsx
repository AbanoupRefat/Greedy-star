import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CoinIcon } from '@/components/ui/CoinIcon'

// ── Types ─────────────────────────────────────────────────────────────────
interface LeaderboardEntry {
  rank: number
  name: string
  coins: number
  avatarColor: string
}

type TabId = 'daily' | 'weekly' | 'monthly'

// ── Mock data ──────────────────────────────────────────────────────────────
const MOCK_DATA: Record<TabId, LeaderboardEntry[]> = {
  daily: [
    { rank: 1, name: 'آلـسـلـطـانـ♥ـبـانـ', coins: 42300000, avatarColor: '#f59e0b' },
    { rank: 2, name: 'محروس الضبع', coins: 17980000, avatarColor: '#3b82f6' },
    { rank: 3, name: 'RB', coins: 11401500, avatarColor: '#ef4444' },
    { rank: 4, name: 'بحر', coins: 9075000, avatarColor: '#06b6d4' },
    { rank: 5, name: '" انتظرتك"', coins: 8285000, avatarColor: '#8b5cf6' },
    { rank: 6, name: 'الملك الغامض', coins: 7100000, avatarColor: '#ec4899' },
    { rank: 7, name: 'نجم الليل', coins: 5500000, avatarColor: '#10b981' },
    { rank: 8, name: 'أبو يزيد', coins: 3200000, avatarColor: '#f97316' },
  ],
  weekly: [
    { rank: 1, name: 'آلـسـلـطـانـ♥ـبـانـ', coins: 198500000, avatarColor: '#f59e0b' },
    { rank: 2, name: 'بحر', coins: 142000000, avatarColor: '#06b6d4' },
    { rank: 3, name: 'محروس الضبع', coins: 98700000, avatarColor: '#3b82f6' },
    { rank: 4, name: 'نجم الليل', coins: 74300000, avatarColor: '#10b981' },
    { rank: 5, name: 'RB', coins: 51200000, avatarColor: '#ef4444' },
    { rank: 6, name: 'أبو يزيد', coins: 40000000, avatarColor: '#f97316' },
    { rank: 7, name: '" انتظرتك"', coins: 31500000, avatarColor: '#8b5cf6' },
    { rank: 8, name: 'الملك الغامض', coins: 25800000, avatarColor: '#ec4899' },
  ],
  monthly: [
    { rank: 1, name: 'بحر', coins: 720000000, avatarColor: '#06b6d4' },
    { rank: 2, name: 'آلـسـلـطـانـ♥ـبـانـ', coins: 610000000, avatarColor: '#f59e0b' },
    { rank: 3, name: 'الملك الغامض', coins: 540000000, avatarColor: '#ec4899' },
    { rank: 4, name: 'محروس الضبع', coins: 430000000, avatarColor: '#3b82f6' },
    { rank: 5, name: 'نجم الليل', coins: 310000000, avatarColor: '#10b981' },
    { rank: 6, name: 'RB', coins: 250000000, avatarColor: '#ef4444' },
    { rank: 7, name: 'أبو يزيد', coins: 190000000, avatarColor: '#f97316' },
    { rank: 8, name: '" انتظرتك"', coins: 120000000, avatarColor: '#8b5cf6' },
  ],
}

const TABS: { id: TabId; label: string }[] = [
  { id: 'daily', label: 'اليوم' },
  { id: 'weekly', label: 'الأسبوع' },
  { id: 'monthly', label: 'الشهر' },
]

// ── Medal configs ────────────────────────────────────────────────────────
const MEDAL_CONFIG: Record<number, {
  gradient: string
  glow: string
  border: string
  shine: string
  rankColor: string
  crownFill: string
  crownStroke: string
}> = {
  1: {
    gradient: 'linear-gradient(145deg, #fff7a1 0%, #f5c518 30%, #d4a017 60%, #b8860b 100%)',
    glow: '#f5c518',
    border: 'rgba(255,215,0,0.6)',
    shine: 'rgba(255,255,220,0.35)',
    rankColor: '#7a4f00',
    crownFill: '#fde047',
    crownStroke: '#ca8a04',
  },
  2: {
    gradient: 'linear-gradient(145deg, #f0f4f8 0%, #c8d6e5 30%, #a0b4c8 60%, #7a94a8 100%)',
    glow: '#b0c4d8',
    border: 'rgba(192,210,230,0.6)',
    shine: 'rgba(255,255,255,0.4)',
    rankColor: '#3a5060',
    crownFill: '#cbd5e1',
    crownStroke: '#64748b',
  },
  3: {
    gradient: 'linear-gradient(145deg, #ffd4a0 0%, #cd7f32 30%, #a0522d 60%, #7b3a1e 100%)',
    glow: '#cd7f32',
    border: 'rgba(205,127,50,0.6)',
    shine: 'rgba(255,210,160,0.35)',
    rankColor: '#4a1c00',
    crownFill: '#fdba74',
    crownStroke: '#c2410c',
  },
}

// ── Podium Place ────────────────────────────────────────────────────────
function PodiumPlace({ entry, place }: { entry: LeaderboardEntry; place: 1 | 2 | 3 }) {
  const medal = MEDAL_CONFIG[place]
  const size = place === 1 ? 88 : 72

  return (
    <div
      className="flex flex-col items-center gap-2"
      style={{ order: place === 1 ? 0 : place === 2 ? -1 : 1 }}
    >
      {/* Crown for 1st */}
      {place === 1 && (
        <svg viewBox="0 0 32 24" fill="none" className="w-9 h-7 drop-shadow-lg" aria-hidden="true">
          <path d="M3 20L5.5 7L11 12L16 4L21 12L26.5 7L29 20H3Z" fill={medal.crownFill} stroke={medal.crownStroke} strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="5.5" cy="6" r="2" fill={medal.crownFill} />
          <circle cx="16" cy="3" r="2.5" fill={medal.crownFill} />
          <circle cx="26.5" cy="6" r="2" fill={medal.crownFill} />
        </svg>
      )}

      {/* Spacer so 2nd/3rd align bottoms correctly without crown */}
      {place !== 1 && <div style={{ height: 28 }} />}

      {/* Medal circle */}
      <div className="relative" style={{ width: size, height: size }}>
        {/* Outer glow */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: medal.glow,
            filter: `blur(${place === 1 ? 18 : 12}px)`,
            opacity: 0.55,
            transform: 'scale(1.2)',
          }}
        />
        {/* Medal body */}
        <div
          className="relative rounded-full flex items-center justify-center font-black"
          style={{
            width: size,
            height: size,
            background: medal.gradient,
            border: `3px solid ${medal.border}`,
            boxShadow: `0 4px 24px ${medal.glow}88, inset 0 2px 6px ${medal.shine}, inset 0 -3px 8px rgba(0,0,0,0.25)`,
            fontSize: place === 1 ? 34 : 28,
            color: medal.rankColor,
            textShadow: `0 1px 3px rgba(255,255,255,0.4), 0 -1px 2px rgba(0,0,0,0.3)`,
          }}
        >
          {place}
        </div>
      </div>

      {/* Name */}
      <span
        className="text-white font-bold text-center max-w-[90px] truncate"
        style={{ fontFamily: 'var(--font-arabic)', fontSize: place === 1 ? 13 : 12 }}
      >
        {entry.name}
      </span>

      {/* Coins */}
      <div className="flex items-center gap-1">
        <CoinIcon size={13} />
        <span
          className="font-black tabular-nums"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: place === 1 ? 13 : 11,
            color: medal.glow,
            textShadow: `0 0 8px ${medal.glow}88`,
          }}
        >
          {entry.coins >= 1000000
            ? `${(entry.coins / 1000000).toFixed(1)}M`
            : entry.coins.toLocaleString('en-US')}
        </span>
      </div>
    </div>
  )
}

// ── Main Modal ─────────────────────────────────────────────────────────────
interface LeaderboardModalProps {
  open: boolean
  onClose: () => void
}

export function LeaderboardModal({ open, onClose }: LeaderboardModalProps) {
  const [activeTab, setActiveTab] = useState<TabId>('daily')
  const entries = MOCK_DATA[activeTab]
  const top3 = entries.slice(0, 3)
  const rest = entries.slice(3)

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3" dir="rtl">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'rgba(0,0,0,0.8)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-[calc(100%-2rem)] max-w-[440px] flex flex-col box-border"
            style={{
              padding: '28px 28px 24px',
              maxHeight: '90vh',
              borderRadius: '2rem',
              background: 'linear-gradient(180deg, #2a0f00 0%, #3d1800 40%, #2e1200 100%)',
              border: '2px solid rgba(200,90,16,0.45)',
              boxShadow: '0 0 60px rgba(200,90,16,0.15), 0 25px 50px rgba(0,0,0,0.7)',
            }}
            initial={{ scale: 0.9, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* ── Header ─────────────────────────────────────────── */}
            <div className="relative pb-4 px-1 shrink-0">
              <div
                className="absolute top-0 left-0 right-0 h-32 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at center top, rgba(220,110,20,0.18) 0%, transparent 70%)',
                }}
              />

              <div className="relative flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, rgba(240,130,20,0.25), rgba(200,90,16,0.12))',
                      border: '1px solid rgba(240,130,20,0.3)',
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
                      <path d="M8 2h8v8a4 4 0 01-8 0V2z" fill="#fbbf24" stroke="#f59e0b" strokeWidth="1" />
                      <path d="M5 4H2v2a3 3 0 003 3" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M19 4h3v2a3 3 0 01-3 3" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M12 14v3M9 20h6M10 17h4" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <div>
                    <h2
                      className="text-white font-black text-lg leading-tight"
                      style={{ fontFamily: 'var(--font-arabic)', textShadow: '0 0 20px rgba(220,110,20,0.5)' }}
                    >
                      لوحة المتصدرين
                    </h2>
                    <span className="text-xs" style={{ fontFamily: 'var(--font-arabic)', color: 'rgba(240,160,80,0.6)' }}>
                      أفضل اللاعبين
                    </span>
                  </div>
                </div>

                <button
                  id="leaderboard-close-btn"
                  onClick={onClose}
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-90"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                  aria-label="إغلاق"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                    <path d="M18 6L6 18M6 6l12 12" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* ── Tabs ───────────────────────────────────────────── */}
              <div
                className="flex items-center rounded-2xl p-1 gap-1"
                style={{
                  background: 'rgba(0,0,0,0.25)',
                  border: '1px solid rgba(200,90,16,0.2)',
                }}
              >
                {TABS.map(tab => {
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      id={`leaderboard-tab-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className="flex-1 py-2 rounded-xl font-bold text-sm transition-all duration-300"
                      style={{
                        fontFamily: 'var(--font-arabic)',
                        fontSize: 14,
                        ...(isActive ? {
                          background: 'linear-gradient(135deg, #4ab830 0%, #3a9a22 50%, #2d7a18 100%)',
                          color: '#ffffff',
                          boxShadow: '0 4px 20px rgba(58,154,34,0.4)',
                        } : {
                          background: 'transparent',
                          color: 'rgba(240,160,80,0.5)',
                        }),
                      }}
                      aria-pressed={isActive}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* ── Podium (Top 3) ── */}
            <div className="pt-3 pb-4 px-2">
              <div className="flex items-end justify-center gap-4">
                {top3[1] && <PodiumPlace entry={top3[1]} place={2} />}
                {top3[0] && <PodiumPlace entry={top3[0]} place={1} />}
                {top3[2] && <PodiumPlace entry={top3[2]} place={3} />}
              </div>
            </div>

            {/* ── Divider ─────────────────────────────────────────── */}
            <div className="w-full h-px my-2 mx-0" style={{ background: 'linear-gradient(to right, transparent, rgba(200,90,16,0.4), transparent)' }} />

            {/* ── Scrollable Rest ── */}
            <div
              className="flex-1 overflow-y-auto pt-2 pb-1 flex flex-col gap-2.5 px-1"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
              }}
            >
              <style>{`
                .flex-1::-webkit-scrollbar { display: none; }
              `}</style>
              {rest.map((entry, idx) => (
                <motion.div
                  key={`${activeTab}-${entry.rank}`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.06, duration: 0.3 }}
                  className="flex flex-row-reverse items-center gap-3 rounded-2xl px-5 py-3.5"
                  style={{
                    background: 'rgba(180,70,10,0.15)',
                    border: '1px solid rgba(200,90,16,0.2)',
                    boxShadow: 'inset 0 1px 0 rgba(255,160,60,0.06)',
                  }}
                >
                  {/* Rank */}
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center font-black shrink-0"
                    style={{
                      background: 'rgba(180,70,10,0.35)',
                      color: 'rgba(255,200,120,0.8)',
                      fontSize: 14,
                      border: '1px solid rgba(200,90,16,0.35)',
                    }}
                  >
                    {entry.rank}
                  </div>

                  {/* Name */}
                  <span
                    className="flex-1 font-bold truncate text-right"
                    style={{ fontFamily: 'var(--font-arabic)', fontSize: 14, color: 'rgba(255,230,190,0.9)' }}
                  >
                    {entry.name}
                  </span>

                  {/* Coins */}
                  <div
                    className="flex items-center gap-1.5 shrink-0 rounded-lg px-2.5 py-1"
                    style={{
                      background: 'rgba(240,130,20,0.12)',
                      border: '1px solid rgba(240,130,20,0.25)',
                    }}
                  >
                    <CoinIcon size={14} />
                    <span
                      className="font-black tabular-nums"
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 12,
                        color: '#fbbf24',
                      }}
                    >
                      {entry.coins.toLocaleString('en-US')}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}