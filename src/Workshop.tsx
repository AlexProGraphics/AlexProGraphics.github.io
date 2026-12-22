import { useEffect, useRef, useState } from 'react'
import type { Machine } from './machine'

// Optional enhancement. Text, controls and the original SVG are independent of WebGL.
export default function Workshop({ machine }: { machine: Machine }) {
  const host = useRef<HTMLDivElement>(null)
  const update = useRef<((state: Machine) => void) | null>(null)
  const [ready, setReady] = useState(false)
  const latestMachine = useRef(machine)
  useEffect(() => {
    const element = host.current!
    let dispose = () => {}
    let cancelled = false
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      import('./workshop3d').then(({ mountWorkshop }) => {
        if (cancelled) return
        try {
          const scene = mountWorkshop(element, () => setReady(true))
          dispose = scene.dispose
          update.current = scene.update
          scene.update(latestMachine.current)
        } catch { /* Original SVG remains readable; no blank/error screen. */ }
      }).catch(() => {})
    }, { rootMargin: '100px' })
    observer.observe(element)
    return () => { cancelled = true; observer.disconnect(); dispose(); update.current = null }
    // Scene lifetime is independent of task state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => { latestMachine.current = machine; update.current?.(machine) }, [machine])
  return <div ref={host} className={`webgl-layer ${ready ? 'ready' : ''}`} aria-hidden="true"/>
}
