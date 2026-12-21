import { useMemo, useState } from 'react'
import { lesson37, ukemi } from '../data/lesson37'

interface Q { q: string; opts: string[]; a: string }
const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5)
const pick = (right: string, pool: string[]) => shuffle([right, ...shuffle(pool.filter(x => x !== right)).slice(0, 3)])

function build(): Q[] {
  const all: Q[] = []
  ukemi.forEach(u => {
    all.push({ q: `Bentuk pasif (受身形) dari ${u.dict}?`, a: u.passive, opts: pick(u.passive, ukemi.map(x => x.passive)) })
    all.push({ q: `${u.dict} termasuk kelompok verba berapa?`, a: u.group, opts: ['I', 'II', 'III'] })
  })
  lesson37.forEach(l => all.push({ q: `Arti kalimat: ${l.jp}`, a: l.id, opts: pick(l.id, lesson37.map(x => x.id)) }))
  return shuffle(all).slice(0, 5)
}

export default function Quiz({ onClose }: { onClose: (score: number) => void }) {
  const qs = useMemo(build, [])
  const [i, setI] = useState(0)
  const [score, setScore] = useState(0)
  const [chosen, setChosen] = useState<string | null>(null)
  const q = qs[i]
  const done = i >= qs.length
  const next = () => { setChosen(null); setI(i + 1) }
  return (
    <div className="quiz">
      <div className="quizbox">
        {done ? (
          <>
            <h2>Skor: {score}/{qs.length}</h2>
            <button onClick={() => onClose(score)}>Selesai</button>
          </>
        ) : (
          <>
            <small>Soal {i + 1} dari {qs.length}</small>
            <p className="jp">{q.q}</p>
            {q.opts.map(o => (
              <button key={o} disabled={chosen !== null}
                className={chosen === null ? '' : o === q.a ? 'ok' : o === chosen ? 'bad' : ''}
                onClick={() => { setChosen(o); if (o === q.a) setScore(s => s + 1) }}>{o}</button>
            ))}
            {chosen !== null && <button className="nextbtn" onClick={next}>{i + 1 === qs.length ? 'Lihat skor' : 'Soal berikutnya'}</button>}
          </>
        )}
      </div>
    </div>
  )
}
