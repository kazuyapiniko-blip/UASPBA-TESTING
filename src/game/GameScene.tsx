import { Canvas } from '@react-three/fiber'
import { useEffect } from 'react'
import World from './World'
import Player from './Player'
import { live, keys, npcLive } from '../systems/store'
import { npcs, Npc } from '../data/npcs'
import { spots, SpotId } from '../data/school'

type Props = { onTalk: (n: Npc) => void; onSpot: (id: SpotId) => void; onNear: (label: string | null) => void }
export default function GameScene({ onTalk, onSpot, onNear }: Props) {
  useEffect(() => {
    const nearNpc = () => npcs.find(n => { const c = npcLive[n.name]; return c && Math.hypot(c[0] - live.pos[0], c[1] - live.pos[2]) < 2.5 })
    const nearSpot = () => spots.find(s => Math.hypot(s.p[0] - live.pos[0], s.p[1] - live.pos[2]) < s.r)
    const down = (e: KeyboardEvent) => {
      keys[e.code] = true
      if (e.code === 'KeyF') live.firstPerson = !live.firstPerson
      if (e.code === 'KeyE') { const n = nearNpc(); if (n) onTalk(n); else { const s = nearSpot(); if (s) onSpot(s.id) } }
    }
    const up = (e: KeyboardEvent) => { keys[e.code] = false }
    const move = (e: MouseEvent) => {
      if (!live.locked) return
      live.yaw -= e.movementX * 0.003
      live.pitch = Math.max(-0.6, Math.min(1.1, live.pitch + e.movementY * 0.003))
    }
    const lock = () => { live.locked = !!document.pointerLockElement }
    const tick = setInterval(() => { const n = nearNpc(); onNear(n ? `bicara dengan ${n.name}` : nearSpot()?.label ?? null) }, 200)
    addEventListener('keydown', down); addEventListener('keyup', up)
    addEventListener('mousemove', move); document.addEventListener('pointerlockchange', lock)
    return () => {
      clearInterval(tick)
      removeEventListener('keydown', down); removeEventListener('keyup', up)
      removeEventListener('mousemove', move); document.removeEventListener('pointerlockchange', lock)
    }
  }, [onTalk, onSpot, onNear])
  return (
    <Canvas shadows camera={{ fov: 60, near: 0.1, far: 300 }} onClick={e => (e.target as HTMLElement).requestPointerLock?.()}>
      <World /><Player />
    </Canvas>
  )
}
