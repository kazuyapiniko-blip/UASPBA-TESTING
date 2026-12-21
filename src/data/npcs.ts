export interface Npc { name: string; pos: [number, number]; home: [number, number]; color: string; lessonIndex: number }
// pos = tempat di sekolah (08.00-16.00), home = tempat di luar jam sekolah
export const npcs: Npc[] = [
  { name: 'Sakura', pos: [6, -4], home: [14, 5], color: '#f4a6c0', lessonIndex: 0 },
  { name: 'Kenji', pos: [-7, -6], home: [14, -5], color: '#6aa0e0', lessonIndex: 1 },
  { name: 'Guide Tanaka', pos: [4, 9], home: [26, 5], color: '#e0b04a', lessonIndex: 2 },
  { name: 'Yuki', pos: [-5, 8], home: [26, -5], color: '#9bd39b', lessonIndex: 3 },
]
