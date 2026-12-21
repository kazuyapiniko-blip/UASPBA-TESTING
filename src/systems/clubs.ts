import { life } from './store'
export const weekdays = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu']
export const today = () => weekdays[(life.day - 1) % 7]
const set = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i)
// Empat lokasi latihan; nomor = urutan klub di data/clubs.ts
export const areas: { name: string; skill: string; p: [number, number]; c: string; ids: number[] }[] = [
  { name: 'Lapangan olahraga', skill: 'Stamina', p: [-30, -28], c: '#d9825b', ids: [...set(0, 12), ...set(40, 43)] },
  { name: 'Paviliun budaya', skill: 'Kreativitas', p: [30, -28], c: '#b06fb5', ids: [...set(13, 24), 45, 48] },
  { name: 'Sudut studi', skill: 'Pengetahuan', p: [-30, 28], c: '#4a86c5', ids: [...set(25, 39), 46, 49] },
  { name: 'Taman komunitas', skill: 'Kepedulian', p: [30, 28], c: '#4f9d69', ids: [44, 47] },
]
export const areaOf = (id: string) => areas.find(a => a.ids.includes(Number(id.slice(1))))!
export const progress = (id: string) => (life.skill[id] ??= { xp: 0, n: 0, last: 0, paid: 0 })
export const level = (id: string) => 1 + Math.floor((life.skill[id]?.xp ?? 0) / 100)
export const clubMissions = [
  { text: 'Latihan pertama', reward: 100, done: (id: string) => progress(id).n >= 1 },
  { text: 'Latihan 3 kali', reward: 300, done: (id: string) => progress(id).n >= 3 },
  { text: 'Capai level 3', reward: 500, done: (id: string) => level(id) >= 3 },
]
export function finishPractice(id: string, hits: number, onSchedule: boolean) {
  const p = progress(id); const xp = hits * 10 * (onSchedule ? 2 : 1)
  p.xp += xp; p.n++
  let money = 0
  while (p.paid < clubMissions.length && clubMissions[p.paid].done(id)) money += clubMissions[p.paid++].reward
  life.money += money
  return { xp, money }
}
