// Penyimpanan IndexedDB. Ganti implementasi ini dengan API cloud nanti; antarmuka tetap sama.
export interface SaveData { name: string; pos: [number, number, number]; yaw: number; savedAt: number; life?: any; money?: number; lessonsDone?: number[]; quizBest?: number }
const open = () => new Promise<IDBDatabase>((res, rej) => {
  const r = indexedDB.open('jsl3d', 1)
  r.onupgradeneeded = () => r.result.createObjectStore('saves')
  r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error)
})
export async function saveGame(d: SaveData, slot = 'slot1') {
  const db = await open()
  return new Promise<void>((res, rej) => { const t = db.transaction('saves', 'readwrite'); t.objectStore('saves').put(d, slot); t.oncomplete = () => res(); t.onerror = () => rej(t.error) })
}
export async function loadGame(slot = 'slot1') {
  const db = await open()
  return new Promise<SaveData | undefined>((res, rej) => { const q = db.transaction('saves').objectStore('saves').get(slot); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error) })
}
