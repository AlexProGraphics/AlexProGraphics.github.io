import { useEffect, useRef, useState } from 'react'
import type { Lang } from './data'

const plotTop = 30
const plotFooter = 40
const intervalMultiplier = 1.65

export default function ForecastCanvas({ paused, horizon, lang }: { paused: boolean; horizon: number; lang: Lang }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const pointer = useRef({ x: .61, y: .5, active: false })
  const config = useRef({ paused, horizon, lang })
  const refresh = useRef<(redraw?: boolean) => void>(() => {})
  const [readout, setReadout] = useState<{ hour: number; p10: number; p50: number; p90: number } | null>(null)
  useEffect(() => {
    const changed = config.current.horizon !== horizon || config.current.lang !== lang
    config.current = { paused, horizon, lang }
    refresh.current(changed)
  }, [paused, horizon, lang])
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0, clock = 0, previous = 0, visible = false
    let width = 500, height = 340
    const fit = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width; height = rect.height
      const dpr = Math.min(devicePixelRatio || 1, 2)
      canvas.width = width * dpr; canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }
    const resize = new ResizeObserver(fit)
    const plotHeight = () => Math.max(0, height - plotTop - plotFooter)
    const curve = (t: number) => plotTop + plotHeight() * (.55 - .17 * Math.sin(t * 7 - .8) - .075 * Math.sin(t * 20 + clock * .23) - t * .09)
    const band = (t: number) => {
      const modulation = 1 + Math.sin(t * 6 + clock * .3) * .12 + (pointer.current.active ? Math.exp(-Math.pow((t - pointer.current.x) * 5, 2)) * (pointer.current.y - .3) * .65 : 0)
      return plotHeight() * (.02 + (.45 + t * .55) * config.current.horizon * .0012) * modulation
    }
    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      const left = 30, right = width - 15, top = plotTop, bottom = plotTop + plotHeight()
      ctx.lineWidth = 1; ctx.strokeStyle = 'oklch(0.70 0.021 250 / .14)'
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
      gradient.addColorStop(0, 'oklch(0.78 0.16 150 / .025)'); gradient.addColorStop(1, 'oklch(0.78 0.16 150 / .15)')
      trace(intervalMultiplier); ctx.fillStyle = gradient; ctx.fill()
      trace(.85); ctx.fillStyle = 'oklch(0.78 0.16 150 / .075)'; ctx.fill()
      for (const m of [-intervalMultiplier, intervalMultiplier]) {
        ctx.beginPath(); ctx.strokeStyle = 'oklch(0.78 0.16 150 / .22)'; ctx.setLineDash([3, 5])
        for (let i = 0; i <= 150; i++) { const t = i / 150; const y = curve(t) + band(t) * m; if (!i) ctx.moveTo(x(t), y); else ctx.lineTo(x(t), y) }
        ctx.stroke(); ctx.setLineDash([])
      }
      ctx.beginPath(); ctx.strokeStyle = 'oklch(0.78 0.16 150)'; ctx.lineWidth = 2
      for (let i = 0; i <= 150; i++) { const t = i / 150; if (!i) ctx.moveTo(x(t), curve(t)); else ctx.lineTo(x(t), curve(t)) }
      ctx.shadowColor = 'oklch(0.78 0.16 150)'; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0
      const t = pointer.current.x, px = x(t), py = curve(t)
      if (pointer.current.active) {
      ctx.beginPath(); ctx.strokeStyle = 'oklch(0.80 0.15 75 / .60)'; ctx.lineWidth = 1; ctx.setLineDash([2, 4]); ctx.moveTo(px, top); ctx.lineTo(px, bottom); ctx.stroke(); ctx.setLineDash([])
      ctx.beginPath(); ctx.arc(px, py, 12, 0, Math.PI * 2); ctx.fillStyle = 'oklch(0.78 0.16 150 / .1)'; ctx.fill()
      ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fillStyle = 'oklch(0.80 0.15 75)'; ctx.fill()
      const value = (y: number) => Math.round(66 + (.5 - (y - top) / (plotHeight() || 1)) * 52.5)
      const interval = band(t) * intervalMultiplier
      const next = { hour: Math.round(t * 24), p10: value(py + interval), p50: value(py), p90: value(py - interval) }
      setReadout(old => old && Object.keys(next).every(key => old[key as keyof typeof next] === next[key as keyof typeof next]) ? old : next)
      } else setReadout(old => old === null ? old : null)
      ctx.font = '12px "JetBrains Mono", monospace'; ctx.fillStyle = 'oklch(0.72 0.02 250)'
      const hours = width < 420 ? [0, 6, 12, 18, 24] : [0, 4, 8, 12, 16, 20, 24]
      hours.forEach((hour, i) => {
        ctx.textAlign = i === 0 ? 'left' : i === hours.length - 1 ? 'right' : 'center'
        ctx.fillText(`${String(hour).padStart(2, '0')}:00`, x(hour / 24), height - 14)
      })
      ctx.textAlign = 'left'
    }
    const running = () => visible && !config.current.paused && !media.matches && !document.hidden
    function tick(time: number) {
      frame = 0
      if (!running()) { previous = 0; return }
      if (previous) clock += Math.min((time - previous) / 1000, .05)
      previous = time; draw(); frame = requestAnimationFrame(tick)
    }
    const sync = (redraw = false) => {
      if (!running()) { cancelAnimationFrame(frame); frame = 0; previous = 0 }
      else if (!frame) frame = requestAnimationFrame(tick)
      if (redraw) draw()
    }
    refresh.current = sync
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && !canvas.hasPointerCapture(event.pointerId)) return
      const r = canvas.getBoundingClientRect(); pointer.current.x = Math.max(0, Math.min(1, (event.clientX - r.left - 30) / (r.width - 45))); pointer.current.y = Math.max(0, Math.min(1, (event.clientY - r.top) / r.height)); pointer.current.active = true; draw()
    }
    const down = (event: PointerEvent) => { canvas.setPointerCapture(event.pointerId); canvas.focus({ preventScroll: true }); move(event) }
    const clear = () => { pointer.current.active = false; draw() }
    const up = (event: PointerEvent) => { if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId) }
    const leave = (event: PointerEvent) => { if (event.pointerType === 'mouse') clear() }
    const focus = () => { pointer.current.active = true; draw() }
    const key = (event: KeyboardEvent) => {
      const delta = event.key === 'ArrowRight' || event.key === 'ArrowUp' ? 1 / 24 : event.key === 'ArrowLeft' || event.key === 'ArrowDown' ? -1 / 24 : 0
      if (!delta && !['Home', 'End', 'Escape'].includes(event.key)) return
      event.preventDefault()
      if (event.key === 'Escape') { clear(); return }
      pointer.current.x = event.key === 'Home' ? 0 : event.key === 'End' ? 1 : Math.max(0, Math.min(1, pointer.current.x + delta))
      pointer.current.active = true; draw()
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    let dprQuery: MediaQueryList
    const dprChange = () => { dprQuery?.removeEventListener('change', dprChange); fit(); dprQuery = matchMedia(`(resolution: ${devicePixelRatio}dppx)`); dprQuery.addEventListener('change', dprChange) }
    const visibility = () => sync()
    dprChange(); observer.observe(canvas); resize.observe(canvas)
    media.addEventListener('change', visibility); document.addEventListener('visibilitychange', visibility)
    canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', clear); canvas.addEventListener('pointerleave', leave)
    canvas.addEventListener('focus', focus); canvas.addEventListener('blur', clear); canvas.addEventListener('keydown', key)
    return () => {
      refresh.current = () => {}; cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect()
      dprQuery.removeEventListener('change', dprChange); media.removeEventListener('change', visibility); document.removeEventListener('visibilitychange', visibility)
      canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', clear); canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('focus', focus); canvas.removeEventListener('blur', clear); canvas.removeEventListener('keydown', key)
    }
  }, [])
  const text = readout ? `${String(readout.hour).padStart(2, '0')}:00 · P10 ${readout.p10} / P50 ${readout.p50} / P90 ${readout.p90}` : ''
  return <div className="forecast-explorer"><canvas ref={ref} className="forecast-canvas" tabIndex={0} role="slider" aria-label={lang === 'es' ? 'Explorar previsión ilustrativa por hora' : 'Explore illustrative forecast by hour'} aria-describedby="chart-help" aria-valuemin={0} aria-valuemax={24} aria-valuenow={readout?.hour ?? 15} aria-valuetext={text || (lang === 'es' ? 'Usa las flechas para explorar P10, P50 y P90' : 'Use arrow keys to explore P10, P50 and P90')} /><output className="chart-readout" aria-hidden="true">{text || (lang === 'es' ? 'P10 / P50 / P90 · explora el gráfico' : 'P10 / P50 / P90 · explore the chart')}</output></div>
}
