/**
 * WebSocket client stub.
 * Replace URL and implement message handling once backend contract is known.
 */

import type { WSMessage } from '@/types/game'

type MessageHandler = (msg: WSMessage) => void

let socket: WebSocket | null = null
const handlers: Set<MessageHandler> = new Set()

export function connectWebSocket(url: string = 'ws://localhost:8080/ws') {
  if (socket && socket.readyState === WebSocket.OPEN) return

  socket = new WebSocket(url)

  socket.addEventListener('message', (event) => {
    try {
      const msg: WSMessage = JSON.parse(event.data as string)
      handlers.forEach((h) => h(msg))
    } catch {
      // ignore malformed frames
    }
  })

  socket.addEventListener('close', () => {
    // Auto-reconnect after 3 seconds
    setTimeout(() => connectWebSocket(url), 3000)
  })
}

export function onMessage(handler: MessageHandler): () => void {
  handlers.add(handler)
  return () => handlers.delete(handler)
}

export function sendMessage(msg: object) {
  if (socket?.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(msg))
  }
}

export function disconnectWebSocket() {
  socket?.close()
  socket = null
}
