import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { live, keys, touch, life } from '../systems/store'
import { buildings } from '../data/world'
import { walls } from '../data/school'

const colliders = [...buildings, ...walls]

export default function Player() {
  const g = useRef<THREE.Group>(null!)
  const vy = useRef(0)
  useFrame(({ camera }, dt) => {
    dt = Math.min(dt, 0.05)
    const f = (keys['KeyW'] ? 1 : 0) - (keys['KeyS'] ? 1 : 0) + touch.y
    const s = (keys['KeyD'] ? 1 : 0) - (keys['KeyA'] ? 1 : 0) + touch.x
    const speed = (keys['ShiftLeft'] || keys['ShiftRight'] || touch.run ? 8 : 4) * (life.energy < 10 ? 0.5 : 1)
    const p = live.pos
    if (f || s) {
      const len = Math.hypot(f, s)
      p[0] += ((-Math.sin(live.yaw) * f + Math.cos(live.yaw) * s) / Math.max(1, len)) * speed * dt
      p[2] += ((-Math.cos(live.yaw) * f - Math.sin(live.yaw) * s) / Math.max(1, len)) * speed * dt
      g.current.rotation.y = Math.atan2(-Math.sin(live.yaw) * f + Math.cos(live.yaw) * s, -Math.cos(live.yaw) * f - Math.sin(live.yaw) * s)
    }
    for (const b of colliders) {
      const hx = b.s[0] / 2 + 0.4, hz = b.s[2] / 2 + 0.4
      const dx = p[0] - b.p[0], dz = p[2] - b.p[1]
      if (Math.abs(dx) < hx && Math.abs(dz) < hz && p[1] < b.s[1]) {
        if (hx - Math.abs(dx) < hz - Math.abs(dz)) p[0] = b.p[0] + Math.sign(dx || 1) * hx
        else p[2] = b.p[1] + Math.sign(dz || 1) * hz
      }
    }
    if ((keys['Space'] || touch.jump) && p[1] <= 0.001) vy.current = 6
    vy.current -= 18 * dt
    p[1] = Math.max(0, p[1] + vy.current * dt)
    if (p[1] === 0) vy.current = 0
    g.current.position.set(p[0], p[1], p[2])
    g.current.visible = !live.firstPerson
    if (live.firstPerson) {
      camera.position.set(p[0], p[1] + 1.6, p[2])
      camera.rotation.set(-live.pitch + 0.25, live.yaw, 0, 'YXZ')
    } else {
      const d = 6
      camera.position.set(p[0] + Math.sin(live.yaw) * d * Math.cos(live.pitch), p[1] + 1.5 + Math.sin(live.pitch) * d, p[2] + Math.cos(live.yaw) * d * Math.cos(live.pitch))
      camera.lookAt(p[0], p[1] + 1.4, p[2])
    }
  })
  // Placeholder karakter: ganti dengan model GLB di public/models/ (lihat README)
  return (
    <group ref={g}>
      <mesh position={[0, 0.8, 0]} castShadow><capsuleGeometry args={[0.3, 0.9, 4, 12]} /><meshStandardMaterial color={life.look.outfit} /></mesh>
      <mesh position={[0, 1.65, 0]} castShadow><sphereGeometry args={[0.25, 16, 16]} /><meshStandardMaterial color={life.look.skin} /></mesh>
      <mesh position={[0, 1.75, 0]}><sphereGeometry args={[0.27, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={life.look.hair} /></mesh>
      {life.look.gender === 'f' && <mesh position={[0, 1.35, -0.17]}><capsuleGeometry args={[0.18, 0.5, 4, 8]} /><meshStandardMaterial color={life.look.hair} /></mesh>}
    </group>
  )
}
