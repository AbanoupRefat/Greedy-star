// ─────────────────────────────────────────────────────────────
//  Greedy Star — Game Types
// ─────────────────────────────────────────────────────────────

/** A single food slot on the wheel */
export interface FoodItem {
  id: number
  /** Arabic name shown on slot */
  nameAr: string
  /** Multiplier shown on slot */
  multiplier: number
  /** SVG icon component path (from /src/assets/icons/) */
  iconKey: FoodIconKey
  /** Background color for slot bubble */
  color: string
}

export type FoodIconKey =
  | 'carrot'
  | 'fish'
  | 'broccoli'
  | 'meat'
  | 'corn'
  | 'chicken'
  | 'tomato'
  | 'egg'

export type BetAmount = 10 | 100 | 500 | 1000 | 10000

export type SpinState = 'idle' | 'anticipate' | 'spinning' | 'decelerating' | 'result'

export interface SpinResult {
  slotIndex: number
  multiplier: number
  foodItem: FoodItem
  diamondsWon: number
}

export interface HUDState {
  diamondsRemaining: number
  winsToday: number
  recordWin: number
  roundsToday: number
}

export interface GameRecord {
  winningItem: FoodItem
  diamondsWon: number
  slotBets: Record<number, number>
  totalBet: number
  timestamp: string
  roundNumber: number
}

export interface GameState {
  selectedBet: BetAmount
  spinState: SpinState
  spinResult: SpinResult | null
  hud: HUDState
  history: GameRecord[]
  /** Diamonds bet on each slot index (0-7). 0 = no bet placed. */
  slotBets: Record<number, number>
  /** Slot indices marked as "HOT" */
  hotSlots: Set<number>
  isWinCelebrating: boolean
}

/** WebSocket message stubs — to be typed when backend contract is known */
export type WSMessage =
  | { type: 'spin_result';    payload: SpinResult }
  | { type: 'hud_update';     payload: HUDState }
  | { type: 'countdown';      payload: { secondsLeft: number } }
  | { type: 'error';          payload: { message: string } }

/** The 8 food items (placeholder data — matches reference screenshot) */
export const FOOD_ITEMS: FoodItem[] = [
  { id: 0, nameAr: 'جزرة',   multiplier: 5,  iconKey: 'carrot',   color: '#f97316' },
  { id: 1, nameAr: 'دجاج',   multiplier: 15, iconKey: 'chicken',  color: '#f97316' },
  { id: 2, nameAr: 'بروكلي', multiplier: 5,  iconKey: 'broccoli', color: '#f97316' },
  { id: 3, nameAr: 'لحم',    multiplier: 25, iconKey: 'meat',     color: '#f97316' },
  { id: 4, nameAr: 'ذرة',    multiplier: 5,  iconKey: 'corn',     color: '#f97316' },
  { id: 5, nameAr: 'سمك',    multiplier: 45, iconKey: 'fish',     color: '#f97316' },
  { id: 6, nameAr: 'طماطم',  multiplier: 5,  iconKey: 'tomato',   color: '#f97316' },
  { id: 7, nameAr: 'بيض',    multiplier: 10, iconKey: 'egg',      color: '#f97316' },
]

export const BET_AMOUNTS: BetAmount[] = [10, 100, 500, 1000, 10000]

export const FOOD_CATEGORIES = [
  { id: 'all',      labelAr: 'الكل' },
  { id: 'pizza',    labelAr: 'بيتزا' },
  { id: 'salad',    labelAr: 'سلطة' },
  { id: 'chicken',  labelAr: 'دجاج' },
  { id: 'sweets',   labelAr: 'حلويات' },
  { id: 'seafood',  labelAr: 'مأكولات بحرية' },
]
