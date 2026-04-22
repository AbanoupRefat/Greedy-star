/** Custom cubic-bezier curves (joy-delight + game-development skills) */

/** Wheel deceleration — fast launch, long slow tail */
export const EASE_WHEEL_DECEL = [0.05, 0.9, 0.1, 1] as const

/** Joy bounce — overshoots slightly before settling */
export const EASE_JOY_BOUNCE = [0.34, 1.56, 0.64, 1] as const

/** Joy pop — larger overshoot for celebration */
export const EASE_JOY_POP = [0.175, 0.885, 0.32, 1.275] as const

/** Joy elastic — elastic in/out for reward text */
export const EASE_JOY_ELASTIC = [0.68, -0.55, 0.265, 1.55] as const

/** Standard ease-out for entrances */
export const EASE_OUT = [0.0, 0.0, 0.2, 1.0] as const
