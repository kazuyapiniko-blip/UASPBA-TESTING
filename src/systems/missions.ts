import { life } from './store'
export const missions = [
  { id: 'class', text: 'Lulus 1 pelajaran di kelas', goal: 1, have: () => life.daily.classes.length },
  { id: 'talk', text: 'Bicara dengan 2 NPC berbeda', goal: 2, have: () => life.daily.talked.length },
  { id: 'buy', text: 'Beli 1 makanan atau minuman', goal: 1, have: () => life.daily.bought },
]
// Bayar hadiah misi yang baru selesai; kembalikan jumlahnya.
export function claim() {
  let n = 0
  for (const m of missions) if (m.have() >= m.goal && !life.daily.paid.includes(m.id)) { life.daily.paid.push(m.id); life.money += 200; n += 200 }
  return n
}
