---
name: design-baretta-motoart
description: Panduan desain resmi website Baretta Motoart (bengkel spesialis Harley-Davidson, custom build, parts & service). Baca file ini sebelum membuat atau mengubah UI apa pun; semua token, surface, komponen, motion, dan aturan aksesibilitas mengikuti dokumen ini.
version: 0.1.0
status: draft
mode: A
dibuat: 2026-12-27
---

# Design Guide: Baretta Motoart

## 0. Cara memakai dokumen ini

- Dokumen ini adalah **sumber kebenaran tunggal** untuk tampilan UI website **Baretta Motoart**.
- Selalu gunakan **token** (`var(--...)` atau utilitas Tailwind CSS v4 yang dipetakan melalui `@theme inline`), jangan menulis hex atau ukuran mentah di dalam komponen.
- Setiap perubahan token wajib memperbarui tabel di Bagian 5, blok `tokens.css` di Bagian 12.1, pemetaan Bagian 12.2, dan dicatat di Changelog (Bagian 16).
- Label keyakinan: **T** (Tinggi), **S** (Sedang), **R** (Rendah). Item `PERLU KONFIRMASI` belum final.

## 1. Ringkasan dan provenance

| Item | Isi |
|---|---|
| Produk / halaman | Website company profile, katalog suku cadang/apparel, portofolio custom build, dan reservasi servis bengkel spesialis Harley-Davidson **Baretta Motoart** |
| Audiens dan tugas utama | Pemilik motor besar (Harley-Davidson Sportster, Dyna, Softail, Touring, CVO) & komunitas moge di Indonesia; tugas utama: menjadwalkan servis/booking via WhatsApp, melihat layanan teknis, mengeksplorasi hasil custom build, memesan parts/apparel, atau memanggil towing darurat 24 jam |
| Mode | **A (Replikasi Setia)** — seluruh mockup dan logo di folder `Bareta/` adalah aset proyek milik sendiri |
| Stack target | Next.js (App Router, Turbopack), TypeScript, Tailwind CSS v4 (`@theme inline`), Lucide React, Framer Motion, arsitektur statis tanpa database |
| Sumber referensi | `Bareta/logo.png` (1280×1229 px, rasio 0.96), `Bareta/ref1 (1).jpeg` (Beranda, 765×1360 px, rasio 1.78), `Bareta/ref1 (2).jpeg` (Tentang Kami, 765×1360 px, rasio 1.78), `Bareta/ref1 (3).jpeg` (Layanan, 765×1360 px, rasio 1.78), `Bareta/ref1 (4).jpeg` (Kontak & Booking, 765×1360 px, rasio 1.78) |
| Cakupan halaman | 4 halaman observasi langsung dari mockup (`Beranda`, `Tentang Kami`, `Layanan`, `Kontak & Booking`) + 2 halaman pola turunan berbasis token & komponen yang sama (`Hasil Kerja` dan `Katalog`) |
| Lebar acuan dan faktor skala | Screenshot mockup desktop ~1440px (disimpan pada lebar 765px, skala ~0.53× terhadap desktop acuan, keyakinan **S**). Rasio `1.78` (`<= 1.8`), tidak memerlukan tiling |

## 2. Karakter dan prinsip

- **Kepribadian visual (5 kata):** maskulin, industrial, presisi, kontras tinggi, terpercaya.
- **Prinsip desain:**
  1. **Dark Garage Canvas + Satu Aksen Tajam:** Dominasi abu arang gelap (`#141414` / `#232323`) memberi ruang bagi foto krom, cat motor, dan aksen oranye menyala (`#f4660e`) agar CTA dan status aktif langsung terbaca.
  2. **Pita Section Selang-Seling (Rhythmic Banding):** Setiap perpindahan section menggunakan kontras halus antara `--color-bg` (`#141414`) dan `--color-bg-alt` (`#232323`), diperjelas dengan *section pill* kecil di atas judul display uppercase.
  3. **Keterbacaan & Aksesibilitas Nyata:** Meski mockup menampilkan teks putih di atas tombol oranye, dokumen ini mengunci keputusan **teks gelap `#111111` di atas `#f4660e`** (`6.07:1`, lolos WCAG AA) tanpa mengubah identitas warna oranye utama.
  4. **Konversi Instan via WhatsApp:** Jalur booking, konsultasi performa, order katalog, dan towing darurat 24 jam selalu dapat dijangkau maksimal 1 klik dari header, form, atau CTA banner bawah.
- **Fokus hierarki utama:** Headline display uppercase tebal (`Barlow Condensed`), metrik kepercayaan (stats bar), serta tombol aksi utama oranye (`#f4660e`).

## 3. Layout, grid, dan navigasi

- **Lebar maksimum konten:** `1200px` (`75rem`) | **Margin samping:** `16px` mobile / `24px` tablet / `32px` desktop | **Kolom:** 4 (mobile), 8 (tablet), 12 (desktop)
- **Ritme vertikal antar section:** `48px`–`64px` (mobile) / `80px`–`96px` (desktop)
- **Pola navigasi:**
  - Desktop (`>= 1024px`): Sticky topbar tinggi `72px`, latar `--color-surface` (`#212121`) dengan transisi blur tipis saat scroll. Kiri: logo `Baretta Motoart` + tagline. Tengah: 6 tautan (`Beranda`, `Layanan`, `Hasil Kerja`, `Tentang Kami`, `Katalog`, `Kontak`) dengan garis bawah oranye `2px` pada halaman aktif. Kanan: nomor telepon/WA (`tabular-nums`) + tombol CTA `Booking Servis`.
  - Mobile (`< 1024px`, *diturunkan*): Sticky topbar `60px` berisi logo ringkas, ikon telepon cepat, dan tombol hamburger membuka slide-over drawer gelap dengan seluruh tautan + tombol CTA penuh.
- **Wireframe ASCII (Beranda Desktop):**

```text
+-------------------------------------------------------------------+
| [Logo]   Beranda Layanan Hasil Kerja Tentang Katalog Kontak  [WA] [BOOKING] |
+-------------------------------------------------------------------+
|  (•) Bengkel Spesialis Harley-Davidson        [Foto Mekanik &     |
|  PERFORMA MAKSIMAL,                            Harley-Davidson    |
|  MAHAKARYA TANPA KOMPROMI                      pada bike lift]    |
|  [JADWALKAN SERVIS] [KONSULTASI WA]                               |
+-------------------------------------------------------------------+
|   15+ TAHUN   |   1.200+ MOTOR   |   100% GARANSI   |   24/7 TOW  |
+-------------------------------------------------------------------+
|                (KEUNGGULAN UTAMA)                                 |
|             MENGAPA MEMILIH BARETTA?                              |
|  [Card 1]     [Card 2]     [Card 3]     [Card 4]                  |
+-------------------------------------------------------------------+
|                (LAYANAN KAMI)                                     |
|          PERAWATAN & MODIFIKASI LENGKAP                           |
|  [Svc 1]      [Svc 2]      [Svc 3]      [Svc 4]                   |
+-------------------------------------------------------------------+
|                (GALERI HASIL KERJA)                               |
|        [Semua] [Touring] [Softail] [Custom Build] [Sportster]     |
|  [Project 1]        [Project 2]        [Project 3]                |
|               [LIHAT SELURUH GALERI ->]                           |
+-------------------------------------------------------------------+
|                (TESTIMONI & KOMUNITAS)                            |
|  [Quote 1]          [Quote 2]          [Quote 3]                  |
+-------------------------------------------------------------------+
|    SIAP MEMBUAT HARLEY ANDA LEBIH PERKASA?  [Foto Mesin V-Twin]   |
|         [BOOKING SERVIS] [HUBUNGI VIA WA]                         |
+-------------------------------------------------------------------+
|  [Logo+Alamat] | [Jam Ops+Towing] | [Navigasi] | [Sosmed]         |
|                © 2026 Baretta Motoart. All Rights Reserved.       |
+-------------------------------------------------------------------+
```

## 4. Pola halaman (section)

### 4.1 Halaman dengan Mockup (Observasi Langsung)

| Halaman | Section | Tujuan | Struktur | Komponen dipakai | Perilaku mobile |
|---|---|---|---|---|---|
| **Beranda** (`ref1 (1)`) | Header | Navigasi & booking cepat | Flex horizontal sticky | Logo, NavLink, Button | Topbar 60px + drawer |
| Beranda | Hero | Nilai utama & konversi | Full-bleed dark gradient fade kiri + foto kanan | SectionPill, Heading, Button | Stack 1 kolom, teks di atas/overlay gelap |
| Beranda | Stats Trust Bar | Bukti kredibilitas cepat | Grid 4 kolom berbatas vertikal | StatItem | Grid 2×2 |
| Beranda | Keunggulan Utama | Diferensiasi bengkel | Grid 4 kartu berborder aksen + ornamen sudut | SectionPill, FeatureCard | Grid 1–2 kolom |
| Beranda | Layanan Kami | Ringkasan 4 layanan | Grid 4 kartu foto border oranye tipis | SectionPill, ServiceCard (compact) | Grid 1–2 kolom |
| Beranda | Galeri Hasil Kerja | Showcase build & filter | Filter chip + Grid 3 kartu + tombol outline | FilterChipGroup, ProjectCard, Button | Scroll chip horizontal, grid 1 kolom |
| Beranda | Testimoni & Komunitas | Social proof rider | Grid 3 kartu kutipan + avatar bulat | SectionPill, TestimonialCard | Stack 1 kolom / swipe |
| Beranda | CTA Banner & Footer | Dorongan aksi akhir & info | Banner gelap split + Footer 4 kolom + subfooter | CtaBanner, Footer | Stack 1 kolom, tombol penuh |
| **Tentang Kami** (`ref1 (2)`) | Hero Banner | Identitas & bukti skala | Center overlay di atas foto tim + breadcrumb + 3 trust pill | Breadcrumb, SectionPill, Badge | Stack rapi, pill wrap |
| Tentang Kami | Sejarah, Visi & Misi | Cerita & prinsip bengkel | Grid 2 kolom (foto kiri, teks kanan) | SectionPill, Heading, ImageFrame | Stack 1 kolom |
| Tentang Kami | Tim Ahli | Otoritas mekanik | 1 Featured Card (`Eko "Baretta" Prasetyo`) + Grid 3 kartu tim | TeamCard (featured & compact) | Featured stack vertikal, grid 1 kolom |
| Tentang Kami | Fasilitas Workshop | Bukti standar bengkel | Grid 4 kartu foto landscape | FacilityCard | Grid 1–2 kolom |
| **Layanan** (`ref1 (3)`) | Hero Banner + Anchor | Navigasi cepat layanan | Center overlay + breadcrumb + 6 anchor pill | Breadcrumb, FilterChipGroup | Scroll pill horizontal |
| Layanan | Kapabilitas Teknis | Detail 4 layanan utama | Grid 2×2 kartu horizontal (foto kiri, bullet + CTA kanan) | ServiceCard (detailed) | Stack vertikal per kartu |
| Layanan | Alur Kerja Transparan | Proses 5 langkah (01–05) | Horizontal stepper dengan garis penghubung | StepperItem | Vertical timeline |
| Layanan | FAQ Accordion | Jawab keraguan teknis | Stack 1 kolom terpusat (max-w 760px) | FaqItem (accordion) | Lebar penuh |
| **Kontak & Booking** (`ref1 (4)`) | Hero Banner | Akses reservasi & towing | Left overlay + breadcrumb + 3 trust badge | Breadcrumb, Badge | Stack 1 kolom |
| Kontak | Formulir & Info Kontak | Reservasi via WhatsApp | Grid 12 kolom (8 kiri Form / 4 kanan 3 kartu info) | BookingForm, InfoCard | Stack 1 kolom (Form dulu) |
| Kontak | Lokasi Workshop | Petunjuk arah GPS | Peta full-width gelap + overlay info card & pin oranye | WorkshopMap | Tinggi adaptif (`320px`) |
| Kontak | FAQ Mini Booking | Jawaban cepat reservasi | Grid 3 kartu Q/A statis | FaqCard (static) | Stack 1 kolom |
| Kontak | CTA Instan | Konversi WA & Hotline | Banner gelap dengan tombol WA hijau glow | CtaBanner, Button (wa) | Tombol full-width |

### 4.2 Halaman Tanpa Mockup (Pola Turunan)

| Halaman | Section Turunan | Struktur | Komponen Dipakai Ulang | Keterangan |
|---|---|---|---|---|
| **Hasil Kerja** *(turunan)* | Hero + Filter Portofolio | Banner gelap + breadcrumb + filter kategori (`Semua`, `Touring`, `Softail`, `Custom Build`, `Sportster`, `Restorasi`) | Breadcrumb, FilterChipGroup, SectionPill | Mengikuti pola Hero Layanan & filter Beranda |
| Hasil Kerja *(turunan)* | Grid Build Unggulan + Before/After | Kartu build dengan toggle/slider perbandingan `Before \| After` serta metadata spesifikasi singkat | ProjectCard, Badge (`Before \| After`) | Memperluas kartu pertama di Beranda |
| Hasil Kerja *(turunan)* | Slot & Modal Video Dyno | Grid thumbnail 16:9 dengan ikon play oranye; klik membuka modal pemutar video / embed dyno run | Modal, Button, IconBadge | Tetap memakai surface `#212121` & backdrop blur |
| **Katalog** *(turunan)* | Hero + Toolbar Pencarian & Filter | Banner gelap + kolom cari + filter kategori (Parts, Exhaust, Apparel, Aksesoris) + sorting harga | Input, SelectDropdown, FilterChipGroup | Untuk mengelola **32 item** statis tanpa database |
| Katalog *(turunan)* | Grid 32 Item Parts & Apparel | Grid responsif (1 / 2 / 3–4 kolom) dengan foto 4:3, badge stok/kategori, harga (`tabular-nums`), tombol **Order via WA** | CatalogCard, Badge, Button | Klik order membuka `wa.me` berisi nama item & kode SKU |
| Katalog *(turunan)* | CTA Special Import Inquiry | Pita khusus `#232323` untuk permintaan impor suku cadang langka/custom beserta tombol konsultasi WA | CtaBanner, InfoCard, Button | Menggunakan pola CTA banner yang sudah ada |

## 5. Design tokens

### 5.1 Warna (Tema Utama Tunggal)

Referensi visual Baretta Motoart sepenuhnya bertema gelap (*dark industrial garage*). Semua token warna ditetapkan langsung pada `:root` tanpa mode terang terpisah.

| Token | Nilai | Peran | Keyakinan |
|---|---|---|---|
| `--color-bg` | `#141414` | Latar halaman utama / section gelap | T |
| `--color-bg-alt` | `#232323` | Latar section selang-seling (alt band) | T |
| `--color-bg-deep` | `#0d0d0d` | Latar hero kiri / backdrop paling dalam | S |
| `--color-surface` | `#212121` | Latar kartu utama, navbar, panel form | T |
| `--color-surface-elevated` | `#2b2b2b` | Latar input, kartu testimoni, item FAQ | S |
| `--color-border` | `#3d3835` | Garis tepi kartu, input, pemisah halus | S |
| `--color-border-strong` | `#574f49` | Border hover / fokus sekunder | S |
| `--color-text` | `#f5f5f5` | Teks judul dan konten utama | S |
| `--color-text-muted` | `#b3aba5` | Teks deskripsi, metadata, label sekunder | S |
| `--color-primary` | `#f4660e` | Aksen utama oranye (CTA, aktif, ikon, badge) | T |
| `--color-primary-hover` | `#ff7a29` | State hover tombol utama (lebih cerah agar kontras `#111111` meningkat) | S |
| `--color-on-primary` | `#111111` | Teks gelap di atas tombol oranye (keputusan HITL Opsi A) | T |
| `--color-accent-wa` | `#49ba5a` | Aksen/glow tombol WhatsApp di halaman Kontak | T |
| `--color-on-wa` | `#0b1a0e` | Teks gelap di atas tombol hijau WhatsApp | S |
| `--color-danger` | `#f87171` | Pesan error validasi form | S |

**Pasangan kontras yang dipakai** (diverifikasi otomatis oleh `lint_design.py`):

| Tema | Teks | Latar | Ukuran teks | Minimum |
|---|---|---|---|---|
| dark | `--color-text` | `--color-bg` | normal | 4.5 |
| dark | `--color-text` | `--color-bg-alt` | normal | 4.5 |
| dark | `--color-text` | `--color-surface` | normal | 4.5 |
| dark | `--color-text-muted` | `--color-bg` | normal | 4.5 |
| dark | `--color-text-muted` | `--color-surface` | normal | 4.5 |
| dark | `--color-text-muted` | `--color-surface-elevated` | normal | 4.5 |
| dark | `--color-on-primary` | `--color-primary` | normal | 4.5 |
| dark | `--color-on-primary` | `--color-primary-hover` | normal | 4.5 |
| dark | `--color-primary` | `--color-bg` | normal | 4.5 |
| dark | `--color-primary` | `--color-surface` | normal | 4.5 |
| dark | `--color-primary` | `--color-bg-alt` | normal | 4.5 |
| dark | `--color-on-wa` | `--color-accent-wa` | normal | 4.5 |
| dark | `--color-danger` | `--color-surface` | normal | 4.5 |

### 5.2 Tipografi

| Token | Nilai | Dipakai untuk | Keyakinan |
|---|---|---|---|
| `--font-display` | `"Barlow Condensed", "Oswald", sans-serif` | Headline hero, judul section uppercase, angka statistik | R |
| `--font-sans` | `"Inter", system-ui, sans-serif` | Paragraf, navigasi, form, label, katalog | R |
| `--text-xs` | `0.75rem` | Breadcrumb, badge, caption mikro (12px) | S |
| `--text-sm` | `0.875rem` | Deskripsi kartu, link footer, label form (14px) | S |
| `--text-md` | `1rem` | Teks isi standar & input (16px) | S |
| `--text-lg` | `1.25rem` | Subjudul kartu & nama mekanik (20px) | S |
| `--text-xl` | `1.5rem` | Angka stats bar & judul panel (24px) | S |
| `--text-section` | `clamp(1.75rem, 2.5vw + 1rem, 2.5rem)` | Judul section uppercase | S |
| `--text-hero` | `clamp(2.25rem, 4.5vw + 1rem, 4rem)` | Headline hero utama | S |
| `--leading-tight` | `1.1` | Display headline & judul uppercase | S |
| `--leading-body` | `1.6` | Paragraf deskripsi & FAQ | S |
| `--tracking-display` | `0.03em` | Letter spacing ringan pada heading uppercase | S |

- **Catatan font:** Referensi terkompresi tidak menyimpan metadata font. Disetujui menggunakan pasangan open-source berlisensi OFL dari Google Fonts: **`Barlow Condensed`** (bobot `600`, `700`, `800`) untuk display uppercase dan **`Inter`** (bobot `400`, `500`, `600`, `700`) untuk UI & teks isi.
- **Aturan baca:** Panjang baris paragraf maksimal 65–75 karakter; seluruh angka statistik, nomor telepon, harga katalog, dan kode SKU wajib memakai `font-variant-numeric: tabular-nums`.

### 5.3 Spasi

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--space-1` | `0.25rem` | Jarak mikro / stroke badge (4px) |
| `--space-2` | `0.5rem` | Gap ikon–teks, padding chip kecil (8px) |
| `--space-3` | `0.75rem` | Padding vertikal tombol/input ringkas (12px) |
| `--space-4` | `1rem` | Padding kontrol & gap kecil (16px) |
| `--space-6` | `1.5rem` | Padding kartu & gap sedang (24px) |
| `--space-8` | `2rem` | Gap grid utama & margin desktop (32px) |
| `--space-12` | `3rem` | Jarak antar section mobile (48px) |
| `--space-20` | `5rem` | Jarak antar section desktop (80px) |

### 5.4 Bentuk, surface & efek modern

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--radius-sm` | `6px` | Input, dropdown, tombol standar, badge |
| `--radius-md` | `10px` | Kartu konten, panel form, frame foto |
| `--radius-pill` | `9999px` | Filter chip, section pill, trust badge |
| `--shadow-sm` | `0 2px 8px rgb(0 0 0 / 0.35)` | Elevasi kartu halus di atas dark canvas |
| `--shadow-wa` | `0 0 20px rgb(73 186 90 / 0.45)` | Glow hijau tombol WhatsApp pada halaman Kontak |
| `--surface-glass` | `rgb(20 20 20 / 0.82)` | Latar sticky navbar saat discroll |
| `--blur-md` | `12px` | Backdrop filter header & modal video dyno |
| `--grad-hero` | `linear-gradient(90deg, #0d0d0d 0%, rgb(13 13 13 / 0.88) 42%, rgb(13 13 13 / 0.25) 100%)` | Overlay gelap kiri-ke-kanan hero Beranda |

### 5.5 Motion

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--dur-fast` | `180ms` | Micro-interaction: hover tombol, nav underline, perubahan chip aktif |
| `--dur-base` | `320ms` | Drawer mobile, accordion FAQ, transisi filter & panel card |
| `--dur-slow` | `560ms` | Masked shutter reveal hero, settle scale latar hero, & odometer counter |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Heavy Metal Precision: cepat merespons lalu berhenti kokoh tanpa bounce |

### 5.6 Lapisan (z-index) dan ukuran kontrol

| Token | Nilai | Dipakai untuk |
|---|---|---|
| `--control-h` | `44px` | Tinggi standar tombol, input, select dropdown |
| `--navbar-h` | `72px` | Tinggi sticky header desktop |
| `--z-header` | `40` | Sticky navigation |
| `--z-dropdown` | `60` | Dropdown select kustom |
| `--z-modal` | `100` | Modal video dyno & mobile drawer |

### 5.7 Titik patah

| Nama | Min lebar | Perubahan utama |
|---|---|---|
| `sm` | `640px` | Grid 2 kolom untuk stats, kartu layanan, dan katalog |
| `md` | `768px` | Layout tablet, padding kontainer `24px`, CTA banner split |
| `lg` | `1024px` | Navbar desktop penuh (6 link), hero 2 kolom, form booking 8/4 |
| `xl` | `1280px` | Kontainer penuh `1200px` terpusat dengan gutter lebar |

## 6. Ikon dan gambar

- **Set ikon:** Lucide React (`lucide-react`, lisensi MIT), ukuran standar `16px` / `20px` / `24px`, `stroke-width: 1.75`. Untuk ikon WhatsApp khusus, gunakan ikon SVG sederhana konsisten monoline.
- **Logo resmi:** `Bareta/logo.png` (`1280×1229 px`, rasio `0.96`). Gunakan pada header (tinggi `40px`–`44px`, tanpa distorsi) dan footer (`64px`–`72px`). Warna asli logo (putih/krom, biru `#0794e2`, emas `#eec434`) tetap dipertahankan sebagai identitas merek resmi.
- **Rasio aspek gambar:** Hero Beranda `16/9` (full-bleed), Banner sub-halaman `21/7` (desktop) / `16/9` (mobile), Kartu Layanan/Proyek/Fasilitas/Katalog `4/3`, Thumbnail Video Dyno `16/9`, Avatar Testimoni & Mekanik `1/1`. Wajib `object-cover` dan `aspect-ratio` eksplisit untuk mencegah CLS.
- **Fallback gambar rusak:** Tampilkan latar `--color-surface` dengan border `--color-border` dan ikon `ImageOff` berwarna `--color-text-muted` di tengah.

## 7. Komponen

### Button (Atom)
- **Tujuan:** Memicu aksi utama (booking, submit, order WA), sekunder (konsultasi, lihat semua), atau WhatsApp darurat.
- **Varian & Ukuran:** `primary` (oranye `#f4660e` + teks `#111111`), `secondary` (outline `--color-border-strong`, teks `--color-text`), `whatsapp` (hijau `--color-accent-wa` + teks `--color-on-wa` + `--shadow-wa`), `ghost` | Tinggi `sm` (`36px`), `md` (`var(--control-h)` = `44px`), `lg` (`50px`).
- **State:**
  - `default` (diamati): `primary` memakai latar `--color-primary`, teks `--color-on-primary`.
  - `hover` (diturunkan): `primary` bergeser ke `--color-primary-hover` (`#ff7a29`); `secondary` border berubah ke `--color-primary` (hanya `@media (hover: hover)`).
  - `focus-visible` (diturunkan): `outline: 2px solid var(--color-primary); outline-offset: 2px`.
  - `active` (diturunkan): `transform: scale(0.98)`.
  - `disabled` (diturunkan): Opasitas `50%`, `cursor: not-allowed`.
  - `loading` (diturunkan): Ganti ikon kiri dengan `Loader2` berputar (`animate-spin`), pertahankan lebar tombol.
- **Edge cases konten:** Label maksimal 3 kata; gunakan `whitespace-nowrap` di desktop dan izinkan wrap rapi/full-width di mobile `320px`.
- **Aksesibilitas:** `<button type="button">` untuk aksi, `<a href>` untuk navigasi/WA.

### SectionPill & Badge (Atom)
- **Tujuan:** Label kategori section kecil terpusat di atas judul display (`KEUNGGULAN UTAMA`, `LAYANAN KAMI`), status `Before | After`, serta trust badge di hero.
- **Anatomi:** Pill `rounded-full` dengan border `1px solid var(--color-border-strong)`, latar `--color-surface`, teks uppercase `11px–12px`, tracking `0.08em`.
- **Token:** `--radius-pill`, `--color-surface`, `--color-border-strong`, `--color-primary` (varian aktif/sorotan `Before | After` dengan teks `--color-on-primary`).

### Input, Textarea & SelectDropdown (Atom)
- **Tujuan:** Kontrol formulir Booking Servis & pencarian/filter Katalog.
- **Anatomi:** Label di atas input (`13px` semibold `--color-text`), field tinggi `--control-h` latar `--color-surface-elevated` border `1px solid var(--color-border)`, teks placeholder `--color-text-muted`.
- **State:** `default` (diamati), `focus-visible` (border `--color-primary` + ring tipis), `open` pada dropdown (diamati di `ref1 (4)` dengan daftar item gelap & hover highlight), `error` (border `--color-danger` + pesan bantu di bawah).
- **Aksesibilitas:** Wajib `<label htmlFor>`, `aria-invalid`, dan `aria-describedby` untuk pesan error.

### FilterChipGroup (Molecule)
- **Tujuan:** Menyaring item portofolio (`Semua`, `Touring`, `Softail`, `Custom Build`, `Sportster`), anchor layanan, atau kategori katalog.
- **State:** `default` (latar `--color-surface`, border `--color-border`, teks `--color-text-muted`); `active` (diamati: latar `--color-primary`, teks `--color-on-primary`, `font-semibold`).
- **Mobile:** Horizontal scroll `overflow-x-auto` tanpa scrollbar mencolok dengan padding tepi agar tidak terpotong.

### FeatureCard & StatItem (Molecule)
- **FeatureCard:** Kartu keunggulan 4 kolom berlatar `--color-surface`, border `1px solid var(--color-border)` dengan ornamen sudut industrial halus, ikon Lucide garis `--color-primary`, judul putih, deskripsi ringkas.
- **StatItem:** Angka display besar (`tabular-nums`, `--color-primary`) + label pendek di bawah (`--color-text-muted`), dipisah garis vertikal `1px solid var(--color-border)` di desktop.

### ServiceCard (Molecule)
- **Varian `compact` (Beranda):** Foto `4/3` dengan border aksen oranye tipis (`1px solid rgb(244 102 14 / 0.55)`), judul di bawah foto, deskripsi 2–3 baris.
- **Varian `detailed` (Halaman Layanan):** Grid horizontal 2×2 (foto kiri 45%, konten kanan 55%) berisi judul uppercase, sub-badge abu gelap, deskripsi, bullet list spesifikasi (ikon/dot oranye), dan tombol `primary` penuh.

### ProjectCard & CatalogCard (Molecule)
- **ProjectCard:** Foto `4/3`, opsional badge `Before | After` (`--color-primary` / `--color-on-primary`) di pojok kiri atas, judul build (`line-clamp-1`), ringkasan spek (`line-clamp-2`).
- **CatalogCard *(turunan)*:** Foto `4/3`, badge kategori, nama produk (`line-clamp-2`), harga format Rupiah (`tabular-nums`), status stok, dan tombol `Order via WA` penuh.

### TestimonialCard, TeamCard & FacilityCard (Molecule)
- **TestimonialCard:** Latar `--color-surface-elevated`, tanda kutip opsional, teks komentar, footer berisi avatar bulat `40px` + nama + komunitas.
- **TeamCard:** Varian `featured` (horizontal 2 kolom: foto kiri + nama besar + badge sertifikasi + bio kanan) dan varian `compact` (foto kotak kecil kiri + nama/role/pengalaman kanan).
- **FacilityCard:** Foto `4/3` sudut `--radius-md` + judul singkat + deskripsi 2 baris.

### StepperItem & FaqItem (Molecule)
- **StepperItem (Layanan):** Lingkaran ikon `48px` border `--color-primary`, nomor urut `01–05` (`tabular-nums`), judul langkah, dan deskripsi singkat. Dihubungkan garis horizontal tipis pada desktop dan garis vertikal pada mobile.
- **FaqItem:** Varian `accordion` (Layanan: panel `--color-surface-elevated`, ikon chevron `--color-primary` berotasi 180° saat terbuka) dan varian `static` (Kontak: kartu Q/A 3 kolom dengan prefiks `Q:` & `A:` warna `--color-primary`).

### Navbar, BookingForm, WorkshopMap, CtaBanner & Footer (Organism)
- **Navbar:** Sticky `--navbar-h`, logo `logo.png` + wordmark `BARETTA MOTOART`, 6 link navigasi, tautan telepon cepat, tombol CTA `Booking Servis`, serta drawer mobile.
- **BookingForm:** Form reservasi statis (Nama, No. WhatsApp, Tipe & Tahun Motor, Jenis Layanan Dropdown, Tanggal & Jam, Catatan Keluhan). Saat submit melakukan validasi sisi klien lalu menyusun URL `https://wa.me/...` terformat rapi dan menampilkan umpan balik sukses/konfirmasi.
- **WorkshopMap:** Embed peta bertema gelap (dark map style atau filter CSS grayscale/invert yang terkontrol) dengan overlay kartu alamat, rating bintang, dan tombol `Buka Petunjuk Arah (Google Maps)`.
- **CtaBanner:** Pita horizontal berlatar gelap pekat dengan tekstur garis diagonal halus, foto close-up mesin V-Twin di kanan, heading uppercase, subjudul, dan 2 tombol aksi.
- **Footer:** 4 kolom (`Identitas & Alamat`, `Jam Operasional & Towing 24 Jam`, `Navigasi`, `Ikuti Kami`) + subfooter hak cipta `© 2026 Baretta Motoart. All Rights Reserved.`.

## 8. Pola interaksi, alur, dan stress-test konten

- **Alur utama:**
  1. **Reservasi Servis:** Pengunjung klik `Booking Servis` -> isi form di `/kontak` -> validasi real-time -> redirect ke WhatsApp dengan teks pesan terisi otomatis.
  2. **Eksplorasi Layanan & Portofolio:** Filter kategori client-side instan tanpa reload; tombol `Before | After` & modal video dyno di `/hasil-kerja`.
  3. **Pemesanan Katalog (32 item):** Filter kategori + pencarian teks + urutkan harga -> klik `Order via WA` dengan format pesan nama barang, SKU, dan harga.
- **Teks panjang:** Judul kartu maksimal 2 baris (`line-clamp-2`), deskripsi maksimal 3 baris (`line-clamp-3`).
- **Angka & mata uang:** Wajib `tabular-nums` untuk harga katalog (mis. `Rp 14.500.000`), tahun motor, nomor telepon, dan statistik.
- **State kosong & error:** Jika filter/pencarian katalog menghasilkan 0 item, tampilkan ikon `SearchX`, pesan "Item tidak ditemukan", dan tombol `Reset Filter`.

## 9. Motion

Filosofi gerak: **"Heavy Metal Precision"** — tegas, mekanis, cepat merespons lalu berhenti kokoh memakai kurva `cubic-bezier(0.22, 1, 0.36, 1)` tanpa *overshoot/bounce*.

| # | Elemen | Pemicu | Properti | Durasi | Easing | Keyakinan |
|---|---|---|---|---|---|---|
| 1 | Hero Headline (Masked Shutter) | Page load | `transform: translateY(100% -> 0)` + `opacity` di dalam `overflow-hidden` | `var(--dur-slow)` | `var(--ease-out)` | T |
| 2 | Hero Foto Background | Page load | `transform: scale(1.06 -> 1.0)` (settle tanpa CLS) | `var(--dur-slow)` | `var(--ease-out)` | T |
| 3 | Odometer Metrics (Stats Bar) | Scroll in view | Hitung angka `tabular-nums` sekali saat masuk viewport | `var(--dur-slow)` | `var(--ease-out)` | T |
| 4 | Active Nav & Filter Indicator | Klik menu / chip | Framer Motion `layoutId` slide garis/pil oranye `#f4660e` | `var(--dur-base)` | `var(--ease-out)` | T |
| 5 | 5-Step Workflow Track (`/layanan`) | Scroll position | `useScroll` + `useSpring` `scaleX`/`scaleY` garis penghubung progresif | Scroll-linked | Linear spring | T |
| 6 | Filter Grid (Galeri & Katalog) | Klik chip | `AnimatePresence mode="popLayout"` + `transform` / `opacity` | `var(--dur-base)` | `var(--ease-out)` | T |
| 7 | Card Gambar Hover (Pointer only) | `@media (hover: hover)` | `transform: scale(1.04)` + penegasan border aksen oranye | `var(--dur-base)` | `var(--ease-out)` | T |
| 8 | Before/After Slider (`/hasil-kerja`) | Drag / touch / keyboard | `clip-path: inset(...)` & handle `transform` responsif | Interaktif | Langsung | T |
| 9 | FAQ Accordion & Modal Dyno | Klik trigger | `height: auto`, `opacity`, rotasi ikon `180deg`, modal `scale(0.96 -> 1)` | `var(--dur-base)` | `var(--ease-out)` | T |
| 10 | Mobile Drawer | Klik menu | `transform: translateX(100% -> 0)` + staggered item + backdrop fade | `var(--dur-base)` | `var(--ease-out)` | T |
| 11 | Status Siaga 24/7 Towing | Ambient tenang | `opacity` + `scale` pulse halus pada satu titik indikator | `2s` loop | `ease-in-out` | S |
| 12 | Scroll Progress Track (Top Hairline) | Scroll position | `useScroll` + `useSpring` `scaleX(0 -> 1)` garis oranye tipis `2px` di header | Scroll-linked | Linear spring | T |

- **Aturan:** Hanya menganimasikan properti GPU-friendly (`transform`, `opacity`, `clip-path`); seluruh animasi wajib menghormati `@media (prefers-reduced-motion: reduce)` via `<MotionConfig reducedMotion="user">`.

## 10. Konten dan suara

- **Nada:** Tegas, teknis namun bersahabat, meyakinkan, dan berorientasi keselamatan/kualitas mekanis.
- **Label tombol:** Kata kerja spesifik ("Jadwalkan Servis Sekarang", "Konsultasi via WhatsApp", "Order via WA", "Buka Petunjuk Arah").
- **Kapitalisasi:** ALL CAPS hanya untuk heading display pendek (`Barlow Condensed`, tracking `0.03em`) dan pill label pendek; gunakan *sentence case* untuk paragraf, form, dan teks FAQ.

## 11. Aksesibilitas

- **Kontras teks:** Minimal `4.5:1` untuk teks normal dan `3.0:1` untuk teks besar sesuai WCAG 1.4.3. Keputusan kunci HITL: tombol oranye menggunakan **`#111111` di atas `#f4660e`** (`6.07:1`).
- **Target sentuh/klik:** Minimal `24×24px` CSS (WCAG 2.5.8); semua tombol, input, chip filter, dan link footer utama diupayakan minimal `44×44px` pada mobile.
- **Keyboard & Screen Reader:** Urutan tab logis, `:focus-visible` ring oranye terlihat jelas, landmark HTML semantik (`<header>`, `<nav>`, `<main>`, `<footer>`), tombol ikon saja wajib punya `aria-label`, dan `alt` deskriptif pada setiap foto motor/tim.
- **Reduced motion:** Aktifkan `<MotionConfig reducedMotion="user">` dan fallback CSS `@media (prefers-reduced-motion: reduce)`.

## 12. Implementasi

### 12.1 `tokens.css` (wajib 100% sinkron dengan Bagian 5)

```css
:root {
  --color-bg: #141414;
  --color-bg-alt: #232323;
  --color-bg-deep: #0d0d0d;
  --color-surface: #212121;
  --color-surface-elevated: #2b2b2b;
  --color-border: #3d3835;
  --color-border-strong: #574f49;
  --color-text: #f5f5f5;
  --color-text-muted: #b3aba5;
  --color-primary: #f4660e;
  --color-primary-hover: #ff7a29;
  --color-on-primary: #111111;
  --color-accent-wa: #49ba5a;
  --color-on-wa: #0b1a0e;
  --color-danger: #f87171;
  --font-display: "Barlow Condensed", "Oswald", sans-serif;
  --font-sans: "Inter", system-ui, sans-serif;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-md: 1rem;
  --text-lg: 1.25rem;
  --text-xl: 1.5rem;
  --text-section: clamp(1.75rem, 2.5vw + 1rem, 2.5rem);
  --text-hero: clamp(2.25rem, 4.5vw + 1rem, 4rem);
  --leading-tight: 1.1;
  --leading-body: 1.6;
  --tracking-display: 0.03em;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-20: 5rem;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-pill: 9999px;
  --shadow-sm: 0 2px 8px rgb(0 0 0 / 0.35);
  --shadow-wa: 0 0 20px rgb(73 186 90 / 0.45);
  --surface-glass: rgb(20 20 20 / 0.82);
  --blur-md: 12px;
  --grad-hero: linear-gradient(90deg, #0d0d0d 0%, rgb(13 13 13 / 0.88) 42%, rgb(13 13 13 / 0.25) 100%);
  --dur-fast: 180ms;
  --dur-base: 320ms;
  --dur-slow: 560ms;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --control-h: 44px;
  --navbar-h: 72px;
  --z-header: 40;
  --z-dropdown: 60;
  --z-modal: 100;
}
```

### 12.2 Pemetaan ke Tailwind CSS v4 & Next.js App Router (`app/globals.css`)

Font **`Barlow Condensed`** dan **`Inter`** dimuat menggunakan `next/font/google` di `app/layout.tsx` (keyakinan **R**, font pengganti open-source) dengan CSS variable `--font-barlow-condensed` dan `--font-inter`, lalu dihubungkan ke blok `@theme inline`:

```tsx
// app/layout.tsx (ringkasan)
import { Barlow_Condensed, Inter } from "next/font/google";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});
```

```css
/* app/globals.css */
@import "tailwindcss";

@theme inline {
  --color-bg: var(--color-bg);
  --color-bg-alt: var(--color-bg-alt);
  --color-bg-deep: var(--color-bg-deep);
  --color-surface: var(--color-surface);
  --color-surface-elevated: var(--color-surface-elevated);
  --color-border: var(--color-border);
  --color-border-strong: var(--color-border-strong);
  --color-text: var(--color-text);
  --color-text-muted: var(--color-text-muted);
  --color-primary: var(--color-primary);
  --color-primary-hover: var(--color-primary-hover);
  --color-on-primary: var(--color-on-primary);
  --color-accent-wa: var(--color-accent-wa);
  --color-on-wa: var(--color-on-wa);
  --color-danger: var(--color-danger);
  --font-display: var(--font-display);
  --font-sans: var(--font-sans);
  /* Catatan: di Next.js app/layout.tsx, sambungkan --font-display ke variable
     next/font/google Barlow_Condensed dan --font-sans ke Inter. */
  --radius-sm: var(--radius-sm);
  --radius-md: var(--radius-md);
  --radius-pill: var(--radius-pill);
}
```

## 13. Do dan Don't

| Do | Don't |
|---|---|
| Gunakan teks `#111111` di atas tombol oranye `#f4660e` | Menggunakan teks `#ffffff` di atas `#f4660e` (gagal kontras normal `3.1:1`) |
| Pakai token CSS / kelas Tailwind `@theme inline` | Menulis nilai hex mentah berulang kali di komponen |
| Gunakan `tabular-nums` pada angka stats, harga katalog, dan telepon | Membiarkan angka harga melompat lebarnya saat difilter |
| Beri `aspect-ratio` eksplisit & `object-cover` pada semua foto | Membiarkan tinggi gambar tak terdefinisi sehingga menimbulkan CLS |
| Selang-selingkan `--color-bg` (`#141414`) dan `--color-bg-alt` (`#232323`) | Menumpuk semua section dengan satu latar gelap datar tanpa ritme |

## 14. Hasil QA & Diamati vs Diasumsikan

### 14.1 Ringkasan QA

| Pemeriksaan | Hasil | Catatan |
|---|---|---|
| Lint `design.md` | Lolos (0 error) | Diverifikasi dengan `skill/scripts/lint_design.py` |
| Kontras WCAG (Dark) | Diverifikasi linter | Seluruh pasangan utama diuji, termasuk `#111111`/`#f4660e` (`6.07:1`) & `#f4660e` di atas latar gelap |
| Responsif (320px – 1440px) | Belum diuji di browser | Diuji saat fase implementasi kode Next.js |
| Visual diff | Belum dijalankan | Opsional setelah halaman prototipe selesai dibangun |

### 14.2 Diamati vs Diasumsikan

| Diamati langsung dari referensi (`Bareta/`) | Diasumsikan / pola turunan (tidak ada di mockup) |
|---|---|
| 4 halaman penuh: **Beranda**, **Tentang Kami**, **Layanan**, **Kontak & Booking** | 2 halaman turunan: **Hasil Kerja** (filter build, `Before \| After` interaktif, modal video dyno) dan **Katalog** (32 item parts & apparel, pencarian/filter, order WA, special import inquiry) |
| Palet gelap `#141414` / `#232323` / `#212121` dan aksen oranye `#f4660e` + glow WA `#49ba5a` | Font open-source pengganti: `Barlow Condensed` + `Inter` (`next/font/google`, keyakinan **R**) |
| State `default` dan `active` pada navbar, filter chip, dropdown layanan, dan FAQ accordion | State `hover`, `focus-visible`, `disabled`, `loading`, `error`, dan `empty` |
| Tampilan desktop 6 link nav, grid 2–4 kolom, dan peta gelap | Breakpoint mobile (`< 1024px`), drawer navigasi mobile, dan parameter durasi/easing motion |
| Logo resmi `logo.png` (putih/krom, biru `#0794e2`, emas `#eec434`) | Teks tombol oranye diubah ke `#111111` (keputusan HITL Opsi A demi WCAG AA `6.07:1`) |

## 15. Pertanyaan terbuka

- Konten statis final untuk 32 item **Katalog** (nama produk, SKU, harga Rupiah, status stok, dan foto asli per produk) perlu disuplai saat implementasi halaman `/katalog`.
- Nomor WhatsApp resmi aktif, tautan embed Google Maps koordinat aktual, dan file video dyno untuk modal halaman `/hasil-kerja` perlu dipastikan sebelum rilis produksi.

## 16. Changelog

| Versi | Tanggal | Perubahan | Alasan |
|---|---|---|---|
| 0.2.0 | 2026-12-27 | Pembaruan sistem motion "Heavy Metal Precision" (`cubic-bezier(0.22, 1, 0.36, 1)`) | Implementasi animasi presisi produksi (shutter reveal, odometer, scroll workflow, Before/After slider) |
| 0.1.0 | 2026-12-27 | Draf awal lengkap `design.md` Baretta Motoart | Hasil slicing Mode A atas 4 mockup + `logo.png` dan keputusan HITL |
