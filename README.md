# Japanese School Life 3D (Tahap 1)

## Tahap 4
Interior sekolah (kelas, perpustakaan, ruang guru, kantin) lewat pintu gedung utara, tekan E. Jadwal Bab 37 ada di `src/data/classes.ts`, tata ruang di `src/data/school.ts`, misi harian di `src/systems/missions.ts`.

Jalankan: `npm install && npm run dev`. Build: `npm run build`. Deploy: push ke `main`, aktifkan Pages (Source: GitHub Actions).

## Sudah berfungsi
Menu utama, dunia 3D, karakter (WASD, Shift, Space), kamera third/first person (F), interaksi E dengan 4 NPC (kalimat Bab 37 + romaji + terjemahan), Save/Load/Auto save (IndexedDB, `src/systems/save.ts`).

## Belum (tahap berikut)
Rapier physics, joystick Android, editor karakter, jadwal NPC, klub, kuis, inventaris, LOD/streaming.

## Mengganti placeholder
Letakkan model `.glb` di `public/models/`, lalu ganti mesh kapsul di `src/game/Player.tsx` dan `World.tsx` dengan komponen pemuat model GLB.

## Tahap 2
Kontrol sentuh Android (joystick, lompat, lari, E, kamera, geser layar kanan untuk melihat; muncul otomatis di layar sentuh), tabrakan dengan bangunan (`src/data/world.ts`), kuis ukemi 5 soal (`src/components/Quiz.tsx`) dengan skor terbaik tersimpan.
Rapier belum dipasang: tabrakan saat ini sederhana (kotak vs lingkaran) agar stabil.

## Tahap 3
Editor karakter (gender, warna kulit, rambut, seragam), jam permainan dengan siang-malam, NPC berjadwal (sekolah 08-16, pulang di luar jam itu), lapar dan energi, toko (titik oranye) dan inventaris (Tab), peta (M), 50 klub yang bisa diikuti maksimal 3 (`src/data/clubs.ts`). Semua ikut tersimpan.
Catatan: klub saat ini berupa daftar keanggotaan; ruangan fisik dan misi klub menunggu interior sekolah.

## Tahap 5
Latihan, level, dan misi klub ada di `src/systems/clubs.ts`. Empat lokasi latihan ada di sudut kota (lihat peta); tekan E di sana.

deploy ulang
