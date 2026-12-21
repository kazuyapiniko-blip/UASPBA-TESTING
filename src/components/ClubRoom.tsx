import { useEffect, useRef, useState } from 'react'
import { clubs, Club } from '../data/clubs'
import { life } from '../systems/store'
import { areas, clubMissions, finishPractice, level, progress, today } from '../systems/clubs'
import { Box } from './Panels'

const names = ['Aoi', 'Ren', 'Hina', 'Sota', 'Mei', 'Riku', 'Nana', 'Daiki', 'Emi', 'Haru', 'Mio']
const members = (i: number) => [0, 1, 2].map(k => names[(i * 3 + k) % names.length]).join(', ')

function Practice({ club, onDone }: { club: Club; onDone: (msg: string) => void }) {
  const dot = useRef<HTMLDivElement>(null), pos = useRef(0)
  const [tries, setTries] = useState<boolean[]>([])
  useEffect(() => {
    let id = 0; const speed = 2.2 + level(club.id) * 0.4
    const loop = (t: number) => {
      pos.current = 50 + 50 * Math.sin((t / 1000) * speed)
      if (dot.current) dot.current.style.left = `${pos.current}%`
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(id)
  }, [club.id])
  const hit = () => {
    if (tries.length >= 5) return
    const next = [...tries, Math.abs(pos.current - 50) <= 12]; setTries(next)
    if (next.length < 5) return
    const n = next.filter(Boolean).length
    const r = finishPractice(club.id, n, club.day === today())
    onDone(`${n}/5 tepat, +${r.xp} XP${r.money ? `, hadiah misi ¥${r.money}` : ''}`)
  }
  return (
    <>
      <p>Tekan saat penanda berada di zona hijau.</p>
      <div className="meter"><div className="zone" /><div className="dot" ref={dot} /></div>
      <div>{tries.map(t => (t ? '○' : '×')).join(' ')}</div>
      <button autoFocus onPointerDown={hit} onKeyDown={e => { if ((e.code === 'Space' || e.code === 'Enter') && !e.repeat) { e.preventDefault(); hit() } }}>Tekan ({tries.length}/5)</button>
    </>
  )
}

export default function ClubRoom({ area, onClose }: { area: number; onClose: () => void }) {
  const a = areas[area]
  const [active, setActive] = useState<Club | null>(null)
  const [result, setResult] = useState('')
  const mine = clubs.filter(c => life.clubs.includes(c.id) && a.ids.includes(Number(c.id.slice(1))))
  const start = (c: Club) => { progress(c.id).last = life.day; life.energy -= 15; setResult(''); setActive(c) }
  return (
    <Box title={`${a.name} · ${today()}`} onClose={onClose}>
      {active ? <Practice club={active} onDone={m => { setResult(m); setActive(null) }} /> : (
        <div className="scroll">
          {result && <b>{result}</b>}
          {mine.length === 0 && <p>Kamu belum ikut klub di lokasi ini. Daftar lewat tombol Klub di atas layar.</p>}
          {mine.map(c => {
            const p = progress(c.id), used = p.last === life.day
            return (
              <div key={c.id} className="clubrow"><span>
                <b>{c.jp}</b> {c.name}, level {level(c.id)} ({p.xp % 100}/100 {a.skill})<br />
                <small>Ketua {c.leader}. Anggota: {members(Number(c.id.slice(1)))}. Jadwal {c.day} (XP 2×).</small><br />
                <small>{p.paid < 3 ? `Misi: ${clubMissions[p.paid].text}, ¥${clubMissions[p.paid].reward}` : 'Semua misi selesai'}</small>
              </span>
                <button disabled={used || life.energy < 15} onClick={() => start(c)}>{used ? 'Besok lagi' : life.energy < 15 ? 'Lelah' : 'Latihan'}</button>
              </div>
            )
          })}
        </div>
      )}
    </Box>
  )
}
