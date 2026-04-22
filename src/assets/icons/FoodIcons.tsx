import type { ReactElement } from 'react'
import type { FoodIconKey } from '@/types/game'

// Import new high-quality SVGs
import carrotIcon   from './food-carrot.svg'
import fishIcon     from './food-fish.svg'
import broccoliIcon from './food-broccoli.svg'
import steakIcon    from './food-steak.svg'
import cornIcon     from './food-corn.svg'
import chickenIcon  from './food-chicken.svg'
import tomatoIcon   from './food-tomato.svg'
import shrimpIcon   from './food-shrimp.svg'

interface IconProps {
  className?: string
}

// ─── Direct Image Components ─────────────────────────────────────

export function CarrotIcon({ className }: IconProps) {
  return <img src={carrotIcon} className={`object-contain ${className || ''}`} alt="Carrot" aria-hidden="true" />
}

export function FishIcon({ className }: IconProps) {
  return <img src={fishIcon} className={`object-contain ${className || ''}`} alt="Fish" aria-hidden="true" />
}

export function BroccoliIcon({ className }: IconProps) {
  return <img src={broccoliIcon} className={`object-contain ${className || ''}`} alt="Broccoli" aria-hidden="true" />
}

export function MeatIcon({ className }: IconProps) {
  return <img src={steakIcon} className={`object-contain ${className || ''}`} alt="Steak" aria-hidden="true" />
}

export function CornIcon({ className }: IconProps) {
  return <img src={cornIcon} className={`object-contain ${className || ''}`} alt="Corn" aria-hidden="true" />
}

export function ChickenIcon({ className }: IconProps) {
  return <img src={chickenIcon} className={`object-contain ${className || ''}`} alt="Chicken" aria-hidden="true" />
}

export function TomatoIcon({ className }: IconProps) {
  return <img src={tomatoIcon} className={`object-contain ${className || ''}`} alt="Tomato" aria-hidden="true" />
}

export function EggIcon({ className }: IconProps) {
  return <img src={shrimpIcon} className={`object-contain ${className || ''}`} alt="Shrimp" aria-hidden="true" />
}

// ─── Icon map ──────────────────────────────────────────────────
export const foodIcons: Record<FoodIconKey, (props: IconProps) => ReactElement> = {
  carrot:   CarrotIcon,
  fish:     FishIcon,
  broccoli: BroccoliIcon,
  meat:     MeatIcon,
  corn:     CornIcon,
  chicken:  ChickenIcon,
  tomato:   TomatoIcon,
  egg:      EggIcon,
}
