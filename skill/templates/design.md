---
name: design-[nama-proyek]
description: Panduan desain [nama proyek]. Baca file ini sebelum membuat atau mengubah UI apa pun; semua token, surface, komponen, motion, dan aturan aksesibilitas mengikuti dokumen ini.
version: 0.1.0
status: draft
mode: B
dibuat: YYYY-MM-DD
---

# Design Guide: [Nama Proyek]

## 0. Cara memakai dokumen ini

- Dokumen ini adalah **sumber kebenaran tunggal** untuk tampilan UI proyek ini.
- Selalu gunakan **token** (`var(--...)` atau utilitas tema framework yang terpetakan), jangan menulis nilai mentah di komponen.
- Setiap perubahan token wajib memperbarui tabel di Bagian 5, blok `tokens.css` di Bagian 12.1, dan dicatat di Changelog (Bagian 16).
- Label keyakinan: **T** (Tinggi), **S** (Sedang), **R** (Rendah). Item `PERLU KONFIRMASI` belum final.

## 1. Ringkasan dan provenance

| Item | Isi |
|---|---|
| Produk / halaman | [Nama produk atau halaman] |
| Audiens dan tugas utama | [Siapa penggunanya dan aksi utamanya] |
| Mode | B (terinspirasi) |
| Stack target | [Mis. Next.js App Router, Tailwind CSS v4, Lucide React, Framer Motion] |
| Sumber referensi | [Daftar file/tautan + status hak pakai] |
| Cara sintesis (Mode B) | [Pola yang diadaptasi vs elemen orisinal] |
| Lebar acuan dan faktor skala | [Mis. 1440px @1x atau 390px @3x, keyakinan S] |

## 2. Karakter dan prinsip

- **Kepribadian visual (3–5 kata):** [Mis. tegas, bersih, kontras tinggi, editorial]
- **Prinsip desain:**
  1. [Prinsip 1 + contoh penerapan konkret]
  2. [Prinsip 2 + contoh penerapan konkret]
- **Fokus hierarki utama:** [Satu elemen yang sengaja dibuat paling menonjol di layar]

## 3. Layout, grid, dan navigasi

- **Lebar maksimum konten:** `1200px` (`75rem`) | **Margin samping:** `16px` mobile / `32px` desktop | **Kolom:** 4 (mobile), 8 (tablet), 12 (desktop)
- **Ritme vertikal antar section:** `64px` (mobile) / `96px` (desktop)
- **Pola navigasi:** [Mis. Desktop sticky topbar 72px; Mobile sticky topbar 56px + slide-over drawer]
- **Wireframe ASCII:**

```text
+----------------------------------------------------+
| [Logo]           Nav   Nav   Nav       [CTA Utama] |
+----------------------------------------------------+
|  Headline Utama               |  Visual / Showcase |
|  Subheadline ringkas          |                    |
|  [Aksi Utama] [Aksi Sekunder] |                    |
+----------------------------------------------------+
|  [Kartu 1]       [Kartu 2]       [Kartu 3]         |
+----------------------------------------------------+
```

## 4. Pola halaman (section)

| Section | Tujuan | Struktur | Komponen dipakai | Perilaku mobile |
|---|---|---|---|---|
| Header | Navigasi utama & CTA | Flex horizontal, sticky | Logo, NavLink, Button | Hamburger menu + drawer |
| Hero | Nilai utama & konversi | Grid 12 kolom (7/5) | Badge, Heading, Button | Stack 1 kolom, CTA penuh |

## 5. Design tokens

### 5.1a Warna (Light)

| Token | Nilai | Peran | Keyakinan |
|---|---|---|---|
| `--color-bg` | `#ffffff` | Latar halaman utama | S |
| `--color-surface` | `#f5f6f8` | Latar kartu & panel | S |
| `--color-text` | `#12141c` | Teks utama | S |
| `--color-text-muted` | `#525866` | Teks sekunder | S |
| `--color-primary` | `#1e3a8a` | Aksi utama & aksen | S |
| `--color-on-primary` | `#ffffff` | Teks di atas primary | T |
| `--color-border` | `#d8dce5` | Garis pemisah halus | S |
| `--color-danger` | `#b91c1c` | Status error & hapus | S |

### 5.1b Warna (Dark)

> Hapus sub-bagian ini bila proyek tidak mendukung mode gelap.

| Token | Nilai | Peran | Keyakinan |
|---|---|---|---|
| `--color-bg` | `#0b0f19` | Latar halaman gelap | S |
| `--color-surface` | `#131a2a` | Latar kartu elevasi 1 | S |
| `--color-text` | `#f3f5f9` | Teks utama mode gelap | S |
| `--color-text-muted` | `#9aa4b8` | Teks sekunder mode gelap | S |
| `--color-primary` | `#d4af37` | Aksi utama mode gelap | S |
| `--color-on-primary` | `#0b0f19` | Teks di atas primary gelap | T |
| `--color-border` | `#243049` | Border elevasi gelap | S |
| `--color-danger` | `#f87171` | Status error mode gelap | S |

**Pasangan kontras yang dipakai** (diverifikasi otomatis oleh `lint_design.py`):

| Tema | Teks | Latar | Ukuran teks | Minimum |
|---|---|---|---|---|
| light | `--color-text` | `--color-bg` | normal | 4.5 |
| light | `--color-text-muted` | `--color-bg` | normal | 4.5 |
| light | `--color-on-primary` | `--color-primary` | normal | 4.5 |
| dark | `--color-text` | `--color-bg` | normal | 4.5 |
| dark | `--color-text-muted` | `--color-surface` | normal | 4.5 |
| dark | `--color-on-primary` | `--color-primary` | normal | 4.5 |

### 5.2 Tipografi

| Token | Nilai | Dipakai untuk | Keyakinan |
|---|---|---|---|
| `--font-sans` | `"Plus Jakarta Sans", system-ui, sans-serif` | UI & paragraf | R |
| `--font-display` | `"Plus Jakarta Sans", system-ui, sans-serif` | Headline hero | R |
| `--text-sm` | `0.875rem` | Caption, label | S |
| `--text-md` | `1rem` | Teks isi | S |
| `--text-lg` | `1.25rem` | Subjudul kartu | S |
| `--text-hero` | `clamp(2rem, 4vw + 1rem, 3.5rem)` | Judul utama | S |
| `--leading-tight` | `1.15` | Judul | S |
| `--leading-body` | `1.6` | Paragraf | S |

- **Catatan font:** Referensi menggunakan sans geometris modern (font asli tidak dipastikan); diganti font open-source berlisensi OFL.
- **Aturan baca:** Panjang baris paragraf maksimal 65–75 karakter; angka harga/tabel memakai `font-variant-numeric: tabular-nums`.

### 5.3 Spasi

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--space-1` | `0.25rem` | Jarak mikro (4px) |
| `--space-2` | `0.5rem` | Gap ikon-teks (8px) |
| `--space-4` | `1rem` | Padding kontrol & gap kecil (16px) |
| `--space-6` | `1.5rem` | Padding kartu (24px) |
| `--space-8` | `2rem` | Gap grid utama (32px) |
| `--space-16` | `4rem` | Jarak antar section mobile (64px) |

### 5.4 Bentuk, surface & efek modern

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--radius-sm` | `6px` | Badge, input kecil |
| `--radius-md` | `12px` | Kartu, tombol, modal |
| `--radius-pill` | `9999px` | Tag & tombol pil |
| `--shadow-sm` | `0 1px 2px rgb(0 0 0 / 0.08)` | Kartu mode terang |
| `--surface-glass` | `rgb(255 255 255 / 0.72)` | Navbar transparan |
| `--blur-md` | `12px` | Backdrop filter header/overlay |
| `--grad-accent` | `linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)` | Sorotan latar hero |

### 5.5 Motion

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--dur-fast` | `150ms` | Hover tombol, state aktif |
| `--dur-base` | `250ms` | Drawer, modal, transisi kartu |
| `--ease-out` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Elemen masuk |

### 5.6 Lapisan (z-index) dan ukuran kontrol

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--control-h` | `44px` | Tinggi standar tombol & input |
| `--z-header` | `40` | Sticky navigation |
| `--z-modal` | `100` | Dialog & modal |

### 5.7 Titik patah

| Nama | Min lebar | Perubahan utama |
|---|---|---|
| `sm` | `640px` | Grid 2 kolom untuk kartu ringkas |
| `md` | `768px` | Layout tablet, padding kontainer meningkat |
| `lg` | `1024px` | Navbar desktop penuh, hero 2 kolom |

## 6. Ikon dan gambar

- **Set ikon:** Lucide Icons (MIT), ukuran standar `16px` / `20px` / `24px`, `stroke-width: 1.75`.
- **Rasio aspek gambar:** Hero `16/10`, kartu produk/artikel `4/3`, avatar `1/1`. Selalu gunakan `object-fit: cover` dan `aspect-ratio` eksplisit untuk mencegah layout shift.
- **Fallback gambar rusak:** Tampilkan latar `--color-surface` dengan ikon netral di tengah.

## 7. Komponen

### Button
- **Tujuan:** Memicu aksi utama atau sekunder.
- **Anatomi:** Optional leading icon (`16px`), label teks, optional trailing icon / spinner.
- **Varian & Ukuran:** `primary`, `secondary`, `ghost` | `sm` (36px), `md` (`var(--control-h)`), `lg` (52px).
- **State:**
  - `default` (diamati): Latar `var(--color-primary)`, teks `var(--color-on-primary)`.
  - `hover` (diturunkan): Opasitas 92% atau elevasi halus (hanya `@media (hover: hover)`).
  - `focus-visible` (diturunkan): Ring `2px solid var(--color-primary)` dengan `outline-offset: 2px`.
  - `active` (diturunkan): `transform: scale(0.98)`.
  - `disabled` (diturunkan): Opasitas 50%, `cursor: not-allowed`.
  - `loading` (diturunkan): Ganti ikon kiri dengan spinner, pertahankan lebar tombol agar layout tidak melompat.
- **Token dipakai:** `--color-primary`, `--color-on-primary`, `--radius-md`, `--control-h`, `--dur-fast`, `--ease-out`.
- **Edge cases konten:** Label maksimal 2–3 kata; hindari wrapping tak sengaja dengan `white-space: nowrap` kecuali pada tombol full-width mobile.
- **Aturan:** Maksimal 1 tombol `primary` per viewport/section agar fokus tidak terpecah.
- **Aksesibilitas:** Gunakan `<button type="button">` untuk aksi dan `<a>` untuk navigasi; tombol khusus ikon wajib memiliki `aria-label`.
- **Contoh markup / props:**

```tsx
<button
  type="button"
  className="inline-flex h-[var(--control-h)] items-center justify-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 font-medium text-[var(--color-on-primary)] transition duration-[var(--dur-fast)]"
>
  Mulai Sekarang
</button>
```

## 8. Pola interaksi, alur, dan stress-test konten

- **Alur utama:** [Jelaskan transisi antar layar atau interaksi modal/filter]
- **Teks panjang:** Judul kartu maksimal 2 baris (`line-clamp-2`), deskripsi maksimal 3 baris (`line-clamp-3`).
- **Angka & mata uang:** Wajib `tabular-nums`; berikan ruang fleksibel agar angka jutaan tidak mematahkan layout kartu.
- **State kosong & error:** Selalu tampilkan ikon/ilustrasi ringan, kalimat penjelasan singkat, dan satu tombol aksi pemulihan.

## 9. Motion

| # | Elemen | Pemicu | Properti | Durasi | Easing | Keyakinan |
|---|---|---|---|---|---|---|
| 1 | Hero konten | Page load | `opacity`, `translateY(12px -> 0)` | `var(--dur-base)` | `var(--ease-out)` | S |
| 2 | Mobile drawer | Klik menu | `translateX(100% -> 0)` | `var(--dur-base)` | `var(--ease-out)` | S |

- **Aturan:** Motion dekoratif dibatasi pada momen fokus utama; wajib mematuhi `prefers-reduced-motion: reduce`.

## 10. Konten dan suara

- **Nada:** Profesional, langsung ke inti, membantu.
- **Label tombol:** Kata kerja spesifik ("Jadwalkan Konsultasi", bukan "Kirim").
- **Kapitalisasi:** Sentence case untuk heading dan label; hindari ALL CAPS panjang tanpa tracking ekstra.

## 11. Aksesibilitas

- **Kontras teks:** Minimal `4.5:1` (normal) dan `3.0:1` (besar) sesuai WCAG 1.4.3, lolos `lint_design.py` untuk semua tema.
- **Target sentuh/klik:** Minimal `24x24px` CSS (WCAG 2.5.8), direkomendasikan `44x44px` untuk aksi utama mobile.
- **Keyboard & Screen Reader:** Urutan tab logis, `:focus-visible` selalu terlihat, landmark HTML semantik (`<header>`, `<nav>`, `<main>`, `<footer>`), `alt` bermakna pada gambar informatif.
- **Reduced motion:** Nonaktifkan atau sederhanakan animasi bila `@media (prefers-reduced-motion: reduce)` aktif.

## 12. Implementasi

### 12.1 `tokens.css` (wajib 100% sinkron dengan Bagian 5)

```css
:root {
  --color-bg: #ffffff;
  --color-surface: #f5f6f8;
  --color-text: #12141c;
  --color-text-muted: #525866;
  --color-primary: #1e3a8a;
  --color-on-primary: #ffffff;
  --color-border: #d8dce5;
  --color-danger: #b91c1c;
  --font-sans: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-display: "Plus Jakarta Sans", system-ui, sans-serif;
  --text-sm: 0.875rem;
  --text-md: 1rem;
  --text-lg: 1.25rem;
  --text-hero: clamp(2rem, 4vw + 1rem, 3.5rem);
  --leading-tight: 1.15;
  --leading-body: 1.6;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-16: 4rem;
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-pill: 9999px;
  --shadow-sm: 0 1px 2px rgb(0 0 0 / 0.08);
  --surface-glass: rgb(255 255 255 / 0.72);
  --blur-md: 12px;
  --grad-accent: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);
  --dur-fast: 150ms;
  --dur-base: 250ms;
  --ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  --control-h: 44px;
  --z-header: 40;
  --z-modal: 100;
}

[data-theme="dark"] {
  --color-bg: #0b0f19;
  --color-surface: #131a2a;
  --color-text: #f3f5f9;
  --color-text-muted: #9aa4b8;
  --color-primary: #d4af37;
  --color-on-primary: #0b0f19;
  --color-border: #243049;
  --color-danger: #f87171;
}
```

### 12.2 Pemetaan ke framework (Tailwind CSS v4 / Next.js)

```css
@import "tailwindcss";

@theme inline {
  --color-bg: var(--color-bg);
  --color-surface: var(--color-surface);
  --color-text: var(--color-text);
  --color-text-muted: var(--color-text-muted);
  --color-primary: var(--color-primary);
  --color-on-primary: var(--color-on-primary);
  --color-border: var(--color-border);
  --color-danger: var(--color-danger);
  --font-sans: var(--font-sans);
  --font-display: var(--font-display);
  --radius-sm: var(--radius-sm);
  --radius-md: var(--radius-md);
}
```

## 13. Do dan Don't

| Do | Don't |
|---|---|
| Pakai token CSS atau utilitas tema Tailwind yang terpetakan | Menulis hex atau ukuran piksel mentah di komponen |
| Uji kontras di Light dan Dark mode secara terpisah | Hanya membalik warna (invert) untuk mode gelap |
| Beri `aspect-ratio` eksplisit pada semua media | Membiarkan tinggi gambar tak terdefinisi hingga menyebabkan CLS |

## 14. Hasil QA & Diamati vs Diasumsikan

### 14.1 Ringkasan QA

| Pemeriksaan | Hasil | Catatan |
|---|---|---|
| Lint `design.md` | Lolos | Diverifikasi dengan `lint_design.py` |
| Kontras WCAG (Light & Dark) | Lolos | Seluruh pasangan memenuhi ambang minimum |
| Responsif (320px – 1440px) | Belum diuji / Lolos | [Catat hasil uji] |
| Visual diff | Opsional | [Catat bila kode uji dibangun] |

### 14.2 Diamati vs Diasumsikan

| Diamati dari referensi | Diasumsikan / diputuskan sendiri |
|---|---|
| Struktur section utama & proporsi grid desktop | Font pengganti open-source, breakpoint mobile, state hover/focus/loading |

## 15. Pertanyaan terbuka

- PERLU KONFIRMASI: Apakah proyek membutuhkan mode gelap (`5.1b`) atau cukup mode terang saja?

## 16. Changelog

| Versi | Tanggal | Perubahan | Alasan |
|---|---|---|---|
| 0.1.0 | 2026-12-27 | Versi awal dokumen desain | Hasil slicing referensi awal |
