export interface Item { name: string; price: number; hunger: number; energy: number }
export const items: Record<string, Item> = {
  onigiri: { name: 'Onigiri', price: 150, hunger: 25, energy: 3 },
  bento: { name: 'Bento', price: 450, hunger: 60, energy: 10 },
  ocha: { name: 'Ocha', price: 120, hunger: 3, energy: 15 },
  juice: { name: 'Jus jeruk', price: 180, hunger: 8, energy: 20 },
}
