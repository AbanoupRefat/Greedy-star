import { motion, AnimatePresence } from 'framer-motion'
import { foodIcons } from '@/assets/icons/FoodIcons'
import type { FoodItem } from '@/types/game'

interface RecordsModalProps {
  open: boolean
  onClose: () => void
  history: FoodItem[]
}

export function RecordsModal({ open, onClose, history }: RecordsModalProps) {
  // If no history, we can still show the modal with an empty state
  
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
              className="relative w-full max-w-md bg-[#2d1b11] rounded-3xl border-4 border-[#78350f] shadow-2xl overflow-hidden flex flex-col"
              style={{ maxHeight: '80vh', minHeight: '50vh' }}
            >
              {/* Wooden Header */}
              <div 
                className="relative py-4 px-6 border-b-4 border-[#78350f] shrink-0"
                style={{
                  background: 'linear-gradient(180deg, #9a3412 0%, #78350f 100%)',
                }}
              >
                <div className="absolute inset-0 opacity-20 wood-bg mix-blend-overlay" />
                <h2 
                  className="relative z-10 text-center text-[#fef08a] font-black text-2xl drop-shadow-md"
                  style={{ fontFamily: 'var(--font-arabic)' }}
                >
                  سجلاتي
                </h2>
                
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-1/2 -translate-y-1/2 left-4 w-8 h-8 rounded-full bg-[#451a03] border-2 border-[#b45309] text-white flex items-center justify-center font-bold z-20 active:scale-90 transition-transform"
                >
                  ×
                </button>
              </div>

              {/* Content List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar" dir="rtl">
                {history.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-[#a1a1aa] font-bold text-lg" style={{ fontFamily: 'var(--font-arabic)' }}>
                    لا توجد سجلات بعد
                  </div>
                ) : (
                  history.map((item, idx) => {
                    const Icon = foodIcons[item.iconKey]
                    return (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-[#451a03] p-3 rounded-2xl border-2 border-[#78350f]"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center p-1 border-2 border-[#b45309]">
                            {Icon && <Icon className="w-full h-full drop-shadow-sm" />}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-white font-bold" style={{ fontFamily: 'var(--font-arabic)', fontSize: '16px' }}>
                              {item.nameAr}
                            </span>
                            <span className="text-[#a1a1aa] text-sm font-bold" style={{ fontFamily: 'var(--font-arabic)' }}>
                              الجولة {history.length - idx}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col items-end">
                          <span className="text-[#fbbf24] font-black" style={{ fontFamily: 'var(--font-arabic)', fontSize: '18px' }}>
                            أضعاف {item.multiplier}
                          </span>
                          {/* We don't have exactly what they bet per round in GameState's history yet, 
                              but if we did we could show the bet amount vs win. We'll just show multiplier for now. */}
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
