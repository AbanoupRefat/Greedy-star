import { motion, AnimatePresence } from 'framer-motion'
import type { SpinResult } from '@/types/game'
import { foodIcons } from '@/assets/icons/FoodIcons'

const JOY_BOUNCE: [number, number, number, number] = [0.34, 1.56, 0.64, 1]
const JOY_POP: [number, number, number, number] = [0.175, 0.885, 0.32, 1.275]

/** Single confetti particle */
interface ConfettiParticle {
  id: number
  x: number
  color: string
  delay: number
  duration: number
  size: number
  startY: number
}

const CONFETTI_COLORS = ['#fbbf24', '#4ade80', '#f97316', '#38bdf8', '#a78bfa', '#fb7185']

function generateParticles(count: number): ConfettiParticle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: 10 + Math.random() * 80,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    delay: Math.random() * 0.4,
    duration: 0.8 + Math.random() * 0.6,
    size: 6 + Math.random() * 8,
    startY: -10 + Math.random() * 20,
  }))
}

const PARTICLES = generateParticles(32)

interface WinCelebrationProps {
  result: SpinResult
  show: boolean
  onDismiss: () => void
}

export function WinCelebration({ result, show, onDismiss }: WinCelebrationProps) {
  const Icon = foodIcons[result.foodItem.iconKey]

  return (
    <AnimatePresence>
      {show && (
        <>
          {/* Dim overlay (staging principle — joy-delight skill) */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            style={{ zIndex: 40 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onDismiss}
          />

          {/* Confetti particles */}
          <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 50 }}>
            {PARTICLES.map((p) => (
              <motion.div
                key={p.id}
                className="absolute rounded-sm"
                style={{
                  left: `${p.x}%`,
                  top: `${p.startY}%`,
                  width: p.size,
                  height: p.size * 0.6,
                  backgroundColor: p.color,
                }}
                initial={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                animate={{
                  opacity: [1, 1, 0],
                  y: ['0%', '60vh'],
                  rotate: [0, 720],
                  scale: [1, 0.3],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>

          {/* Win card */}
          <motion.div
            className="fixed inset-0 flex items-center justify-center pointer-events-none"
            style={{ zIndex: 50 }}
          >
            <motion.div
              className="flex flex-col items-center gap-4 rounded-3xl p-8 pointer-events-auto"
              style={{
                background: 'linear-gradient(160deg, #b45309 0%, #78350f 100%)',
                border: '4px solid #fbbf24',
                boxShadow: '0 24px 60px rgba(0,0,0,0.6), 0 0 40px rgba(74,222,128,0.4)',
                minWidth: 240,
              }}
              initial={{ scale: 0.3, opacity: 0, y: 60 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.5, ease: JOY_POP }}
              onClick={onDismiss}
            >
              {/* Food icon — exaggerated bounce */}
              <motion.div
                className="rounded-full flex items-center justify-center"
                style={{
                  width: 96,
                  height: 96,
                  background: 'linear-gradient(160deg, #fb923c, #ea580c)',
                  border: '4px solid #fbbf24',
                  boxShadow: '0 0 24px rgba(74,222,128,0.6)',
                }}
                initial={{ scale: 0.5, rotate: -20 }}
                animate={{
                  scale: [0.5, 1.3, 1.1, 1.2, 1],
                  rotate: [-20, 10, -5, 5, 0],
                }}
                transition={{ duration: 0.6, ease: JOY_BOUNCE, times: [0, 0.4, 0.6, 0.8, 1] }}
              >
                <Icon className="w-14 h-14" />
              </motion.div>

              {/* Win text */}
              <motion.div
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4, ease: JOY_BOUNCE }}
              >
                <div
                  className="text-[#4ade80] font-bold"
                  style={{
                    fontFamily: 'var(--font-arabic)',
                    fontSize: '26px',
                    fontWeight: 900,
                    letterSpacing: '0.05em',
                    textShadow: '0 0 12px rgba(74,222,128,1), 0 0 28px rgba(74,222,128,0.6), 0 3px 8px rgba(0,0,0,0.8)'
                  }}
                >
                  مبروك!
                </div>
                <div className="text-white font-bold mt-1" style={{ fontFamily: 'var(--font-arabic)', fontSize: '17px', fontWeight: 700, letterSpacing: '0.03em' }}>
                  {result.foodItem.nameAr}
                </div>
                <div
                  className="text-[#fbbf24] font-bold mt-1 tabular-nums"
                  style={{
                    fontFamily: 'var(--font-arcade)',
                    fontSize: '16px',
                    letterSpacing: '0.08em',
                    textShadow: '0 0 10px rgba(251,191,36,0.9), 0 0 24px rgba(251,191,36,0.5), 0 2px 6px rgba(0,0,0,0.8)'
                  }}
                >
                  ×{result.multiplier}
                </div>
                <div
                  className="text-[#4ade80] font-bold mt-2 tabular-nums"
                  style={{
                    fontFamily: 'var(--font-arabic)',
                    fontSize: '20px',
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    textShadow: '0 0 10px rgba(74,222,128,0.9), 0 0 24px rgba(74,222,128,0.5), 0 2px 6px rgba(0,0,0,0.8)'
                  }}
                >
                  +{result.diamondsWon.toLocaleString('ar-EG')} 💎
                </div>
              </motion.div>

              <span
                className="text-white/60"
                style={{ fontFamily: 'var(--font-arabic)', fontSize: '12px', fontWeight: 500, letterSpacing: '0.05em' }}
              >
                اضغط للمتابعة
              </span>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
