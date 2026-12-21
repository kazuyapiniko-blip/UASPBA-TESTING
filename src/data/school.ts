import type { Building } from './world'
import { areas } from '../systems/clubs'
// Interior berada jauh dari kota (x 180-220). Masuk lewat pintu gedung sekolah.
const W = '#efe6d2'
const wall = (x: number, z: number, wx: number, dz: number, h = 2.2, c = W): Building => ({ p: [x, z], s: [wx, h, dz], c })
export const rooms = [
  { x: 185, name: '教室 Kelas' }, { x: 195, name: '図書室 Perpustakaan' },
  { x: 205, name: '職員室 Ruang guru' }, { x: 215, name: '食堂 Kantin' },
]
export const walls: Building[] = [
  wall(200, -10, 40, 0.3), wall(200, 4, 40, 0.3, 1.2), wall(180, -3, 0.3, 14), wall(220, -3, 0.3, 14),
  ...[190, 200, 210].map(x => wall(x, -5, 0.3, 10)),
  ...rooms.flatMap(r => [wall(r.x - 3, 0, 4, 0.3), wall(r.x + 3, 0, 4, 0.3)]),
  ...[182.5, 187.5].flatMap(x => [-5.5, -3].map(z => wall(x, z, 1.4, 0.8, 0.8, '#b98a58'))),
  ...rooms.map(r => wall(r.x, -8.8, 3, 0.8, 1, '#8a6240')),
]
export type SpotId = 'enter' | 'exit' | 'class' | 'library' | 'teacher' | 'shop' | `club${number}`
export const spots: { id: SpotId; p: [number, number]; r: number; label: string }[] = [
  { id: 'enter', p: [0, -11.4], r: 2, label: 'masuk sekolah' },
  { id: 'exit', p: [200, 3.2], r: 1.8, label: 'keluar sekolah' },
  { id: 'class', p: [185, -7.6], r: 2.2, label: 'ikut pelajaran' },
  { id: 'library', p: [195, -7.6], r: 2.2, label: 'membaca materi' },
  { id: 'teacher', p: [205, -7.6], r: 2.2, label: 'melihat rapor' },
  { id: 'shop', p: [215, -7.6], r: 2.2, label: 'membeli makanan' },
  { id: 'shop', p: [-14, 0], r: 3, label: 'belanja di toko' },
  ...areas.map((a, i) => ({ id: `club${i}` as const, p: a.p, r: 3.5, label: `latihan di ${a.name}` })),
]
