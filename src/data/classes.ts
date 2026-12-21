// Jadwal dan materi Bab 37. Jawaban benar selalu opsi pertama (diacak saat tampil).
export interface Period { id: string; start: number; end: number; title: string; lines: [string, string, string][]; quiz: [string, string, string, string][] }
export const periods: Period[] = [
  { id: 'goi', start: 8, end: 10, title: '語彙 Kosakata',
    lines: [
      ['褒めます', 'homemasu', 'memuji'], ['叱ります', 'shikarimasu', 'memarahi'], ['誘います', 'sasoimasu', 'mengajak'],
      ['頼みます', 'tanomimasu', 'meminta tolong'], ['踏みます', 'fumimasu', 'menginjak'], ['壊します', 'kowashimasu', 'merusak'],
      ['発明します', 'hatsumei shimasu', 'menemukan (ciptaan baru)'], ['発見します', 'hakken shimasu', 'menemukan (hal yang sudah ada)']],
    quiz: [['褒めます', 'memuji', 'memarahi', 'mengajak'], ['踏みます', 'menginjak', 'merusak', 'meminta tolong'], ['誘います', 'mengajak', 'memuji', 'menginjak']] },
  { id: 'bunpou', start: 10, end: 12, title: '文法 受身形',
    lines: [
      ['書きます → 書かれます', 'kakimasu → kakaremasu', 'Kelompok I: bunyi い menjadi あ, tambah れます'],
      ['褒めます → 褒められます', 'homemasu → homeraremasu', 'Kelompok II: tambah られます'],
      ['来ます → 来られます・します → されます', 'koraremasu・saremasu', 'Kelompok III'],
      ['私は先生に褒められました。', 'Watashi wa sensei ni homeraremashita.', 'Saya dipuji guru. (N1 は N2 に V受身)'],
      ['私は弟にパソコンを壊されました。', 'Watashi wa otōto ni pasokon o kowasaremashita.', 'Komputer saya dirusak adik. (N1 は N2 に N3 を V受身)'],
      ['この寺は500年前に建てられました。', 'Kono tera wa gohyaku-nen mae ni tateraremashita.', 'Kuil ini dibangun 500 tahun lalu. (subjek benda)'],
      ['電話はベルによって発明されました。', 'Denwa wa Beru ni yotte hatsumei saremashita.', 'Telepon ditemukan oleh Bell. (によって untuk pencipta/penemu)']],
    quiz: [['私は母___叱られました。', 'に', 'を', 'で'], ['読みます → bentuk pasif', '読まれます', '読められます', '読みられます'], ['電話はベル___発明されました。', 'によって', 'を', 'まで']] },
  { id: 'kaiwa', start: 13, end: 15, title: '会話・読解',
    lines: [
      ['どうしたんですか。', 'Dō shitan desu ka.', 'Ada apa?'],
      ['弟にパソコンを壊されたんです。', 'Otōto ni pasokon o kowasaretan desu.', 'Komputer saya dirusak adik.'],
      ['金閣寺は14世紀に建てられました。', 'Kinkakuji wa 14-seiki ni tateraremashita.', 'Kinkakuji dibangun pada abad ke-14.'],
      ['今も世界中の人に知られています。', 'Ima mo sekaijū no hito ni shirarete imasu.', 'Sampai sekarang dikenal orang di seluruh dunia.']],
    quiz: [['パソコンを壊したのはだれですか。', '弟', '私', '母'], ['金閣寺はいつ建てられましたか。', '14世紀', '17世紀', '今年'], ['「どうしたんですか」の意味は?', 'Ada apa?', 'Di mana?', 'Berapa harganya?']] },
]
export const current = (hour: number) => periods.find(p => hour >= p.start && hour < p.end)
