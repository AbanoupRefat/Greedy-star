import { useEffect, useRef, useCallback, useState } from 'react'
import * as THREE from 'three'
import { StarCenter } from './StarCenter'
import { FOOD_ITEMS } from '@/types/game'
import type { SpinResult, SpinState } from '@/types/game'

// ── SVG icon URLs ─────────────────────────────────────────────────────────
import carrotUrl   from '@/assets/icons/carrot.svg'
import fishUrl     from '@/assets/icons/fish.svg'
import broccoliUrl from '@/assets/icons/broccoli.svg'
import meatUrl     from '@/assets/icons/meat.svg'
import cornUrl     from '@/assets/icons/corn.svg'
import chickenUrl  from '@/assets/icons/chicken-leg.svg'
import tomatoUrl   from '@/assets/icons/tomato.svg'
import eggUrl      from '@/assets/icons/fried-egg-.svg'

const ICON_URLS: string[] = [
  carrotUrl, fishUrl, broccoliUrl, meatUrl,
  cornUrl,   chickenUrl, tomatoUrl, eggUrl,
]

// Slot i=1 (fish) is marked HOT by default
const DEFAULT_HOT_SLOTS = new Set([1])

// ── Easing ────────────────────────────────────────────────────────────────
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

// ── Helper: load image ────────────────────────────────────────────────────
function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload  = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

// ── Slot canvas: full bubble texture ─────────────────────────────────────
// 256×256 canvas with strict vertical layout:
//   Y ≈  35  → Bet pill (أنت: N)
//   Y ≈ 110  → Food icon (70×70)
//   Y ≈ 185  → Arabic multiplier (N أضعاف)
//   Y ≈ 215  → Diamond pips
// NO bottom English ribbon — it was overlapping the rim.
function makeSlotCanvas(
  food: typeof FOOD_ITEMS[number],
  icon: HTMLImageElement | null,
  betOnSlot: number,
  isHot: boolean,
  dimmed: boolean,
): HTMLCanvasElement {
  const SIZE = 256
  const cv   = document.createElement('canvas')
  cv.width = SIZE; cv.height = SIZE
  const ctx  = cv.getContext('2d')!
  const cx = 128, cy = 128

  // 1. The Base Shape & Split Background
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, 116, 0, Math.PI * 2)
  ctx.clip()

  // Top Section (Orange)
  const topGrad = ctx.createLinearGradient(0, 0, 0, 175)
  topGrad.addColorStop(0, '#FF9B26')
  topGrad.addColorStop(1, '#FF5E00')
  ctx.fillStyle = topGrad
  ctx.fillRect(0, 0, SIZE, 175)

  // Bottom Section (Yellow Banner)
  ctx.fillStyle = '#FFE67C'
  ctx.fillRect(0, 175, SIZE, 81)
  
  ctx.restore()

  // 2. The Multi-Layered Border
  // Inner Ring
  ctx.beginPath()
  ctx.arc(cx, cy, 116, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
  ctx.lineWidth = 2
  ctx.stroke()

  // Main Gold Rim
  ctx.beginPath()
  ctx.arc(cx, cy, 118, 0, Math.PI * 2)
  ctx.strokeStyle = '#F9A825'
  ctx.lineWidth = 6
  ctx.stroke()

  // Outer Edge
  ctx.beginPath()
  ctx.arc(cx, cy, 122, 0, Math.PI * 2)
  ctx.strokeStyle = '#D84315'
  ctx.lineWidth = 2
  ctx.stroke()

  // 3. The Glass Specular Highlights (Top-Left)
  ctx.save()
  
  // Highlight 1 (Larger)
  ctx.beginPath()
  ctx.ellipse(65, 55, 30, 10, -Math.PI / 6, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)'
  ctx.shadowColor = 'white'
  ctx.shadowBlur = 4
  ctx.fill()
  
  // Highlight 2 (Smaller)
  ctx.beginPath()
  ctx.ellipse(45, 80, 8, 4, -Math.PI / 4, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'
  // shadow state is inherited
  ctx.fill()
  
  ctx.restore() // Resets shadows

  // Helper for simple text shadow if needed elsewhere
  const setShadow = (blur = 4, offY = 2) => {
    ctx.shadowColor = 'rgba(0,0,0,0.5)'
    ctx.shadowBlur = blur
    ctx.shadowOffsetY = offY
  }
  const clearShadow = () => {
    ctx.shadowColor = 'transparent'
    ctx.shadowBlur = 0
    ctx.shadowOffsetY = 0
  }

  // ── Y = 35: Top Bet Pill ───────────────────────────────────────────────
  if (betOnSlot > 0) {
    const pillW = 120, pillH = 26, pillY = 35 - pillH / 2, pillX = cx - pillW / 2
    ctx.beginPath()
    ctx.roundRect(pillX, pillY, pillW, pillH, 13)
    const pillGrad = ctx.createLinearGradient(pillX, pillY, pillX, pillY + pillH)
    pillGrad.addColorStop(0, '#F97316')
    pillGrad.addColorStop(1, '#C2410C')
    ctx.fillStyle = pillGrad
    setShadow(3, 2)
    ctx.fill()
    clearShadow()
    ctx.strokeStyle = 'rgba(255,255,200,0.7)'
    ctx.lineWidth = 1.5
    ctx.stroke()

    ctx.font = 'bold 14px Cairo, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#ffffff'
    setShadow(3, 1)
    ctx.fillText(`أنت: ${betOnSlot.toLocaleString('en-US')}`, cx, 35)
    clearShadow()
  }

  // 4. Center Icon Placement ──────────────────────────────────────────────
  if (icon && icon.complete && icon.naturalWidth > 0) {
    const iSize = 90
    setShadow(6, 3)
    // Draw centered horizontally, y=95 vertically centered
    ctx.drawImage(icon, cx - iSize / 2, 95 - iSize / 2, iSize, iSize)
    clearShadow()
  }

  // 5. The Text (Bottom Banner) & Diamonds ────────────────────────────────
  // Draw the text (adjust slightly if diamonds are present, or stick to provided Y values)
  const hasDiamonds = betOnSlot > 0
  const textY = hasDiamonds ? 195 : 210 // Adjust up if diamonds present so they don't overlap
  
  ctx.font = 'bold 24px Cairo, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#934100' // High contrast dark brown/orange
  // No drop shadow requested for this bottom banner text
  ctx.fillText(`${food.multiplier} أضعاف`, cx, textY)

  // Diamonds
  const tier = betOnSlot === 0 ? 0
    : betOnSlot <= 10 ? 1
    : betOnSlot <= 100 ? 2
    : betOnSlot <= 500 ? 3
    : betOnSlot <= 1000 ? 4 : 5
  if (tier > 0) {
    const pipSize = 10
    const pipGap  = 14
    const totalW  = tier * pipGap - (pipGap - pipSize)
    const startX  = cx - totalW / 2
    for (let p = 0; p < tier; p++) {
      const px = startX + p * pipGap + pipSize / 2
      ctx.save()
      ctx.translate(px, 222) // Place below text
      ctx.rotate(Math.PI / 4)
      ctx.fillStyle = '#3B82F6'
      ctx.strokeStyle = '#BFDBFE'
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.rect(-4, -4, 8, 8)
      setShadow(2, 1)
      ctx.fill()
      ctx.shadowColor = 'transparent' // clear just for stroke
      ctx.stroke()
      ctx.restore()
    }
  }

  // ── HOT badge (top-left) ──────────────────────────────────────────────
  if (isHot) {
    ctx.save()
    ctx.translate(22, 22)
    ctx.beginPath()
    ctx.roundRect(-18, -10, 40, 20, 10)
    const hotGrad = ctx.createLinearGradient(-18, -10, 22, 10)
    hotGrad.addColorStop(0, '#EF4444')
    hotGrad.addColorStop(1, '#991B1B')
    ctx.fillStyle = hotGrad
    setShadow(4, 2)
    ctx.fill()
    clearShadow()
    ctx.strokeStyle = '#FCA5A5'
    ctx.lineWidth = 1.5
    ctx.stroke()
    
    ctx.font = 'bold 11px Cairo, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#ffffff'
    ctx.fillText('HOT', 3, 1)
    ctx.font = '12px sans-serif'
    ctx.fillText('🔥', 22, 1)
    ctx.restore()
  }

  // ── Shadow overlay (dim for spin animation) ───────────────────────────
  if (dimmed) {
    ctx.save()
    ctx.beginPath()
    ctx.arc(cx, cy, 122, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(0,0,0,0.6)'
    ctx.fill()
    ctx.restore()
  }

  return cv
}

// ── Props ─────────────────────────────────────────────────────────────────
interface Wheel3DProps {
  selectedBet:  number
  slotBets:     Record<number, number>
  hotSlots:     Set<number>
  onSpinComplete: (result: SpinResult) => void
  onSlotClick:  (slotIndex: number) => void
  spinState:    SpinState
  winnerSlot:   number | null
  secondsLeft:  number
  disabled:     boolean
}

// ─────────────────────────────────────────────────────────────────────────
export function Wheel3D({
  slotBets,
  hotSlots,
  onSpinComplete,
  onSlotClick,
  spinState,
  winnerSlot,
  secondsLeft,
  disabled,
}: Wheel3DProps) {
  // Use state to track dynamic wheel size based on viewport
  const [wheelSize, setWheelSize] = useState(340)

  // Measure once on mount and on resize
  useEffect(() => {
    const handleResize = () => {
      // Max bounds based on 480px app container minus padding
      const maxW = Math.min(window.innerWidth - 16, 460)
      setWheelSize(maxW)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const canvasRef        = useRef<HTMLCanvasElement>(null)
  const rendererRef      = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef         = useRef<THREE.Scene | null>(null)
  const cameraRef        = useRef<THREE.PerspectiveCamera | null>(null)
  const wheelGroupRef    = useRef<THREE.Group | null>(null)
  const slotMeshesRef    = useRef<THREE.Mesh[]>([])
  const winGlowRef       = useRef<THREE.Mesh | null>(null)
  const rafRef           = useRef<number>(0)
  const iconsRef         = useRef<(HTMLImageElement | null)[]>(Array(8).fill(null))

  // Shadow-roulette state
  const isSpinningRef      = useRef(false)
  const spinStartTimeRef   = useRef(0)
  const SPIN_DURATION      = 4500
  const spinTargetSlotRef  = useRef(0)
  const currentShadowSlot  = useRef(-1)   // which slot is currently UN-dimmed
  const lastSlotSwitchTime = useRef(0)
  const onSpinCompleteRef  = useRef(onSpinComplete)
  const internalSpinState  = useRef<SpinState>('idle')

  // Slot bet / hot refs for texture updates
  const slotBetsRef  = useRef(slotBets)
  const hotSlotsRef  = useRef(hotSlots)

  // React state for StarCenter re-renders
  const [currentSpinState, setCurrentSpinState] = useState<SpinState>('idle')

  // Keep refs in sync
  useEffect(() => { onSpinCompleteRef.current = onSpinComplete }, [onSpinComplete])
  useEffect(() => { slotBetsRef.current = slotBets }, [slotBets])
  useEffect(() => { hotSlotsRef.current = hotSlots }, [hotSlots])

  // ── Rebuild all slot textures from current refs ───────────────────────
  const refreshSlotTextures = useCallback((dimmedSlot = -1) => {
    slotMeshesRef.current.forEach((mesh, i) => {
      const mat = mesh.material as THREE.MeshBasicMaterial
      const cv  = makeSlotCanvas(
        FOOD_ITEMS[i],
        iconsRef.current[i],
        slotBetsRef.current[i] ?? 0,
        hotSlotsRef.current.has(i),
        dimmedSlot >= 0 && i !== dimmedSlot,
      )
      if (mat.map) {
        mat.map.image       = cv
        mat.map.needsUpdate = true
      }
    })
  }, [])

  // Refresh when bets/hot slots change (idle only)
  useEffect(() => {
    if (internalSpinState.current === 'idle') refreshSlotTextures()
  }, [slotBets, hotSlots, refreshSlotTextures])

  // ── Win glow ring ──────────────────────────────────────────────────────
  useEffect(() => {
    const wGroup = wheelGroupRef.current
    if (!wGroup) return
    if (winGlowRef.current) { wGroup.remove(winGlowRef.current); winGlowRef.current = null }
    if (winnerSlot === null || spinState !== 'result') return

    const a = (winnerSlot / 8) * Math.PI * 2 - Math.PI / 2
    const R = 1.72
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.54, 0.70, 48),
      new THREE.MeshBasicMaterial({ color: 0x10b981, side: THREE.DoubleSide }),
    )
    ring.position.set(Math.cos(a) * R, Math.sin(a) * R, 0.12)
    wGroup.add(ring)
    winGlowRef.current = ring
  }, [winnerSlot, spinState])

  // Reset on idle
  useEffect(() => {
    if (spinState === 'idle') {
      const wGroup = wheelGroupRef.current
      if (winGlowRef.current && wGroup) { wGroup.remove(winGlowRef.current); winGlowRef.current = null }
      isSpinningRef.current     = false
      internalSpinState.current = 'idle'
      currentShadowSlot.current = -1
      setCurrentSpinState('idle')
      refreshSlotTextures()
    }
  }, [spinState, refreshSlotTextures])

  // ── Slot raycasting (click) ────────────────────────────────────────────
  const raycaster  = useRef(new THREE.Raycaster())
  const mouse      = useRef(new THREE.Vector2())
  const onSlotClickRef = useRef(onSlotClick)
  useEffect(() => { onSlotClickRef.current = onSlotClick }, [onSlotClick])

  // ── Spin trigger ──────────────────────────────────────────────────────
  const spinToSlot = useCallback((slotIndex: number) => {
    if (isSpinningRef.current) return
    isSpinningRef.current     = true
    internalSpinState.current = 'spinning'
    setCurrentSpinState('spinning')
    spinTargetSlotRef.current    = slotIndex
    spinStartTimeRef.current     = performance.now()
    lastSlotSwitchTime.current   = performance.now()
    currentShadowSlot.current    = 0   // start from slot 0
  }, [])

  // ── Three.js scene (mount once) ───────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current!
    // We render the 3D scene at a high fixed resolution internally
    // and let CSS handle scaling it down to match the dynamic container width.
    const INTERNAL_SIZE = 600

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setSize(INTERNAL_SIZE, INTERNAL_SIZE, false)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace // FIX: vibrant colors
    renderer.shadowMap.enabled = false
    rendererRef.current = renderer

    const scene  = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
    camera.position.set(0, 0, 7.2) // FIX: Pull back to stop clipping outer rim
    sceneRef.current  = scene
    cameraRef.current = camera

    scene.add(new THREE.AmbientLight(0xffffff, 1.0))

    // ── Wheel group (STATIC — never rotates) ──────────────────────────
    const wheelGroup = new THREE.Group()
    scene.add(wheelGroup)
    wheelGroupRef.current = wheelGroup

    // Backing disc
    wheelGroup.add(new THREE.Mesh(
      new THREE.CircleGeometry(2.35, 72),
      new THREE.MeshBasicMaterial({ color: 0x7c3506 }),
    ))
    // Outer gold ring
    wheelGroup.add(new THREE.Mesh(
      new THREE.RingGeometry(2.25, 2.45, 72),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide }),
    ))

    // 8 wooden spokes
    for (let i = 0; i < 8; i++) {
      const angle   = (i / 8) * Math.PI * 2
      const spokeL  = 1.75
      const midR    = 0.45 + spokeL / 2 - 0.87

      // Border (behind)
      const border = new THREE.Mesh(
        new THREE.PlaneGeometry(0.28, spokeL + 0.04),
        new THREE.MeshBasicMaterial({ color: 0xEF6C00, side: THREE.DoubleSide }),
      )
      border.rotation.z = angle + Math.PI / 2
      border.position.set(Math.cos(angle) * midR, Math.sin(angle) * midR, 0.005)
      wheelGroup.add(border)

      // Fill (in front)
      const spoke = new THREE.Mesh(
        new THREE.PlaneGeometry(0.18, spokeL),
        new THREE.MeshBasicMaterial({ color: 0x8B4513, side: THREE.DoubleSide }),
      )
      spoke.rotation.z = angle + Math.PI / 2
      spoke.position.set(Math.cos(angle) * midR, Math.sin(angle) * midR, 0.01)
      wheelGroup.add(spoke)

      // Gold bolt
      const bolt = new THREE.Mesh(
        new THREE.CircleGeometry(0.07, 12),
        new THREE.MeshBasicMaterial({ color: 0xfbbf24 }),
      )
      bolt.position.set(Math.cos(angle) * 0.85, Math.sin(angle) * 0.85, 0.04)
      wheelGroup.add(bolt)
    }


    // ── 8 Slot bubbles ────────────────────────────────────────────────
    const SLOT_R = 1.72
    slotMeshesRef.current = []

    for (let i = 0; i < 8; i++) {
      const a   = (i / 8) * Math.PI * 2 - Math.PI / 2
      const x   = Math.cos(a) * SLOT_R
      const y   = Math.sin(a) * SLOT_R
      const cv  = makeSlotCanvas(FOOD_ITEMS[i], null, 0, DEFAULT_HOT_SLOTS.has(i), false)
      const tex = new THREE.CanvasTexture(cv)
      tex.colorSpace  = THREE.SRGBColorSpace  // FIX: match renderer output so colors stay vibrant
      tex.anisotropy  = renderer.capabilities.getMaxAnisotropy()
      const mesh = new THREE.Mesh(
        new THREE.CircleGeometry(0.56, 48),
        new THREE.MeshBasicMaterial({ map: tex }),
      )
      mesh.position.set(x, y, 0.08)
      mesh.userData.slotIndex = i
      wheelGroup.add(mesh)
      slotMeshesRef.current.push(mesh)
    }

    // Load icons async
    Promise.allSettled(ICON_URLS.map((url, i) =>
      loadImg(url).then(img => { iconsRef.current[i] = img })
    )).then(() => refreshSlotTextures())

    // ── Side props: Salad (left) and Pizza (right) ────────────────────
    const propPositions = [
      { x: -3.0, label: 'salad' },
      { x:  3.0, label: 'pizza' },
    ]
    propPositions.forEach(({ x }) => {
      // Checkered platform
      const platform = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.55, 0.2, 20),
        new THREE.MeshBasicMaterial({ color: 0x000000 }),
      )
      platform.position.set(x, -2.2, 0)
      platform.rotation.x = Math.PI / 2
      scene.add(platform)
    })

    // ── Canvas click → raycast → slot click ──────────────────────────
    function handleCanvasClick(e: MouseEvent) {
      if (internalSpinState.current !== 'idle') return
      const rect = canvas.getBoundingClientRect()
      mouse.current.x =  ((e.clientX - rect.left) / rect.width)  * 2 - 1
      mouse.current.y = -((e.clientY - rect.top)  / rect.height) * 2 + 1
      raycaster.current.setFromCamera(mouse.current, camera)
      const hits = raycaster.current.intersectObjects(slotMeshesRef.current)
      if (hits.length > 0) {
        const idx = hits[0].object.userData.slotIndex as number
        onSlotClickRef.current(idx)
      }
    }
    canvas.addEventListener('click', handleCanvasClick)

    // ── Animation loop ────────────────────────────────────────────────
    let winPulse = 0

    function animate(now: number) {
      rafRef.current = requestAnimationFrame(animate)

      if (isSpinningRef.current) {
        const elapsed  = now - spinStartTimeRef.current
        const tGlobal  = Math.min(elapsed / SPIN_DURATION, 1)
        const eased    = easeOutCubic(tGlobal)

        // How fast should shadow switch slots?
        // At t=0: interval ≈ 50ms (lightning fast)
        // At t=1: interval ≈ 800ms (crawling to a stop)
        const minInterval = 50
        const maxInterval = 750
        const interval = minInterval + (maxInterval - minInterval) * eased

        if (now - lastSlotSwitchTime.current >= interval) {
          lastSlotSwitchTime.current = now
          // Move shadow one slot clockwise
          currentShadowSlot.current = (currentShadowSlot.current + 1) % 8
          refreshSlotTextures(currentShadowSlot.current)
        }

        if (tGlobal >= 1) {
          isSpinningRef.current     = false
          internalSpinState.current = 'result'
          setCurrentSpinState('result')
          // Final: un-dim only the winner
          currentShadowSlot.current = spinTargetSlotRef.current
          refreshSlotTextures(spinTargetSlotRef.current)

          const slot = spinTargetSlotRef.current
          const food = FOOD_ITEMS[slot]
          const totalBet = slotBetsRef.current[slot] ?? 0
          onSpinCompleteRef.current({
            slotIndex:   slot,
            multiplier:  food.multiplier,
            foodItem:    food,
            diamondsWon: food.multiplier * (totalBet || 1),
          })
        }
      }

      // Win glow pulse
      if (winGlowRef.current) {
        winPulse += 0.05
        const c = new THREE.Color()
        c.lerpColors(
          new THREE.Color(0x10b981),
          new THREE.Color(0xa3e635),
          (Math.sin(winPulse) + 1) / 2,
        )
        ;(winGlowRef.current.material as THREE.MeshBasicMaterial).color = c
      }

      renderer.render(scene, camera)
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      canvas.removeEventListener('click', handleCanvasClick)
      cancelAnimationFrame(rafRef.current)
      renderer.dispose()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ── StarCenter click → start spin ─────────────────────────────────────
  const handleStarClick = useCallback(() => {
    if (disabled || isSpinningRef.current || internalSpinState.current !== 'idle') return
    const randomSlot = Math.floor(Math.random() * 8)
    spinToSlot(randomSlot)
  }, [disabled, spinToSlot])

  return (
    <div
      className="relative flex justify-center items-center w-full max-w-[440px] aspect-square mx-auto"
      style={{
        width: wheelSize, 
        height: wheelSize 
      }}
    >
      <canvas
        ref={canvasRef}
        className="relative z-10"
        style={{ width: '100%', height: '100%', display: 'block' }}
      />
      <div
        className="absolute z-20"
        style={{ top: '50%', left: '50%', transform: 'translate(-50%,-50%)', zIndex: 30 }}
      >
        <StarCenter
          secondsLeft={secondsLeft}
          onClick={handleStarClick}
          disabled={disabled}
          spinState={currentSpinState}
        />
      </div>
    </div>
  )
}
