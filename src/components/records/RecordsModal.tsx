import { motion, AnimatePresence } from 'framer-motion'
import { foodIcons } from '@/assets/icons/FoodIcons'
import { CoinIcon } from '@/components/ui/CoinIcon'
import type { GameRecord } from '@/types/game'
import { FOOD_ITEMS } from '@/types/game'

interface RecordsModalProps {
  open: boolean
  onClose: () => void
  history: GameRecord[]
}

function formatBetLabel(amount: number): string {
  if (amount >= 1_000_000) return `${amount / 1_000_000}M`
  if (amount >= 1_000) return `${amount / 1_000}K`
  return amount.toString()
}

export function RecordsModal({ open, onClose, history }: RecordsModalProps) {
  const personalHistory = history.filter(record => record.totalBet > 0)

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[500px] bg-[#115e59] rounded-3xl border-4 border-[#134e4a] shadow-2xl overflow-hidden flex flex-col"
              style={{ maxHeight: '85vh', minHeight: '60vh', background: 'linear-gradient(180deg, #0f766e 0%, #115e59 100%)' }}
            >
              {/* Header */}
              <div 
                className="relative py-4 px-6 border-b-4 border-[#134e4a] shrink-0 bg-[#0f766e]"
              >
                <h2 
                  className="relative z-10 text-center text-white font-black text-2xl drop-shadow-md"
                  style={{ fontFamily: 'var(--font-arabic)' }}
                >
                  تاريخي
                </h2>
                
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-1/2 -translate-y-1/2 left-4 w-8 h-8 rounded-full bg-[#134e4a] border-2 border-[#0d9488] text-white flex items-center justify-center font-bold z-20 active:scale-90 transition-transform"
                >
                  ×
                </button>
              </div>

              {/* Table Headers */}
              <div 
                className="grid grid-cols-3 text-center py-3 border-b-2 border-[#134e4a]/50 shrink-0 text-white font-bold"
                style={{ fontFamily: 'var(--font-arabic)' }}
                dir="rtl"
              >
                <div>وقت الفراغ</div>
                <div className="border-r-2 border-l-2 border-[#134e4a]/50">تفاصيل الرهان</div>
                <div>نتائج المكافآت</div>
              </div>

              {/* Content List */}
              <div className="flex-1 overflow-y-auto custom-scrollbar" dir="rtl">
                {personalHistory.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-teal-200 font-bold text-lg" style={{ fontFamily: 'var(--font-arabic)' }}>
                    لا توجد سجلات بعد
                  </div>
                ) : (
                  personalHistory.map((record, idx) => {
                    const WinningIcon = foodIcons[record.winningItem.iconKey]
                    const dateParts = record.timestamp.split('\n')

                    // Convert slotBets to array of objects
                    const bets = Object.entries(record.slotBets).map(([slotIndex, amount]) => ({
                      item: FOOD_ITEMS[parseInt(slotIndex)],
                      amount
                    }))

                    return (
                      <div
                        key={idx}
                        className="grid grid-cols-3 border-b border-[#134e4a]/30 text-white min-h-[100px]"
                        style={{ fontFamily: 'var(--font-arabic)' }}
                      >
                        {/* Right: وقت الفراغ (Timestamp & Round) */}
                        <div className="flex flex-col items-center justify-center p-2 text-sm text-center">
                          {dateParts.map((part, i) => (
                            <span key={i} className="text-teal-100">{part}</span>
                          ))}
                          <span className="font-bold text-base mt-1">الجولة {record.roundNumber}</span>
                        </div>

                        {/* Middle: تفاصيل الرهان (Bet Details) */}
                        <div className="flex flex-col items-center justify-center p-2 border-r border-l border-[#134e4a]/30 gap-2">
                          {bets.length === 0 ? (
                            <span className="text-teal-200/50 text-sm">لا يوجد</span>
                          ) : (
                            bets.map((bet, bIdx) => {
                              const BetIcon = foodIcons[bet.item.iconKey]
                              return (
                                <div key={bIdx} className="flex items-center gap-1.5 justify-center">
                                  <span className="font-bold text-yellow-300 text-sm" dir="ltr">
                                    {formatBetLabel(bet.amount)}
                                  </span>
                                  <CoinIcon className="w-4 h-4" />
                                  <div className="w-6 h-6 ml-1">
                                    {BetIcon && <BetIcon className="w-full h-full drop-shadow-md" />}
                                  </div>
                                </div>
                              )
                            })
                          )}
                        </div>

                        {/* Left: نتائج المكافآت (Reward Results) */}
                        <div className="flex flex-col items-center justify-center p-2 gap-2">
                          <div className="flex items-center gap-1.5 justify-center">
                            <span className="font-bold text-yellow-300 text-sm" dir="ltr">
                              {formatBetLabel(record.diamondsWon)}
                            </span>
                            <CoinIcon className="w-4 h-4" />
                            <div className="w-8 h-8 bg-white/10 rounded-full p-1 ml-1 flex items-center justify-center shadow-inner">
                              {WinningIcon && <WinningIcon className="w-full h-full drop-shadow-md" />}
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
