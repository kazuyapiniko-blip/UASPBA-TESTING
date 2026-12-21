import { useMemo, useState } from 'react'
import { Period, periods } from '../data/classes'
import { life } from '../systems/store'
import { Box } from './Panels'

function Lines({ p }: { p: Period }) {
  return <>{p.lines.map(([jp, ro, id]) => <div key={jp} className="clubrow"><span><b className="jp">{jp}</b><br /><small>{ro}</small><br />{id}</span></div>)}</>
}
export function Library({ onClose }: { onClose: () => void }) {
  const [i, setI] = useState(0)
  return (
    <Box title="Perpustakaan · Bab 37" onClose={onClose}>
      <div className="row">{periods.map((p, n) => <button key={p.id} onClick={() => setI(n)}>{p.title}</button>)}</div>
      <div className="scroll"><Lines p={periods[i]} /></div>
    </Box>
  )
}
export function Lesson({ period, onClose }: { period: Period; onClose: () => void }) {
  const [step, setStep] = useState(-1) // -1 = materi, 0.. = soal
  const [score, setScore] = useState(0)
  const opts = useMemo(() => period.quiz.map(q => q.slice(1).sort(() => Math.random() - 0.5)), [period])
  const q = period.quiz[step]
  const answer = (o: string) => {
    const s = score + (o === q[1] ? 1 : 0); setScore(s); setStep(step + 1)
    if (step + 1 < period.quiz.length) return
    life.grades[period.id] = Math.max(life.grades[period.id] ?? 0, s)
    if (s >= 2 && !life.daily.classes.includes(period.id)) { life.daily.classes.push(period.id); life.energy = Math.max(0, life.energy - 5) }
  }
  return (
    <Box title={period.title} onClose={onClose}>
      {step === -1 ? <><div className="scroll"><Lines p={period} /></div><button onClick={() => setStep(0)}>Mulai latihan</button></>
        : q ? <><p className="jp">{q[0]}</p>{opts[step].map(o => <button key={o} onClick={() => answer(o)}>{o}</button>)}</>
        : <p>Nilai {score}/{period.quiz.length}. {score >= 2 ? 'Lulus, kehadiran dicatat.' : 'Belum lulus. Baca materinya lagi, lalu ulangi.'}</p>}
    </Box>
  )
}
export function Report({ onClose }: { onClose: () => void }) {
  return (
    <Box title="Rapor" onClose={onClose}>
      {periods.map(p => <div key={p.id} className="clubrow"><span>{p.title} ({p.start}.00–{p.end}.00)</span><b>{life.grades[p.id] === undefined ? 'belum ada' : `${life.grades[p.id]}/${p.quiz.length}`}</b></div>)}
    </Box>
  )
}
