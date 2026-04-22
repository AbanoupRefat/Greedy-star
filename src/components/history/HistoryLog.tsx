import { FoodItem } from '@/types/game'
import { foodIcons } from '@/assets/icons/FoodIcons'

interface HistoryLogProps {
  history: FoodItem[]
}

export function HistoryLog({ history }: HistoryLogProps) {
  const displayHistory = history.slice(0, 6)
  const paddedHistory = [...displayHistory]
  while (paddedHistory.length < 6) {
    paddedHistory.push(null as unknown as FoodItem)
  }

  return (
    // Outer wrapper: narrows the container so it doesn't stretch full width
    <div className="relative px-2" style={{ width: 'fit-content', maxWidth: '100%' }}>
      <div
        className="flex flex-row items-center px-3 py-1"
        style={{
          background: 'linear-gradient(to bottom, #d97706, #b45309)',
          boxShadow:
            'inset 0 4px 6px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(255, 255, 255, 0.1)',
          border: '2px solid rgba(120, 53, 15, 0.5)',
          borderRadius: 40,
          minHeight: 44,
          gap: 6,
        }}
      >
        {/* Circles — overlap is now half of original (-8 → -4) */}
        <div className="flex flex-row-reverse" dir="rtl">
          {paddedHistory.map((item, index) => {
            const isLatest = index === 0 && item
            const Icon = item ? foodIcons[item.iconKey] : null

            return (
              <div
                key={index}
                className="relative bg-white rounded-full flex items-center justify-center flex-shrink-0 border-2"
                style={{
                  width: 30,
                  height: 30,
                  // Reduced overlap: was -8, now -4
                  marginLeft: index < 5 ? -4 : 0,
                  borderColor: isLatest ? '#ef4444' : '#d4d4d8',
                  boxShadow:
                    'inset 0 -2px 3px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.35)',
                  zIndex: 6 - index,
                }}
              >
                {Icon && <Icon className="w-5 h-5 drop-shadow-md" />}

                {isLatest && (
                  <div
                    className="absolute -top-3 px-1 py-[1px] rounded-full text-white font-bold whitespace-nowrap bg-red-600 border border-red-800"
                    style={{
                      fontFamily: 'var(--font-arabic)',
                      fontSize: '8px',
                      zIndex: 10,
                      transform: 'rotate(-5deg)',
                    }}
                  >
                    جديد
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Label */}
        <div
          className="text-[#fef08a] font-bold whitespace-nowrap drop-shadow-md"
          style={{ fontFamily: 'var(--font-arabic)', fontSize: '13px' }}
        >
          النتائج
        </div>
      </div>
    </div>
  )
}