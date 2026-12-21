import { useState } from 'react'
import { Look } from '../systems/store'
export default function MainMenu({ hasSave, onNew, onContinue }: { hasSave: boolean; onNew: (name: string, look: Look) => void; onContinue: () => void }) {
  const [name, setName] = useState('')
  const [look, setLook] = useState<Look>({ gender: 'f', skin: '#f5d5b8', hair: '#3b2a20', outfit: '#2b3a67' })
  const set = (k: keyof Look, v: string) => setLook({ ...look, [k]: v } as Look)
  return (
    <div className="menu">
      <h1>日本語<br />スクールライフ</h1>
      <p className="sub">Japanese School Life 3D</p>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Nama karakter" maxLength={16} />
      <div className="row">
        <button className={look.gender === 'f' ? '' : 'off'} onClick={() => set('gender', 'f')}>Perempuan</button>
        <button className={look.gender === 'm' ? '' : 'off'} onClick={() => set('gender', 'm')}>Laki-laki</button>
      </div>
      <div className="row">
        <label>Kulit <input type="color" value={look.skin} onChange={e => set('skin', e.target.value)} /></label>
        <label>Rambut <input type="color" value={look.hair} onChange={e => set('hair', e.target.value)} /></label>
        <label>Seragam <input type="color" value={look.outfit} onChange={e => set('outfit', e.target.value)} /></label>
      </div>
      <button disabled={!name.trim()} onClick={() => onNew(name.trim(), look)}>Mulai game baru</button>
      <button disabled={!hasSave} onClick={onContinue}>Lanjutkan</button>
      <p className="help">WASD gerak · Shift lari · Space lompat · E bicara/belanja · F kamera · Tab inventaris · M peta</p>
    </div>
  )
}
