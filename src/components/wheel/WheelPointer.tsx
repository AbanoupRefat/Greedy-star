import pointerIcon from '@/assets/icons/pointing-up-finger-svgrepo-com.svg'
import { motion } from 'framer-motion'

interface RevolvingPointerProps {
  /** Full wheel size in px (wheel center = wheelSize/2) */
  wheelSize: number
  /** Rotation angle from physics hook — drives the orbit */
  rotation: number
  /** Whether the hook is actively spinning */
  isSpinning: boolean
  /** Triggered after the wheel stops — plays tip bounce */
  stopped?: boolean
  /** Distance from center where the finger base sits (px) */
  hubRadius?: number
  /** Height of the finger image (px) — controls how far the tip reaches */
  fingerSize?: number
}

/**
 * The pointing-finger icon orbits around the wheel center.
 * 
 * Geometry:
 *   - The container (motion.div) is a full wheelSize square.
 *   - transformOrigin = wheel center → rotation sweeps the finger around.
 *   - The finger image is positioned at the TOP of the container,
 *     centered horizontally, with its base near hubRadius and tip
 *     pointing UPWARD (outward toward prizes).
 *   - A CSS rotate(180deg) on the img is NOT needed — the SVG naturally
 *     points up, which is exactly outward when at the 12-o'clock position.
 */
export function RevolvingPointer({
  wheelSize,
  rotation,
  isSpinning,
  stopped,
  hubRadius = 46,
  fingerSize = 64,
}: RevolvingPointerProps) {
  const cx = wheelSize / 2

  // Top of the finger image: place it so the BASE of the finger
  // aligns with hubRadius from center. The tip then extends inward
  // toward the center... wait, the finger points UP in the SVG.
  // So when placed at the top, center top of the container is 12 o'clock.
  // We want the TIP to point OUTWARD (upward = away from center = toward prize).
  // The image TOP = container top + some offset.
  // 
  // We want:
  //   fingerTip (top of image)  ≈ at outerRadius from hub edge
  //   fingerBase (bottom of image) ≈ at hubRadius from center
  //
  // center Y = cx. Hub edge is at cy - hubRadius from container top.
  // fingerBase (bottom of img) should sit at cy - hubRadius.
  // So imgTop = cy - hubRadius - fingerSize

  const imgTop = cx - hubRadius - fingerSize   // place finger base at hub edge

  return (
    <motion.div
      aria-hidden="true"
      className="absolute pointer-events-none"
      style={{
        width: wheelSize,
        height: wheelSize,
        top: 0,
        left: 0,
        zIndex: 25,
        transformOrigin: `${cx}px ${cx}px`,
      }}
      animate={{ rotate: rotation }}
      transition={{
        duration: isSpinning ? 4 : 0.05,
        // Ease-out cubic: starts fast, decelerates to a gentle stop
        ease: isSpinning ? [0.15, 0.85, 0.3, 1] : 'linear',
      }}
    >
      <img
        src={pointerIcon}
        alt=""
        draggable={false}
        style={{
          position: 'absolute',
          width: fingerSize,
          height: fingerSize,
          // Center the finger horizontally on the wheel center column
          left: cx - fingerSize / 2,
          top: imgTop,
          // The SVG finger naturally points UP → outward from center. No flip needed.
          // Drop shadow for depth
          filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.7))',
          // Bounce animation on stop
          animation: stopped
            ? 'pointer-tip-bounce 0.45s cubic-bezier(0.34,1.56,0.64,1) forwards'
            : undefined,
        }}
      />
    </motion.div>
  )
}
