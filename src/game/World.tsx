import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { buildings, shopSpot } from '../data/world'
import { walls, rooms } from '../data/school'
import { areas } from '../systems/clubs'
import { npcs, Npc } from '../data/npcs'
import { life, npcLive, freshLife } from '../systems/store'

const DAY = new THREE.Color('#bfe3f5'), NIGHT = new THREE.Color('#0b1030')

// Jam permainan (1 jam = 30 detik), siang-malam, lapar dan energi
function Sky() {
  const { scene } = useThree()
  const sun = useRef<THREE.DirectionalLight>(null!), hemi = useRef<THREE.HemisphereLight>(null!)
  useEffect(() => { scene.background = new THREE.Color(); scene.fog = new THREE.Fog('#bfe3f5', 40, 120) }, [scene])
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.1)
    life.hour += dt / 30
    if (life.hour >= 24) { life.hour -= 24; life.day++; life.daily = freshLife().daily }
    life.hunger = Math.max(0, life.hunger - dt * 0.15)
    life.energy = Math.max(0, life.energy - dt * (life.hunger <= 0 ? 0.15 : 0.03))
    const k = Math.max(0, Math.sin(((life.hour - 6) / 12) * Math.PI))
    sun.current.intensity = 0.1 + 1.3 * k; hemi.current.intensity = 0.2 + 0.6 * k
    const c = (scene.background as THREE.Color).copy(NIGHT).lerp(DAY, k)
    ;(scene.fog as THREE.Fog).color.copy(c)
  })
  return (
    <>
      <hemisphereLight ref={hemi} args={['#ffffff', '#6a8a5a', 0.8]} />
      <directionalLight ref={sun} position={[20, 30, 10]} castShadow shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={40} shadow-camera-bottom={-40} />
    </>
  )
}

// NPC berjalan ke sekolah pukul 08-16, pulang di luar jam itu
function NpcActor({ n }: { n: Npc }) {
  const g = useRef<THREE.Group>(null!)
  useFrame((_, dt) => {
    const t = life.hour >= 8 && life.hour < 16 ? n.pos : n.home
    const c = (npcLive[n.name] ??= [t[0], t[1]])
    const dx = t[0] - c[0], dz = t[1] - c[1], d = Math.hypot(dx, dz)
    if (d > 0.1) {
      const s = Math.min(d, 1.6 * Math.min(dt, 0.1))
      c[0] += (dx / d) * s; c[1] += (dz / d) * s
      g.current.rotation.y = Math.atan2(dx, dz)
      g.current.position.y = Math.abs(Math.sin(performance.now() / 150)) * 0.08
    } else g.current.position.y = 0
    g.current.position.x = c[0]; g.current.position.z = c[1]
  })
  return (
    <group ref={g}>
      <mesh position={[0, 0.8, 0]} castShadow><capsuleGeometry args={[0.3, 0.9, 4, 12]} /><meshStandardMaterial color={n.color} /></mesh>
      <mesh position={[0, 1.65, 0]} castShadow><sphereGeometry args={[0.25, 16, 16]} /><meshStandardMaterial color="#f5d5b8" /></mesh>
    </group>
  )
}

function Sign({ text, x }: { text: string; x: number }) {
  const map = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 96
    const g = c.getContext('2d')!; g.fillStyle = '#2b3a67'; g.fillRect(0, 0, 512, 96)
    g.fillStyle = '#fff'; g.font = '40px sans-serif'; g.textAlign = 'center'; g.fillText(text, 256, 62)
    return new THREE.CanvasTexture(c)
  }, [text])
  return <sprite position={[x, 2.9, -9.5]} scale={[4.8, 0.9, 1]}><spriteMaterial map={map} /></sprite>
}
function ClubArea({ p, c }: { p: [number, number]; c: string }) {
  const g = useRef<THREE.Group>(null!)
  useFrame(({ clock }) => g.current.children.forEach((m, i) => { m.position.y = 0.8 + Math.abs(Math.sin(clock.elapsedTime * 4 + i * 2)) * 0.25 }))
  return (
    <group position={[p[0], 0, p[1]]}>
      <mesh position={[0, 0.02, 0]} rotation-x={-Math.PI / 2}><circleGeometry args={[4, 32]} /><meshStandardMaterial color={c} /></mesh>
      <group ref={g}>
        {[-2, 0, 2].map(x => <mesh key={x} position={[x, 0.8, -2]} castShadow><capsuleGeometry args={[0.3, 0.9, 4, 12]} /><meshStandardMaterial color={c} /></mesh>)}
      </group>
    </group>
  )
}
function School() {
  return (
    <>
      <mesh position={[200, 0.01, -3]} rotation-x={-Math.PI / 2}><planeGeometry args={[40, 14]} /><meshStandardMaterial color="#c9a474" /></mesh>
      {walls.map((b, i) => <mesh key={i} position={[b.p[0], b.s[1] / 2, b.p[1]]}><boxGeometry args={b.s} /><meshStandardMaterial color={b.c} /></mesh>)}
      {rooms.map(r => <Sign key={r.x} text={r.name} x={r.x} />)}
      <pointLight position={[200, 8, -2]} intensity={120} distance={40} />
      <mesh position={[0, 1.2, -11.95]}><boxGeometry args={[2.4, 2.4, 0.1]} /><meshStandardMaterial color="#5a3b28" /></mesh>
    </>
  )
}

export default function World() {
  return (
    <>
      <Sky />
      <School />
      {areas.map(a => <ClubArea key={a.name} p={a.p} c={a.c} />)}
      <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[200, 200]} /><meshStandardMaterial color="#7cb26b" /></mesh>
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.p[0], b.s[1] / 2, b.p[1]]} castShadow receiveShadow><boxGeometry args={b.s} /><meshStandardMaterial color={b.c} /></mesh>
      ))}
      <mesh position={[shopSpot[0], 0.6, shopSpot[1]]} castShadow><boxGeometry args={[1.6, 1.2, 0.8]} /><meshStandardMaterial color="#e07a3a" /></mesh>
      {Array.from({ length: 24 }, (_, i) => {
        const a = i * 2.4, r = 14 + (i % 5) * 5
        return (
          <group key={i} position={[Math.cos(a) * r, 0, Math.sin(a) * r]}>
            <mesh position={[0, 0.8, 0]} castShadow><cylinderGeometry args={[0.15, 0.2, 1.6]} /><meshStandardMaterial color="#6b4a2f" /></mesh>
            <mesh position={[0, 2.4, 0]} castShadow><coneGeometry args={[1.1, 2.4, 8]} /><meshStandardMaterial color="#e9a0b8" /></mesh>
          </group>
        )
      })}
      {npcs.map(n => <NpcActor key={n.name} n={n} />)}
    </>
  )
}
