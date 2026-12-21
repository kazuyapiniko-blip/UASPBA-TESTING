import { useRef } from 'react'
import { touch, live } from '../systems/store'

const press = (code: string) => window.dispatchEvent(new KeyboardEvent('keydown', { code }))
const R = 50

export default function TouchControls() {
  const knob = useRef<HTMLDivElement>(null)
  const last = useRef<{ x: number; y: number } | null>(null)
  const run = useRef<HTMLButtonElement>(null)
  if (!matchMedia('(pointer: coarse)').matches) return null

  const stick = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect()
    let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2)
    const l = Math.hypot(dx, dy); if (l > R) { dx = (dx / l) * R; dy = (dy / l) * R }
    touch.x = dx / R; touch.y = -dy / R
    if (knob.current) knob.current.style.transform = `translate(${dx}px,${dy}px)`
  }
  const release = () => { touch.x = 0; touch.y = 0; if (knob.current) knob.current.style.transform = '' }
  return (
    <>
      <div className="lookpad"
        onPointerDown={e => { last.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId) }}
        onPointerMove={e => {
          if (!last.current) return
          live.yaw -= (e.clientX - last.current.x) * 0.006
          live.pitch = Math.max(-0.6, Math.min(1.1, live.pitch + (e.clientY - last.current.y) * 0.006))
          last.current = { x: e.clientX, y: e.clientY }
        }}
        onPointerUp={() => { last.current = null }} onPointerCancel={() => { last.current = null }} />
      <div className="joy" onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); stick(e) }}
        onPointerMove={e => e.buttons && stick(e)} onPointerUp={release} onPointerCancel={release}>
        <div className="knob" ref={knob} />
      </div>
      <div className="tbtns">
        <button onPointerDown={() => (touch.jump = true)} onPointerUp={() => (touch.jump = false)} onPointerCancel={() => (touch.jump = false)}>Lompat</button>
        <button ref={run} onClick={() => { touch.run = !touch.run; run.current?.classList.toggle('on', touch.run) }}>Lari</button>
        <button onClick={() => press('KeyE')}>E</button>
        <button onClick={() => press('KeyF')}>Kamera</button>
      </div>
    </>
  )
}
