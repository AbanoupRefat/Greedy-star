import { useState, useCallback, useEffect, useRef } from 'react'
import { Wheel3D } from '@/components/wheel/Wheel3D'
import { WoodenPanel } from '@/components/panel/WoodenPanel'
import { WinCelebration } from '@/components/celebration/WinCelebration'
import type { BetAmount, SpinResult, GameState } from '@/types/game'
import { motion, AnimatePresence } from 'framer-motion'
import coinUrl from '@/assets/icons/coin.svg'

const INITIAL_STATE: GameState & { lastBetTotal?: number } = {
  selectedBet: 10,
  spinState:   'idle',
  spinResult:  null,
  hud: {
    diamondsRemaining: 1000000,
    winsToday:         0,
    recordWin:         0,
    roundsToday:       0,
  },
  history:  [],
  slotBets: {},
  hotSlots: new Set([1]),
  isWinCelebrating: false,
}

/** Top game header bar */
function TopBar({ roundsToday }: { roundsToday: number }) {
  // Get current date string like "2026-04-19"
  const dateStr = new Date().toISOString().split('T')[0]

  return (
    <div
      className="safe-top w-full flex items-start justify-between px-4 pt-20 pb-1"
      style={{
        zIndex: 'var(--z-hud)',
      }}
    >
      {/* Left: Rounds + Date */}
      <div className="flex flex-col text-[#5a2d0f] font-bold" style={{ fontFamily: 'var(--font-arcade)' }}>
        <div style={{ fontSize: '12px', lineHeight: 1.2, marginTop: 10, }}>Today Round: {roundsToday}</div>
        <div style={{ fontSize: '10px', lineHeight: 1.2, marginTop: 5, }}>{dateStr} UTC+3</div>
      </div>

      {/* Center: Greedy Star Logo */}
      <div
        className="flex items-center justify-center px-10 py-10"
        style={{
          background: 'linear-gradient(to bottom, #4ade80, #16a34a)',
          borderBottomLeftRadius: 16,
          borderBottomRightRadius: 16,
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
          marginTop: 10,
        }}
      >
        <span
          className="text-white font-black tracking-wide"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            textShadow: '0 2px 4px rgba(0,0,0,0.5)',
          }}
        >
          Greedy Star
        </span>
      </div>

      {/* Right: Rule Button + Version */}
      <div className="flex flex-col items-end gap-1.5 relative -top-1">
        <button
          id="rules-btn"
          className="px-4 py-1 rounded-full font-black active:scale-95 transition-transform"
          style={{
            background: 'linear-gradient(to bottom, #fef08a, #d97706)',
            boxShadow: '0 2px 4px rgba(0,0,0,0.4), inset 0 2px 4px rgba(255,255,255,0.6)',
            border: '2px solid rgba(120,53,15,0.8)',
            color: '#78350f',
            fontFamily: 'var(--font-arabic)',
            fontSize: '14px',
            marginTop: 10,
          }}
          aria-label="القواعد"
        >
          Rule
        </button>
        <div
          className="text-white font-bold px-2 py-0.5 rounded flex items-center justify-center"
          style={{
            background: 'rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.15)',
            fontFamily: 'var(--font-arcade)',
            fontSize: '9px',
            letterSpacing: '0.05em',
          }}
        >
          v1.10.1
        </div>
      </div>
    </div>
  )
}

/** Low balance toast */
function LowBalanceToast({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed top-20 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full text-white font-bold text-sm"
          style={{
            fontFamily: 'var(--font-arabic)',
            background: 'rgba(220,38,38,0.9)',
            border:     '2px solid #fca5a5',
            zIndex:     'var(--z-toast)',
            boxShadow:  '0 8px 24px rgba(0,0,0,0.4)',
          }}
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0,   scale: 1   }}
          exit={{    opacity: 0, y: -20, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          role="alert"
          aria-live="assertive"
        >
          <div className="flex items-center gap-2" dir="rtl">
            <span>العملات مش كفاية!</span>
            <img src={coinUrl} alt="coin" className="w-5 h-5 drop-shadow-md" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const [state, setState]           = useState<GameState>(INITIAL_STATE)
  const [showLowBalance, setShowLowBalance] = useState(false)
  const lowBalanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [tutorialSlot, setTutorialSlot] = useState<number | null>(null)
  const [globalTime, setGlobalTime] = useState(0)

  // ── Tutorial Sequence at Startup ──────────────────────────────────────
  useEffect(() => {
    let t = 0
    // Small initial delay before the tutorial sequence begins
    const delay = setTimeout(() => {
      const loop = setInterval(() => {
        if (t > 7) {
          clearInterval(loop)
          setTimeout(() => setTutorialSlot(null), 300) // fade out delay
        } else {
          setTutorialSlot(t)
          t++
        }
      }, 1000) // move every 1 second
    }, 500)
    return () => clearTimeout(delay)
  }, [])

  // ── Strict Real-time Game Loop (Referee Timer) ───────────────────────
  useEffect(() => {
    // 1 game cycle = 20s (bet) + 5s (spin) + 5s (result) = 30 seconds
    const timer = setInterval(() => setGlobalTime(t => t + 1), 1000)
    return () => clearInterval(timer)
  }, [])

  const loopSec = globalTime % 30
  // Derived state!
  const phase = loopSec < 20 ? 'idle' : (loopSec < 25 ? 'spinning' : 'result')
  // Time remaining in current phase:
  const secondsLeft = 
      phase === 'idle' ? 20 - loopSec :
      phase === 'spinning' ? 25 - loopSec :
      30 - loopSec

  // Sync derived phase to GameState triggers
  useEffect(() => {
    if (phase === 'idle' && state.spinState !== 'idle') {
      // New round begins
      setState(s => ({ ...s, spinState: 'idle', isWinCelebrating: false, slotBets: {}, spinResult: null }))
    } else if (phase === 'spinning' && state.spinState === 'idle') {
      // Locking bets, telling wheel to spin
      setState(s => ({ ...s, spinState: 'spinning' }))
    }
  }, [phase, state.spinState])

  // ── Bet chip selection ────────────────────────────────────────────────
  const handleBetChange = useCallback((amount: BetAmount) => {
    setState(s => {
      if (s.hud.diamondsRemaining < amount) {
        setShowLowBalance(true)
        if (lowBalanceTimerRef.current) clearTimeout(lowBalanceTimerRef.current)
        lowBalanceTimerRef.current = setTimeout(() => setShowLowBalance(false), 2500)
      }
      return { ...s, selectedBet: amount }
    })
  }, [])

  const handleSlotClick = useCallback((slotIndex: number) => {
    setState(s => {
      if (s.spinState !== 'idle') return s
      const cost = s.selectedBet
      if (s.hud.diamondsRemaining < cost) {
        setShowLowBalance(true)
        if (lowBalanceTimerRef.current) clearTimeout(lowBalanceTimerRef.current)
        lowBalanceTimerRef.current = setTimeout(() => setShowLowBalance(false), 2500)
        return s
      }
      // Accumulate chips on the slot
      const prev = s.slotBets[slotIndex] ?? 0
      return {
        ...s,
        slotBets: { ...s.slotBets, [slotIndex]: prev + cost },
        hud: { ...s.hud, diamondsRemaining: s.hud.diamondsRemaining - cost },
      }
    })
  }, [])

  // ── Category click = place current bet chip on all category slots ─────
  const handleCategoryClick = useCallback((category: 'pizza' | 'salad') => {
    setState(s => {
      if (s.spinState !== 'idle') return s
      const cost = s.selectedBet * 4 // betting on 4 slots
      if (s.hud.diamondsRemaining < cost) {
        setShowLowBalance(true)
        if (lowBalanceTimerRef.current) clearTimeout(lowBalanceTimerRef.current)
        lowBalanceTimerRef.current = setTimeout(() => setShowLowBalance(false), 2500)
        return s
      }
      const newSlotBets = { ...s.slotBets }
      const slotsToUpdate = category === 'pizza' ? [1, 3, 5, 7] : [0, 2, 4, 6]
      slotsToUpdate.forEach(idx => {
        newSlotBets[idx] = (newSlotBets[idx] ?? 0) + s.selectedBet
      })
      return {
        ...s,
        slotBets: newSlotBets,
        hud: { ...s.hud, diamondsRemaining: s.hud.diamondsRemaining - cost },
      }
    })
  }, [])

  // ── Spin complete ─────────────────────────────────────────────────────
  const handleSpinComplete = useCallback((result: SpinResult) => {
    setState(s => {
      const totalBet = Object.values(s.slotBets).reduce((a, b) => a + b, 0)
      
      const now = new Date()
      const newRecord = {
        winningItem: result.foodItem,
        diamondsWon: result.diamondsWon,
        slotBets: { ...s.slotBets },
        totalBet: totalBet,
        timestamp: `${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()}\n${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`,
        roundNumber: s.hud.roundsToday + 1,
      }

      const newHistory = [newRecord, ...s.history].slice(0, 50)

      return {
        ...s,
        spinState:        'result',
        spinResult:       result,
        isWinCelebrating: result.diamondsWon > 0, // ONLY popup if player actually won
        lastBetTotal:     totalBet,
        history:          newHistory,
        slotBets:         {},   // clear all bets after spin
        hud: {
          ...s.hud,
          diamondsRemaining: s.hud.diamondsRemaining + result.diamondsWon,
          winsToday:         s.hud.winsToday + result.diamondsWon,
          roundsToday:       s.hud.roundsToday + 1,
        },
      }
    })
  }, [])

  // ── Dismiss win overlay ───────────────────────────────────────────────
  const handleDismissCelebration = useCallback(() => {
    setState(s => ({
      ...s,
      isWinCelebrating: false,
      spinState:        'idle',
      spinResult:       null,
    }))
  }, [])

  // canSpin = true if ANY slot has a bet placed (used for future manual mode)
  const _totalBetPlaced = Object.values(state.slotBets).reduce((a, b) => a + b, 0)
  void _totalBetPlaced
  // No longer locking spin button on whether a bet was placed; spin is automatic.
  const canSpin = state.spinState === 'idle'

  return (
    <div
      className="relative flex flex-col items-center w-full h-dvh overflow-hidden"
      style={{
        backgroundColor: '#eece91',
        backgroundImage: 'radial-gradient(rgba(200, 150, 80, 0.2) 1.5px, transparent 1.5px)',
        backgroundSize: '10px 10px',
        maxWidth:   480,
        margin:     '0 auto',
      }}
      dir="rtl"
    >
      {/* Top bar */}
      <TopBar roundsToday={state.hud.roundsToday} />

      {/* Wheel area */}
      <div 
        className="flex-1 flex items-center justify-center w-full relative px-1 py-1 min-h-0"
        style={{ transform: 'scale(0.85)' }}
      >
        <Wheel3D
          selectedBet={state.selectedBet}
          slotBets={state.slotBets}
          hotSlots={state.hotSlots}
          onSpinComplete={handleSpinComplete}
          onSlotClick={handleSlotClick}
          spinState={state.spinState}
          winnerSlot={state.spinResult?.slotIndex ?? null}
          tutorialSlot={tutorialSlot}
          secondsLeft={secondsLeft}
          disabled={!canSpin}
        />
      </div>

      {/* ── Decor Row: Salad | Green Banner | Pizza ── */}
      <div
        className="w-full flex flex-row justify-between items-end px-3 z-30 shrink-0 -mb-3"
        dir="ltr"
      >
        {/* Left Pedestal: Salad */}
        <div 
          className="flex flex-col items-center shrink-0 cursor-pointer group"
          onClick={() => handleCategoryClick('salad')}
        >
          <div className="text-[36px] drop-shadow-lg leading-none group-hover:scale-110 transition-transform active:scale-95">🥗</div>
          <div className="bg-[#fffbeb] border-[2px] border-amber-800 rounded-sm px-2 py-0.5 shadow-md min-w-[52px] text-center group-hover:bg-green-100 transition-colors">
            <span className="text-[#92400e] font-black text-[11px] tracking-wider" style={{ fontFamily: 'var(--font-display)' }}>Salad</span>
          </div>
        </div>

        {/* Center Green Banner */}
        <div
          className="flex-1 flex items-center justify-center self-center rounded-full mx-2 px-3 py-2.5 shadow-[0_4px_12px_rgba(0,0,0,0.6)] border-b-[4px] border-green-800"
          style={{ background: 'linear-gradient(to bottom, #4ade80, #16a34a)' }}
        >
          <span
            className="text-white font-black tracking-wide leading-none text-center"
            style={{ fontFamily: 'var(--font-arabic)', fontSize: 'clamp(11px, 3vw, 14px)', textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}
          >
            اختر مقدار الرهان ◂ اختر الطعام
          </span>
        </div>

        {/* Right Pedestal: Pizza */}
        <div 
          className="flex flex-col items-center shrink-0 cursor-pointer group"
          onClick={() => handleCategoryClick('pizza')}
        >
          <div className="text-[36px] drop-shadow-lg leading-none group-hover:scale-110 transition-transform active:scale-95">🍕</div>
          <div className="bg-[#fffbeb] border-[2px] border-amber-800 rounded-sm px-2 py-0.5 shadow-md min-w-[52px] text-center group-hover:bg-amber-100 transition-colors">
            <span className="text-[#92400e] font-black text-[11px] tracking-wider" style={{ fontFamily: 'var(--font-display)' }}>Pizza</span>
          </div>
        </div>
      </div>

      {/* Wooden control panel */}
      <WoodenPanel
        selectedBet={state.selectedBet}
        onBetChange={handleBetChange}
        disabled={state.spinState !== 'idle'}
        diamondsRemaining={state.hud.diamondsRemaining}
        winsToday={state.hud.winsToday}
        history={state.history}
      />

      {/* Win celebration */}
      {state.spinResult && (
        <WinCelebration
          result={state.spinResult}
          show={state.isWinCelebrating}
          onDismiss={handleDismissCelebration}
          totalBet={(state as GameState & { lastBetTotal?: number }).lastBetTotal ?? 0}
        />
      )}

      <LowBalanceToast show={showLowBalance} />

    </div>
  )
}