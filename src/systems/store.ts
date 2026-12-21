// State mutable bersama untuk loop game (tanpa re-render React tiap frame)
export const live = { pos: [0, 0, 0] as [number, number, number], yaw: 0, pitch: 0.25, firstPerson: false, locked: false }
export const keys: Record<string, boolean> = {}
export const touch = { x: 0, y: 0, jump: false, run: false }
export interface Look { gender: 'f' | 'm'; skin: string; hair: string; outfit: string }
// Status kehidupan pemain (disimpan ke save game)
export const freshLife = () => ({
  day: 1, grades: {} as Record<string, number>,
  skill: {} as Record<string, { xp: number; n: number; last: number; paid: number }>,
  daily: { classes: [] as string[], talked: [] as string[], bought: 0, paid: [] as string[] },
  hour: 8, hunger: 100, energy: 100, money: 1000,
  items: {} as Record<string, number>, clubs: [] as string[], lessonsDone: [] as number[], quizBest: 0,
  look: { gender: 'f', skin: '#f5d5b8', hair: '#3b2a20', outfit: '#2b3a67' } as Look,
})
export const life = freshLife()
export const npcLive: Record<string, [number, number]> = {}
