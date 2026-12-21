export interface Club { id: string; jp: string; name: string; leader: string; day: string; room: string }
const raw = `バスケットボール|Bola basket
サッカー|Sepak bola
野球|Bisbol
テニス|Tenis
水泳|Renang
陸上|Atletik
バレーボール|Bola voli
卓球|Tenis meja
バドミントン|Bulu tangkis
剣道|Kendo
柔道|Judo
空手|Karate
弓道|Panahan Jepang
茶道|Upacara minum teh
華道|Ikebana
書道|Kaligrafi
美術|Seni rupa
写真|Fotografi
漫画|Manga
演劇|Drama
軽音楽|Musik ringan
吹奏楽|Orkestra tiup
合唱|Paduan suara
放送|Siaran sekolah
料理|Memasak
科学|Sains
天文|Astronomi
化学|Kimia
生物|Biologi
数学|Matematika
英語|Bahasa Inggris
日本語|Bahasa Jepang
歴史|Sejarah
文芸|Sastra
図書|Perpustakaan
コンピュータ|Komputer
ロボット|Robot
囲碁|Go
将棋|Shogi
チェス|Catur
ダンス|Dansa
チアリーディング|Cheerleading
登山|Mendaki
サイクリング|Bersepeda
園芸|Berkebun
手芸|Kerajinan tangan
新聞|Koran sekolah
ボランティア|Relawan
映画|Film
ゲーム|Game`
const leaders = ['Tanaka', 'Suzuki', 'Sato', 'Watanabe', 'Ito', 'Yamamoto', 'Nakamura', 'Kobayashi', 'Kato', 'Yoshida']
const days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']
export const clubs: Club[] = raw.split('\n').map((l, i) => {
  const [jp, name] = l.split('|')
  return { id: 'c' + i, jp, name, leader: leaders[i % 10] + '-senpai', day: days[i % 5], room: `Ruang klub ${i + 1}` }
})
