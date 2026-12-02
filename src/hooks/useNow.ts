import { useEffect, useState } from 'react'

/** Tick every second; refresh immediately when tab becomes visible. */
export function useNow(active = true): number {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!active) return

    const tick = () => setNow(Date.now())

    const onVis = () => {
      if (document.visibilityState === 'visible') tick()
    }

    tick()
    const id = window.setInterval(tick, 1000)
    document.addEventListener('visibilitychange', onVis)

    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [active])

  return now
}
