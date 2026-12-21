// Bangunan: p = [x, z], s = [lebar, tinggi, dalam]. Dipakai render dan tabrakan.
export interface Building { p: [number, number]; s: [number, number, number]; c: string }
export const buildings: Building[] = [
  { p: [0, -16], s: [22, 7, 8], c: '#e8e4da' },
  { p: [-20, 0], s: [8, 5, 8], c: '#c9a27a' },
  { p: [20, 0], s: [8, 4, 8], c: '#a8c0d8' },
  { p: [0, 22], s: [10, 4, 6], c: '#b0b0b8' },
]
export const shopSpot: [number, number] = [-14, 0] // titik toko, tekan E di sini
