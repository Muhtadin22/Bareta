---
name: ui-slicing
description: Mengubah referensi UI/UX berupa gambar atau video (screenshot, mockup, rekaman layar, moodboard) menjadi satu berkas design.md yang mandiri, tervalidasi lint, dan siap pakai ulang (tokens, layout, surface, komponen, motion, aksesibilitas, pemetaan framework) beserta kode front-end opsional. Gunakan setiap kali pengguna menyebut slicing, slice desain, design.md, design system, clone UI, convert screenshot ke kode, replikasi tampilan dari video, atau melampirkan gambar/video UI untuk dianalisis atau diimplementasikan.
---

# UI Slicing Skill (v2 Modular)

Ubah gambar atau video referensi UI/UX menjadi **satu sumber kebenaran tunggal: `design.md`** (plus kode front-end bila diminta).

## Struktur Paket Skill (Baca Sesuai Kebutuhan)

Jangan memuat semua file sekaligus. Baca file pendukung hanya saat fase membutuhkannya:
- `templates/design.md` — Template keluaran utama (baca saat mulai menyusun draf `design.md`).
- `scripts/media_helper.py` — Helper lintas OS (Windows/macOS/Linux) untuk preflight check, tiling screenshot panjang, palet warna, ekstraksi frame video, dan visual diff.
- `scripts/lint_design.py` — Linter wajib sebelum `design.md` dinyatakan selesai (cek struktur, Light/Dark mode terpisah, warna Hex/RGB/HSL/OKLCH, kontras WCAG, sinkronisasi `tokens.css`, dan sisa placeholder).
- `references/legal-and-sources.md` — Aturan detail hak pakai (Mode A vs B), strategi per sumber (Mobbin, Pinterest, video, dashboard, dark mode), dan troubleshooting.

---

## 1. Aturan Inti & Gerbang Legal

1. **Tentukan Mode Kerja di Awal:**
   - **Mode A (Replikasi Setia):** Hanya jika pengguna menyatakan sumber adalah desain milik sendiri, klien berizin, atau berlisensi turunan.
   - **Mode B (Terinspirasi — Default):** Untuk karya pihak ketiga (Pinterest, Mobbin, Dribbble, screenshot aplikasi lain). Ekstrak pola, hierarki, ritme, dan interaksi; buat palet, tipografi, aset, dan copy orisinal. Jangan menyalin logo, merek, ilustrasi, atau teks referensi.
   - Sampaikan catatan legal **maksimal satu kali, singkat di awal**, lalu lanjut bekerja. Detail aturan ada di `references/legal-and-sources.md`.
2. **Jujur terhadap Ketidakpastian:** Gambar adalah data lossy. Beri label keyakinan pada tiap token: **T** (Tinggi), **S** (Sedang), **R** (Rendah). Tandai item tak pasti sebagai `PERLU KONFIRMASI`.
3. **Satu Artefak Tunggal:** Jangan membuat Spec Sheet dan Laporan Akhir terpisah. Bangun langsung di `design.md` (status `draft` -> `disetujui`) agar tidak ada duplikasi.
4. **Struktur -> Token -> Komponen -> Kode:** Jangan mulai dari piksel mentah atau `position: absolute`. Bulatkan ukuran ke skala konsisten (default kelipatan 4px).

---

## 2. Pemilihan Jalur Eksekusi

Pilih jalur berdasarkan ruang lingkup permintaan pengguna:

| Jalur | Kapan Dipakai | Fase yang Dijalankan |
|---|---|---|
| **Lite / Fast-Track** | 1 komponen atau 1 section kecil (mis. navbar, pricing card, hero). | Fase 0 -> Fase 1 -> Fase 3-4 (ringkas) -> Fase 6 (kode/komponen) -> Validasi cepat. |
| **Full Mode** | Halaman penuh, multi-layar, sistem desain lengkap, atau sumber video. | Seluruh Fase 0 sampai Fase 7 (dengan Checkpoint HITL setelah Fase 4). |

---

## 3. Alur Kerja (7 Fase Terpadu)

### Fase 0: Intake & Preflight Check
1. Tetapkan default bila pengguna tidak menyebutnya, nyatakan asumsi dalam satu blok ringkas (tanya maksimal 1 pertanyaan hanya jika benar-benar memblokir):
   - **Mode:** B (terinspirasi) sampai izin dinyatakan.
   - **Stack:** Ikuti proyek yang ada (mis. Next.js + Tailwind CSS v4 + Lucide + Framer Motion), atau fallback ke HTML + CSS + Vanilla JS.
   - **Target Device:** Mobile-first (`320px+`) hingga desktop lebar.
   - **Keluaran:** `design.md` di akar proyek (kode hanya jika diminta atau sebagai halaman uji kecil).
2. **Preflight Lingkungan (Lintas OS):** Jalankan helper untuk mengecek tool yang tersedia (gunakan `python` di Windows atau `python3` di macOS/Linux):
   ```bash
   python scripts/media_helper.py check
   ```
   - **Fallback bila tool tidak ada:**
     - Tidak ada `Pillow`: Analisis warna/layout secara visual dan tandai keyakinan token warna sebagai **S/R**.
     - Tidak ada `ffmpeg`/`ffprobe`: Minta pengguna melampirkan 3–5 screenshot frame kunci dari video.
     - Tidak ada `playwright`: Lakukan QA checklist manual tanpa auto-screenshot.

### Fase 1: Audit Sumber & Tiling Vision
1. Cek dimensi sumber (`python scripts/media_helper.py inspect <file>`). Deteksi faktor skala (`@2x`/`@3x`) dengan membandingkan elemen jangkar (tombol ~44-48px, ikon ~20-24px).
2. **Wajib Tiling untuk Screenshot Panjang:** Jika tinggi gambar > 1.8x lebarnya (full-page screenshot), potong menjadi irisan bertumpuk agar detail teks kecil, border 1px, dan ikon tidak buram saat dibaca vision:
   ```bash
   python scripts/media_helper.py tile <gambar> --out .slice_tmp/tiles --overlap 120
   ```
   Analisis setiap irisan secara berurutan dari atas ke bawah.
3. **Jika Sumber Video:** Ekstrak frame kunci dan contact sheet lewat `media_helper.py` (`scenes` atau `frames`), lalu catat timestamp tiap perubahan state/animasi.

### Fase 2: Dekonstruksi Layout, Hierarki & Navigasi
1. Buat wireframe ASCII, inventaris section, kolom grid, lebar maksimum kontainer, dan ritme vertikal.
2. Catat hierarki visual (elemen paling dominan hingga sekunder) dan mekanismenya (ukuran, bobot, kontras, spasi).
3. Petakan pola navigasi responsif (sticky header, drawer, atau bottom navigation) dan tandai perilaku yang diasumsikan.

### Fase 3: Ekstraksi Design Tokens & Surface Treatment
1. Ekstrak palet kandidat (`python scripts/media_helper.py palette <gambar>`), lalu pilih warna secara manual dari area datar (hindari tepi antialiasing).
2. Definisikan token berbasis peran (`--color-bg`, `--color-surface`, `--color-text`, `--color-primary`, dll.):
   - Jika ada **Light & Dark Mode**, pisahkan menjadi dua tabel (`5.1a Warna Light` dan `5.1b Warna Dark`) agar linter memvalidasi keduanya tanpa saling menimpa.
   - **Surface & Efek Modern:** Dokumentasikan gradasi (`--grad-*`), glassmorphism (`--blur-*`, `--surface-glass`), elevasi permukaan Dark Mode (`--surface-elevated-*`), border, radius, dan bayangan.
   - **Tipografi & Spasi:** Catat karakter font referensi + font pengganti open-source, skala ukuran (gunakan `clamp()` untuk display/hero), line-height, dan skala spasi kelipatan 4px.

### Fase 4: Inventaris Komponen, State & Content Edge Cases
1. Kelompokkan komponen (Atoms, Molecules, Organisms) beserta varian, ukuran, dan pemetaan token.
2. Lengkapi state wajib (tandai **diamati** vs **diturunkan**): `default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `error`, `empty`.
3. **Stress-Test Konten:** Tentukan perilaku untuk judul panjang multi-baris (`line-clamp`), angka/harga panjang (`tabular-nums`), teks tombol meluap, dan fallback gambar rusak.
4. **Aset Legal:** Jangan pernah meng-crop aset/logo dari referensi pihak ketiga. Tentukan set ikon open-source (mis. Lucide) beserta ketebalan stroke dan ukuran.

> **[CHECKPOINT KONFIRMASI — HITL]**
> Di **Full Mode** (kecuali pengguna meminta *langsung jadi / autonomous*), tampilkan ringkasan singkat **Peta Section + Tabel Token Inti + Daftar Komponen** kepada pengguna untuk konfirmasi cepat sebelum menulis kode atau menyusun `design.md` final.

### Fase 5: Motion & Interaksi (Jika Ada Animasi)
1. Ukur durasi (jumlah frame / fps) dan perkirakan easing (`ease-out` untuk masuk, `ease-in` untuk keluar).
2. Pisahkan motion bermakna vs dekoratif; wajib sertakan penanganan `prefers-reduced-motion: reduce`.
3. Untuk proyek React/Next.js, tulis parameter transisi siap pakai (mis. preset Framer Motion atau CSS transition tokens).

### Fase 6: Implementasi Kode & QA (Opsional / Sebagai Bukti)
1. Bangun komponen atau halaman uji berdasarkan token dari `design.md`. Jika terpaksa menebak nilai saat ngoding, segera perbarui `design.md`.
2. Petakan token langsung ke konfigurasi stack proyek (mis. blok `@theme` untuk Tailwind CSS v4 di Bagian 12.2, bukan membuat file CSS paralel yang tidak terpakai).
3. **Verifikasi QA:**
   - Visual diff (Mode A: cek melenceng; Mode B: cek kesesuaian struktur & ritme) via `python scripts/media_helper.py diff ref.png hasil.png`.
   - Aksesibilitas: Kontras WCAG 1.4.3 (>= 4.5:1 normal, >= 3:1 besar), target sentuh >= 24x24px (WCAG 2.5.8), fokus keyboard terlihat, HTML semantik.
   - Responsif: Uji 320px, mobile, tablet, desktop, dan zoom teks tanpa scroll horizontal tak sengaja.

### Fase 7: Kompilasi `design.md` & Validasi Lint (Keluaran Utama)
1. Salin struktur dari `templates/design.md` ke `design.md` di lokasi target.
2. Isi seluruh bagian relevan. Hapus semua placeholder (`...`, `[nama]`, `YYYY-MM-DD`).
3. Pastikan tabel token di Bagian 5 **100% sinkron** dengan blok `tokens.css` di Bagian 12.1 (termasuk blok `[data-theme="dark"]` bila ada Dark Mode).
4. **Jalankan Linter Wajib:**
   ```bash
   python scripts/lint_design.py design.md
   ```
5. Perbaiki seluruh `ERROR` hingga exit code `0`. Jangan menyatakan selesai jika masih ada error lint atau sisa placeholder.
6. Biarkan `status: draft` sampai pengguna menyetujui, baru ubah ke `status: disetujui`.

---

## 4. Aturan Perilaku Agent

- **Lakukan:** Nyatakan asumsi singkat lalu jalan; pakai token di seluruh spesifikasi komponen; tulis *alasan* keputusan desain (kapan dipakai / tidak); pisahkan jelas bagian **Diamati vs Diasumsikan**; bersihkan folder sementara `.slice_tmp/` setelah selesai.
- **Jangan:** Mengarang nama font/hex pasti dari gambar terkompresi; mengklaim "pixel perfect" tanpa visual diff; menyalin aset/copy pihak ketiga di Mode B; mengulang ceramah legal; melewati `lint_design.py`.
