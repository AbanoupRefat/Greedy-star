import { useState, useCallback, useRef, useEffect } from 'react'

interface UseWheelSpinProps {
  onSpinComplete: (index: number) => void
  totalSlots?: number
  spinsBeforeStop?: number
  spinDurationMs?: number
}

export function useWheelSpin({
  onSpinComplete,
  totalSlots = 8,
  spinsBeforeStop = 8,
  spinDurationMs = 4000,
}: UseWheelSpinProps) {
  const [rotation, setRotation] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)
  const targetRotationRef = useRef(0)

  const stopSpinTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const spinToSlot = useCallback((targetIndex: number) => {
    if (isSpinning) return

    setIsSpinning(true)
    
    // Calculate angle for the given slot.
    // Assuming slot 0 is at 0 degrees, slot 1 is at 360/totalSlots, etc.
    // If the top pointer is picking the top element, we might need a 90deg offset.
    // But let's just make it simple: we need to land precisely on `(360 / totalSlots) * targetIndex` difference.
    
    // Let's compute a new target rotation that adds at least `spinsBeforeStop` full turns
    // and lands on the appropriate negative angle to place slot N at the top.
    const slotAngle = 360 / totalSlots
    
    // The top position means the wheel is rotated by -(slot_angle * index). 
    // We add the spins: (360 * spinsBeforeStop)
    const baseRotation = targetRotationRef.current
    const remainder = baseRotation % 360
    const currentBase = baseRotation - remainder
    
    // New target relative to current base. 
    // Since the pointer spins to the slot (rather than wheel spinning slot to pointer),
    // targetAngle is simply the targetIndex * slotAngle.
    const targetAngle = (targetIndex * slotAngle) % 360
    
    const newTarget = currentBase + (360 * spinsBeforeStop) + targetAngle

    setRotation(newTarget)
    targetRotationRef.current = newTarget

    if (stopSpinTimer.current) clearTimeout(stopSpinTimer.current)
    
    stopSpinTimer.current = setTimeout(() => {
      setIsSpinning(false)
      onSpinComplete(targetIndex)
    }, spinDurationMs)
  }, [isSpinning, onSpinComplete, totalSlots, spinsBeforeStop, spinDurationMs])

  useEffect(() => {
    return () => {
      if (stopSpinTimer.current) clearTimeout(stopSpinTimer.current)
    }
  }, [])

  return { rotation, spinToSlot, isSpinning }
}
