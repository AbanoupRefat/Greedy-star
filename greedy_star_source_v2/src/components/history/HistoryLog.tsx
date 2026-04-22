import { cn } from '@/lib/cn'
import { FoodItem } from '@/types/game'
import { foodIcons } from '@/assets/icons/FoodIcons'

interface HistoryLogProps {
  history: FoodItem[]
}

export function HistoryLog({ history }: HistoryLogProps) {
  // We want exactly 6 items for the layout
  const displayHistory = history.slice(0, 6)
  
  // Create an array of 6 items, padding with null if history is shorter
  const paddedHistory = [...displayHistory]
  while (paddedHistory.length < 6) {
    paddedHistory.push(null as unknown as FoodItem) // Just for placeholder visuals
  }

  return (
    <div className="w-full relative px-2">
      <div 
        className="w-full rounded-full flex flex-row items-center justify-between px-3 py-2"
        style={{
          background: 'linear-gradient(to bottom, #d97706, #b45309)',
          boxShadow: 'inset 0 4px 6px rgba(0, 0, 0, 0.4), 0 2px 4px rgba(255, 255, 255, 0.1)',
          border: '2px solid rgba(120, 53, 15, 0.5)'
        }}
      >
        {/* Results Circles (RTL order - newest is usually first, but screenshot shows "النتائج" on right, meaning latest is on the left? Wait, RTL means right to left. But "النتائج" text is on the right. Let's arrange them accordingly) */}
        
        <div className="flex flex-row-reverse gap-2 flex-1" dir="rtl">
          {paddedHistory.map((item, index) => {
            const isLatest = index === 0 && item
            const Icon = item ? foodIcons[item.iconKey] : null
            
            return (
              <div 
                key={index}
                className="relative bg-white rounded-full flex items-center justify-center flex-shrink-0 border-2"
                style={{ 
                  width: 42, 
                  height: 42, 
                  borderColor: isLatest ? '#ef4444' : '#d4d4d8',
                  boxShadow: 'inset 0 -2px 4px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.3)'
                }}
              >
                {Icon && <Icon className="w-6 h-6 drop-shadow-md" />}
                
                {isLatest && (
                  <div 
                    className="absolute -top-3 px-1.5 py-[1px] rounded-full text-white font-bold whitespace-nowrap bg-red-600 border border-red-800"
                    style={{ 
                      fontFamily: 'var(--font-arabic)', 
                      fontSize: '9px',
                      zIndex: 10,
                      transform: 'rotate(-5deg)'
                    }}
                  >
                    جديد
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Label on the right (RTL, so it's technically at the start of the row) */}
        <div 
          className="mr-2 text-[#fef08a] font-bold whitespace-nowrap drop-shadow-md"
          style={{ fontFamily: 'var(--font-arabic)', fontSize: '13px' }}
        >
          النتائج
        </div>
      </div>
    </div>
  )
}
