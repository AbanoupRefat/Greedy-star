# Greedy Star — Frontend

## Stack
- React + TypeScript + Vite
- Tailwind CSS
- WebSocket (backend handled by teammate)

## UI Rules
- RTL Arabic layout throughout
- No emoji as icons — SVG assets only from /src/assets/icons/
- Mobile-first, arcade game aesthetic
- Warm orange/amber palette, wooden textures
- Never use: Inter, Roboto, Arial, Space Grotesk fonts
- Never use: purple gradients, flat card dashboards, generic layouts

## Key Components
- Wheel: 8 food item slots in orange bubbles, physics-based spin with deceleration easing, green glow ring on selected slot, fixed pointer while wheel rotates
- Betting bar: 5 diamond chip buttons (10/100/500/1000/10000), active chip visually elevated
- HUD: remaining diamonds, today's wins, records — all live via WebSocket
- Countdown timer inside kawaii star character at wheel center
- Win celebration: particle burst, exaggerated bounce (joy-delight principle)
- Category tabs: horizontal scrollable food filter row, RTL

## Animation Rules
- Wheel spin: cubic-bezier deceleration, never linear stop
- All animations respect prefers-reduced-motion
- Use skills from .agent/skills/06-by-emotional-outcome/joy-delight for wins
- Use skills from .agent/skills/01-by-domain/game-development for wheel physics
- Use skills from .agent/skills/09-by-tool-framework/ matching chosen framework

## Folder Structure
src/
  components/
    wheel/
    hud/
    betting/
    celebration/
    tabs/
  assets/icons/
  hooks/
  types/
  lib/websocket/