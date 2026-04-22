import { useRef } from 'react'
import { cn } from '@/lib/cn'
import { FOOD_CATEGORIES, FOOD_ITEMS } from '@/types/game'
import { foodIcons } from '@/assets/icons/FoodIcons'

interface CategoryTabsProps {
  activeCategory: string
  onCategoryChange: (id: string) => void
}

export function CategoryTabs({ activeCategory, onCategoryChange }: CategoryTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <div
      className="w-full"
      style={{
        background: 'linear-gradient(to bottom, #92400e, #78350f)',
        borderTop: '2px solid #fbbf24',
        borderRadius: '0 0 16px 16px',
        paddingBottom: 'env(safe-area-inset-bottom, 0px)',
      }}
    >
      {/* Scrollable food icon row (RTL) */}
      <div
        ref={scrollRef}
        className="flex flex-row-reverse overflow-x-auto gap-3 px-3 py-2 scrollbar-none"
        style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch' }}
        role="tablist"
        aria-label="فئات الطعام"
      >
        {FOOD_ITEMS.map((item) => {
          const Icon = foodIcons[item.iconKey]
          const isActive = activeCategory === item.iconKey
          return (
            <button
              key={item.id}
              id={`tab-${item.iconKey}`}
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(item.iconKey)}
              className={cn(
                'flex flex-col items-center gap-0.5 flex-shrink-0',
                'rounded-xl px-2 py-1.5 transition-all duration-150',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fbbf24]',
                isActive
                  ? 'bg-[#fbbf24]/30 border border-[#fbbf24]'
                  : 'border border-transparent hover:bg-[#fbbf24]/10',
              )}
            >
              <div
                className={cn(
                  'rounded-full flex items-center justify-center',
                  'transition-transform duration-150',
                  isActive ? 'scale-110' : 'scale-100',
                )}
                style={{
                  width: 40,
                  height: 40,
                  background: isActive
                    ? 'linear-gradient(160deg, #fb923c, #ea580c)'
                    : 'rgba(251, 191, 36, 0.15)',
                  border: isActive ? '2px solid #fbbf24' : '2px solid rgba(251,191,36,0.3)',
                }}
              >
                <Icon className="w-6 h-6" />
              </div>
              <span
                className={cn(
                  'font-bold leading-none text-center whitespace-nowrap',
                  isActive ? 'text-[#fbbf24]' : 'text-white/70',
                )}
                style={{ fontFamily: 'var(--font-arabic)', fontSize: '9px', fontWeight: 600, letterSpacing: '0.03em' }}
              >
                {item.nameAr}
              </span>
            </button>
          )
        })}
      </div>

      {/* Category label tabs */}
      <div
        className="flex flex-row-reverse overflow-x-auto gap-1 px-3 pb-2 scrollbar-none"
        style={{ scrollbarWidth: 'none' }}
      >
        {FOOD_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            id={`cat-tab-${cat.id}`}
            onClick={() => onCategoryChange(cat.id)}
            className={cn(
              'flex-shrink-0 px-3 py-1 rounded-full font-bold transition-all duration-150',
              'border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fbbf24]',
              activeCategory === cat.id
                ? 'bg-[#fbbf24] text-[#78350f] border-[#fbbf24]'
                : 'bg-transparent text-white/70 border-white/20 hover:border-[#fbbf24]/50',
            )}
            style={{ fontFamily: 'var(--font-arabic)', fontSize: '11px', fontWeight: 600, letterSpacing: '0.03em' }}
          >
            {cat.labelAr}
          </button>
        ))}
      </div>
    </div>
  )
}
