import { useEffect, useRef } from 'react'

export default function ForecastCanvas({ paused, horizon }: { paused: boolean; horizon: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: .61, y: .5, active: false })
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0, clock = 0, previous = 0, visible = true
    let width = 500, height = 340
    const resize = new ResizeObserver(() => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width; height = rect.height
      const dpr = Math.min(devicePixelRatio || 1, 2)
      canvas.width = width * dpr; canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    })
    const curve = (t: number) => height * (.55 - .17 * Math.sin(t * 7 - .8) - .075 * Math.sin(t * 20 + clock * .23) - t * .09)
    const band = (t: number) => {
      const spread = (12 + t * horizon * .68) * (1 + Math.sin(t * 6 + clock * .3) * .12 + (pointer.current.active ? Math.exp(-Math.pow((t - pointer.current.x) * 5, 2)) * (pointer.current.y - .3) * .65 : 0))
      return Math.max(1, Math.min(spread, (curve(t) - 40) / 1.65, (height - 50 - curve(t)) / 1.65))
    }
    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      const left = 30, right = width - 15, top = 30, bottom = height - 40
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(200,220,196,.08)'
      for (let i = 0; i < 6; i++) {
        const y = top + (bottom - top) * i / 5
        ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke()
      }
      for (let i = 0; i < 7; i++) {
        const x = left + (right - left) * i / 6
        ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bottom); ctx.stroke()
      }
      const x = (t: number) => left + t * (right - left)
      const trace = (mult: number) => {
        ctx.beginPath()
        for (let i = 0; i <= 150; i++) { const t = i / 150; const y = curve(t) - band(t) * mult; if (i === 0) ctx.moveTo(x(t), y); else ctx.lineTo(x(t), y) }
        for (let i = 150; i >= 0; i--) { const t = i / 150; ctx.lineTo(x(t), curve(t) + band(t) * mult) }
        ctx.closePath()
      }
      const gradient = ctx.createLinearGradient(0, 0, width, height)
      gradient.addColorStop(0, 'rgba(204,255,139,.025)'); gradient.addColorStop(1, 'rgba(204,255,139,.15)')
      trace(1.65); ctx.fillStyle = gradient; ctx.fill()
      trace(.85); ctx.fillStyle = 'rgba(204,255,139,.075)'; ctx.fill()
      for (const m of [-1.65, 1.65]) {
        ctx.beginPath(); ctx.strokeStyle = 'rgba(204,255,139,.22)'; ctx.setLineDash([3, 5])
        for (let i = 0; i <= 150; i++) { const t = i / 150; const y = curve(t) + band(t) * m; if (!i) ctx.moveTo(x(t), y); else ctx.lineTo(x(t), y) }
        ctx.stroke(); ctx.setLineDash([])
      }
      ctx.beginPath(); ctx.strokeStyle = '#ccff8b'; ctx.lineWidth = 2
      for (let i = 0; i <= 150; i++) { const t = i / 150; if (!i) ctx.moveTo(x(t), curve(t)); else ctx.lineTo(x(t), curve(t)) }
      ctx.shadowColor = '#ccff8b'; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0
      const t = pointer.current.x, px = x(t), py = curve(t)
      ctx.beginPath(); ctx.strokeStyle = 'rgba(204,255,139,.45)'; ctx.lineWidth = 1; ctx.setLineDash([2, 4]); ctx.moveTo(px, top); ctx.lineTo(px, bottom); ctx.stroke(); ctx.setLineDash([])
      ctx.beginPath(); ctx.arc(px, py, 12, 0, Math.PI * 2); ctx.fillStyle = 'rgba(204,255,139,.1)'; ctx.fill()
      ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fillStyle = '#ccff8b'; ctx.fill()
      ctx.font = '10px "JetBrains Mono", monospace'; ctx.fillStyle = '#75816e'
      const hours = width < 420 ? [0, 6, 12, 18, 24] : [0, 4, 8, 12, 16, 20, 24]
      hours.forEach((hour, i) => {
        ctx.textAlign = i === 0 ? 'left' : i === hours.length - 1 ? 'right' : 'center'
        ctx.fillText(`${String(hour).padStart(2, '0')}:00`, x(hour / 24), height - 14)
      })
      ctx.textAlign = 'left'; ctx.fillStyle = '#ccff8b'
      const labelX = Math.min(Math.max(px - 29, left), right - 75)
      ctx.fillText(`P50 · ${Math.round(66 + (height / 2 - py) * .3)}`, labelX, py - 22)
    }
    function tick(time: number) {
      if (visible && !paused && !media.matches && !document.hidden) { clock += Math.min((time - previous) / 1000, .05); draw() }
      previous = time; frame = requestAnimationFrame(tick)
    }
    const move = (event: PointerEvent) => {
      const r = canvas.getBoundingClientRect(); pointer.current.x = Math.max(0, Math.min(1, (event.clientX - r.left - 30) / (r.width - 45))); pointer.current.y = (event.clientY - r.top) / r.height; pointer.current.active = true; draw()
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    observer.observe(canvas); resize.observe(canvas); canvas.addEventListener('pointermove', move)
    frame = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect(); canvas.removeEventListener('pointermove', move) }
  }, [paused, horizon])
  return <canvas ref={ref} aria-hidden="true" className="forecast-canvas" />
}
