import { useCallback, useEffect, useState } from 'react'
import MainMenu from './components/MainMenu'
import TouchControls from './components/TouchControls'
import Quiz from './components/Quiz'
import { Inventory, Shop, MapPanel, Clubs, Box } from './components/Panels'
import GameScene from './game/GameScene'
import { Lesson, Library, Report } from './components/Lesson'
import ClubRoom from './components/ClubRoom'
import { today } from './systems/clubs'
import { missions, claim } from './systems/missions'
import { current, Period } from './data/classes'
import { SpotId } from './data/school'
import { live, life, freshLife, Look } from './systems/store'
import { loadGame, saveGame, SaveData } from './systems/save'
import { lesson37 } from './data/lesson37'
import { Npc } from './data/npcs'

type Panel = null | 'inv' | 'map' | 'shop' | 'clubs' | 'quiz' | 'lesson' | 'library' | 'report' | 'missions' | 'club'
const pad = (n: number) => String(Math.floor(n)).padStart(2, '0')

export default function App() {
  const [screen, setScreen] = useState<'menu' | 'game'>('menu')
  const [hasSave, setHasSave] = useState(false)
  const [name, setName] = useState('')
  const [panel, setPanel] = useState<Panel>(null)
  const [dialog, setDialog] = useState<Npc | null>(null)
  const [near, setNear] = useState<string | null>(null)
  const [period, setPeriod] = useState<Period | null>(null)
  const [area, setArea] = useState(0)
  const [msg, setMsg] = useState('')
  const [, setT] = useState(0)
  const open = (p: Panel) => { document.exitPointerLock?.(); setPanel(p) }

  useEffect(() => { loadGame().then(s => setHasSave(!!s)).catch(() => {}) }, [])
  const save = useCallback(async (auto = false) => {
    const d: SaveData = { name, pos: [...live.pos], yaw: live.yaw, savedAt: Date.now(), life: { ...life } }
    try { await saveGame(d); setMsg(auto ? 'Auto save' : 'Game tersimpan'); setHasSave(true) } catch { setMsg('Gagal menyimpan') }
    setTimeout(() => setMsg(''), 1500)
  }, [name])
  useEffect(() => {
    if (screen !== 'game') return
    const a = setInterval(() => save(true), 30000), t = setInterval(() => { const n = claim(); if (n) { setMsg(`Misi selesai, +¥${n}`); setTimeout(() => setMsg(''), 2500) } setT(x => x + 1) }, 500)
    const k = (e: KeyboardEvent) => {
      if (e.code === 'Tab') { e.preventDefault(); document.exitPointerLock?.(); setPanel(p => (p === 'inv' ? null : 'inv')) }
      if (e.code === 'KeyM') { document.exitPointerLock?.(); setPanel(p => (p === 'map' ? null : 'map')) }
    }
    addEventListener('keydown', k)
    return () => { clearInterval(a); clearInterval(t); removeEventListener('keydown', k) }
  }, [screen, save])

  const newGame = (n: string, look: Look) => {
    setName(n); live.pos = [0, 0, 6]; live.yaw = 0
    Object.assign(life, freshLife(), { items: { onigiri: 2 }, look })
    setScreen('game')
  }
  const cont = async () => {
    const s = await loadGame(); if (!s) return
    setName(s.name); live.pos = s.pos; live.yaw = s.yaw
    Object.assign(life, freshLife())
    if (s.life) Object.assign(life, s.life)
    else Object.assign(life, { money: s.money ?? 1000, lessonsDone: s.lessonsDone ?? [], quizBest: s.quizBest ?? 0 })
    setScreen('game')
  }
  const onTalk = useCallback((npc: Npc) => {
    document.exitPointerLock?.()
    if (!life.lessonsDone.includes(npc.lessonIndex)) life.lessonsDone.push(npc.lessonIndex)
    if (!life.daily.talked.includes(npc.name)) life.daily.talked.push(npc.name)
    setDialog(npc)
  }, [])
  const onSpot = useCallback((id: SpotId) => {
    if (id === 'enter') { live.pos = [200, 0, 1.8]; live.yaw = 0 }
    else if (id === 'exit') { live.pos = [0, 0, -9.5]; live.yaw = Math.PI }
    else if (id === 'class') {
      const p = current(life.hour)
      if (p) { setPeriod(p); open('lesson') }
      else { setMsg('Tidak ada kelas. Jadwal: 08-10, 10-12, 13-15'); setTimeout(() => setMsg(''), 3000) }
    } else if (id === 'teacher') open('report')
    else if (id === 'library' || id === 'shop') open(id)
    else { setArea(Number(id.slice(4))); open('club') }
  }, [])

  if (screen === 'menu') return <MainMenu hasSave={hasSave} onNew={newGame} onContinue={cont} />
  const line = dialog ? lesson37[dialog.lessonIndex] : null
  return (
    <>
      <GameScene onTalk={onTalk} onSpot={onSpot} onNear={setNear} />
      <div className="hud">
        <span>{name} · {today()}, hari {life.day} · ¥{life.money} · {pad(life.hour)}:{pad((life.hour % 1) * 60)} · Lapar {Math.round(life.hunger)} · Energi {Math.round(life.energy)} · Bab 37: {life.lessonsDone.length}/{lesson37.length} · Kuis {life.quizBest}/5</span>
        <span className="hudbtns">
          <button onClick={() => open('inv')}>Inventaris</button> <button onClick={() => open('map')}>Peta</button>
          <button onClick={() => open('clubs')}>Klub</button> <button onClick={() => open('missions')}>Misi {life.daily.paid.length}/{missions.length}</button> <button onClick={() => open('quiz')}>Kuis</button>
          <button onClick={() => save()}>Simpan</button> <button onClick={() => setScreen('menu')}>Menu</button>
        </span>
      </div>
      {near && !dialog && !panel && <div className="prompt">Tekan E untuk {near}</div>}
      {msg && <div className="toast">{msg}</div>}
      <TouchControls />
      {panel === 'inv' && <Inventory onClose={() => setPanel(null)} />}
      {panel === 'map' && <MapPanel onClose={() => setPanel(null)} />}
      {panel === 'shop' && <Shop onClose={() => setPanel(null)} />}
      {panel === 'clubs' && <Clubs onClose={() => setPanel(null)} />}
      {panel === 'quiz' && <Quiz onClose={sc => { life.quizBest = Math.max(life.quizBest, sc); setPanel(null); save(true) }} />}
      {panel === 'lesson' && period && <Lesson period={period} onClose={() => { setPanel(null); save(true) }} />}
      {panel === 'library' && <Library onClose={() => setPanel(null)} />}
      {panel === 'report' && <Report onClose={() => setPanel(null)} />}
      {panel === 'missions' && <Box title={`Misi hari ${life.day}`} onClose={() => setPanel(null)}>
        {missions.map(m => <div key={m.id} className="clubrow"><span>{m.text}</span><b>{Math.min(m.have(), m.goal)}/{m.goal}</b></div>)}
        <small>Hadiah ¥200 per misi.</small></Box>}
      {panel === 'club' && <ClubRoom area={area} onClose={() => { setPanel(null); save(true) }} />}
      {dialog && line && (
        <div className="dialog">
          <b>{dialog.name}</b><div className="jp">{line.jp}</div><div>{line.romaji}</div><div>{line.id}</div>
          {line.note && <small>{line.note}</small>}
          <button onClick={() => setDialog(null)}>Tutup</button>
        </div>
      )}
    </>
  )
}
