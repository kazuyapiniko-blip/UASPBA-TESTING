import { useEffect, useState } from 'react'
import { life, live, npcLive } from '../systems/store'
import { items } from '../data/items'
import { clubs } from '../data/clubs'
import { buildings } from '../data/world'
import { walls } from '../data/school'
import { areas, areaOf, level } from '../systems/clubs'

const useTick = () => { const [, s] = useState(0); useEffect(() => { const t = setInterval(() => s(x => x + 1), 200); return () => clearInterval(t) }, []) }
export const Box = ({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) => (
  <div className="quiz"><div className="quizbox"><h3>{title}</h3>{children}<button onClick={onClose}>Tutup</button></div></div>
)

export function Inventory({ onClose }: { onClose: () => void }) {
  useTick()
  const owned = Object.entries(life.items).filter(([, n]) => n > 0)
  const use = (id: string) => {
    const it = items[id]; life.items[id]--
    life.hunger = Math.min(100, life.hunger + it.hunger); life.energy = Math.min(100, life.energy + it.energy)
  }
  return (
    <Box title={`Inventaris · ¥${life.money}`} onClose={onClose}>
      <div>Lapar: {Math.round(life.hunger)}/100 · Energi: {Math.round(life.energy)}/100</div>
      {owned.length === 0 && <p>Kosong. Beli makanan di toko oranye dekat gedung toko.</p>}
      {owned.map(([id, n]) => <button key={id} onClick={() => use(id)}>Pakai {items[id].name} (×{n})</button>)}
    </Box>
  )
}

export function Shop({ onClose }: { onClose: () => void }) {
  useTick()
  const buy = (id: string) => { if (life.money >= items[id].price) { life.money -= items[id].price; life.items[id] = (life.items[id] ?? 0) + 1; life.daily.bought++ } }
  return (
    <Box title={`Toko · ¥${life.money}`} onClose={onClose}>
      {Object.entries(items).map(([id, it]) => (
        <button key={id} disabled={life.money < it.price} onClick={() => buy(id)}>{it.name} ¥{it.price} (lapar +{it.hunger}, energi +{it.energy})</button>
      ))}
    </Box>
  )
}

export function MapPanel({ onClose }: { onClose: () => void }) {
  useTick()
  const inside = live.pos[0] > 150
  return (
    <Box title={inside ? 'Peta sekolah' : 'Peta'} onClose={onClose}>
      <svg viewBox={inside ? '178 -12 44 18' : '-45 -45 90 90'} width="100%" style={{ maxWidth: 360, background: '#7cb26b', borderRadius: 8 }}>
        {[...buildings, ...walls].map((b, i) => <rect key={i} x={b.p[0] - b.s[0] / 2} y={b.p[1] - b.s[2] / 2} width={b.s[0]} height={b.s[2]} fill={b.c} />)}
        {!inside && areas.map(a => <circle key={a.name} cx={a.p[0]} cy={a.p[1]} r={3} fill={a.c} />)}
        {Object.values(npcLive).map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r={1} fill="#2b3a67" />)}
        <circle cx={live.pos[0]} cy={live.pos[2]} r={1.6} fill="#d62839" />
      </svg>
      <small>Merah: kamu · Biru: NPC · Atas: utara (sekolah di atas)</small>
    </Box>
  )
}

export function Clubs({ onClose }: { onClose: () => void }) {
  useTick()
  const toggle = (id: string) => {
    if (life.clubs.includes(id)) life.clubs = life.clubs.filter(c => c !== id)
    else if (life.clubs.length < 3) life.clubs = [...life.clubs, id]
  }
  return (
    <Box title={`Klub (${life.clubs.length}/3 diikuti)`} onClose={onClose}>
      <div className="scroll">
        {clubs.map(c => (
          <div key={c.id} className="clubrow">
            <span><b>{c.jp}</b> {c.name}<br /><small>Ketua {c.leader} · {c.day} · {areaOf(c.id).name} · Level {level(c.id)}</small></span>
            <button disabled={!life.clubs.includes(c.id) && life.clubs.length >= 3} onClick={() => toggle(c.id)}>{life.clubs.includes(c.id) ? 'Keluar' : 'Ikut'}</button>
          </div>
        ))}
      </div>
    </Box>
  )
}
