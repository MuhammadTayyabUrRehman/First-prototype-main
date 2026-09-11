import { useSyncExternalStore } from 'react'
const query = '(prefers-reduced-motion: reduce)'
let videosPaused = false
const listeners = new Set<() => void>()
function subscribe(callback: () => void) {
  const media = window.matchMedia(query)
  listeners.add(callback)
  media.addEventListener('change', callback)
  return () => { listeners.delete(callback); media.removeEventListener('change', callback) }
}
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => videosPaused || window.matchMedia(query).matches, () => true)
}
export function useVideoPause() {
  const paused = useSyncExternalStore(subscribe, () => videosPaused, () => false)
  return { paused, toggle: () => { videosPaused = !videosPaused; listeners.forEach(listener => listener()) } }
}
