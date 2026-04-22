import { useEffect, useState } from 'react'
import { FOOD_ITEMS, SpinResult, SpinState } from '@/types/game'
import { WheelSlot } from './WheelSlot'
import { WheelSpokes } from './WheelSpokes'
import { RevolvingPointer } from './WheelPointer'
import { StarCenter } from './StarCenter'
import { useWheelSpin } from '@/hooks/useWheelSpin'

interface WheelProps {
  selectedBet: number
  onSpinComplete: (result: SpinResult) => void
  spinState: SpinState
  winnerSlot: number | null
  secondsLeft: number
  disabled: boolean
}

export function Wheel({ selectedBet, onSpinComplete, spinState, winnerSlot, secondsLeft, disabled }: WheelProps) {
  const wheelSize = 340
  const radius = 130
  
  const [internalSpinState, setInternalSpinState] = useState<SpinState>('idle')

  const handleSpinDone = (slotIndex: number) => {
    // Generate the spin result
    const foodItem = FOOD_ITEMS[slotIndex]
    // The multiplier could be dynamic, but for now we just take the foodItem's base multiplier
    const multiplier = foodItem.multiplier

    setInternalSpinState('result')
    
    onSpinComplete({
      slotIndex,
      multiplier,
      foodItem,
      diamondsWon: multiplier * selectedBet
    })
  }

  const { rotation, spinToSlot, isSpinning } = useWheelSpin({
    onSpinComplete: handleSpinDone,
    totalSlots: 8,
    spinsBeforeStop: 8,
    spinDurationMs: 4000
  })

  // Watch external spinState to reset if dismissed
  useEffect(() => {
    if (spinState === 'idle') {
      setInternalSpinState('idle')
    }
  }, [spinState])

  const startSpin = () => {
    if (disabled || isSpinning) return
    setInternalSpinState('spinning')
    const randomSlot = Math.floor(Math.random() * 8)
    spinToSlot(randomSlot)
  }

  return (
    <div className="relative flex justify-center items-center" style={{ width: wheelSize, height: wheelSize }}>
      {/* Revolving Pointer — finger anchored at center, sweeping outward toward prizes */}
      <RevolvingPointer 
        wheelSize={wheelSize} 
        stopped={internalSpinState === 'result'} 
        rotation={rotation}
        isSpinning={isSpinning}
        hubRadius={44}
        fingerSize={68}
      />
      
      {/* The steady wheel */}
      <div className="absolute inset-0 flex justify-center items-center">
        {/* Spokes rendered inside the wheel rotation */}
        <WheelSpokes size={wheelSize} radius={radius} count={8} />

        {/* 8 slots */}
        {FOOD_ITEMS.map((item, i) => (
          <WheelSlot
            key={item.id}
            item={item}
            isWinner={internalSpinState === 'result' && winnerSlot === i}
            angle={i * (360 / 8)}
            radius={radius}
            wheelSize={wheelSize}
          />
        ))}
      </div>

      {/* Center piece (Star) */}
      <StarCenter 
        secondsLeft={secondsLeft} 
        onClick={startSpin} 
        disabled={disabled} 
        spinState={internalSpinState} 
      />
    </div>
  )
}
