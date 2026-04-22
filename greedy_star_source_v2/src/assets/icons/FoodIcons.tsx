import type { ReactElement } from 'react'
import type { FoodIconKey } from '@/types/game'

// Import all SVGs as URLs
import carrotIcon from './carrot.svg'
import fishIcon from './fish.svg'
import broccoliIcon from './broccoli.svg'
import meatIcon from './meat.svg'
import cornIcon from './corn.svg'
import chickenIcon from './chicken-leg.svg'
import tomatoIcon from './tomato.svg'
import eggIcon from './fried-egg-.svg'

interface IconProps {
  className?: string
}

// ─── Direct Image Components ─────────────────────────────────────

export function CarrotIcon({ className }: IconProps) {
  return <img src={carrotIcon} className={className} alt="Carrot" aria-hidden="true" />
}

export function FishIcon({ className }: IconProps) {
  return <img src={fishIcon} className={className} alt="Fish" aria-hidden="true" />
}

export function BroccoliIcon({ className }: IconProps) {
  return <img src={broccoliIcon} className={className} alt="Broccoli" aria-hidden="true" />
}

export function MeatIcon({ className }: IconProps) {
  return <img src={meatIcon} className={className} alt="Meat" aria-hidden="true" />
}

export function CornIcon({ className }: IconProps) {
  return <img src={cornIcon} className={className} alt="Corn" aria-hidden="true" />
}

export function ChickenIcon({ className }: IconProps) {
  return <img src={chickenIcon} className={className} alt="Chicken" aria-hidden="true" />
}

export function TomatoIcon({ className }: IconProps) {
  return <img src={tomatoIcon} className={className} alt="Tomato" aria-hidden="true" />
}

export function EggIcon({ className }: IconProps) {
  return <img src={eggIcon} className={className} alt="Egg" aria-hidden="true" />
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
