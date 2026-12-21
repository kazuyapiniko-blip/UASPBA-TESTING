// Minna no Nihongo II, Bab 37 (受身形). Tambah materi baru di sini.
export interface Line { jp: string; romaji: string; id: string; note?: string }
export const lesson37: Line[] = [
  { jp: '子どものとき、よく母にしかられました。', romaji: 'Kodomo no toki, yoku haha ni shikararemashita.', id: 'Waktu kecil, saya sering dimarahi ibu.', note: 'Pola 1: N1 は N2 に V受身' },
  { jp: 'ラッシュの電車で足を踏まれました。', romaji: 'Rasshu no densha de ashi o fumaremashita.', id: 'Di kereta jam sibuk, kaki saya terinjak.', note: 'Pola 2: kaki diinjak (pasif penderita)' },
  { jp: '法隆寺は607年に建てられました。', romaji: 'Hōryūji wa 607-nen ni tateraremashita.', id: 'Kuil Horyuji dibangun pada tahun 607.', note: 'Pola 3: subjek benda' },
  { jp: '金閣寺は14世紀に建てられました。', romaji: 'Kinkakuji wa 14-seiki ni tateraremashita.', id: 'Kinkakuji dibangun pada abad ke-14.' },
  { jp: '今年の世界子ども会議はどこで開かれますか。', romaji: 'Kotoshi no Sekai Kodomo Kaigi wa doko de hirakaremasu ka.', id: 'Konferensi Anak Dunia tahun ini diadakan di mana?' },
]
// Latihan A: bentuk pasif (受身形)
export const ukemi = [
  { dict: '言います', passive: '言われます', group: 'I' },
  { dict: '書きます', passive: '書かれます', group: 'I' },
  { dict: '褒めます', passive: '褒められます', group: 'II' },
  { dict: '来ます', passive: '来られます', group: 'III' },
  { dict: 'します', passive: 'されます', group: 'III' },
]
