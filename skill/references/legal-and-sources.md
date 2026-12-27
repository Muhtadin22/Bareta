# Referensi Legal, Strategi per Sumber, & Troubleshooting

Baca dokumen ini saat bekerja dengan sumber pihak ketiga (Mobbin, Pinterest, Dribbble), menangani kasus khusus (video, dashboard, mode gelap), atau mengalami kendala kualitas slicing.

---

## 1. Gerbang Legal & Etika (Mode A vs Mode B)

> Panduan praktis untuk mencegah pelanggaran hak cipta/ToS, bukan nasihat hukum resmi. Untuk proyek komersial, pastikan izin pemakaian sumber sebelum rilis.

| Mode | Kapan Dipakai | Batasan Utama |
|---|---|---|
| **A. Replikasi Setia** | Desain milik sendiri, milik klien yang memberi izin eksplisit, atau berlisensi turunan. | Boleh meniru layout, token, dan komponen seakurat mungkin. |
| **B. Terinspirasi (Default)** | Referensi milik pihak ketiga (Pinterest, Mobbin, Dribbble, screenshot kompetitor). | Ekstrak pola, hierarki, ritme spasi, dan alur. Buat palet, tipografi, aset, dan copy sendiri. |

**Aturan Wajib Mode B:**
1. Jangan menyalin logo, merek, foto, ilustrasi, atau copywriting referensi.
2. Jangan hanya mengubah 1–2 warna lalu menyebutnya orisinal.
3. Idealnya sintesis dari **2–3 referensi berbeda** agar hasil berupa komposisi baru.
4. **Catatan Platform Pihak Ketiga (mis. Mobbin):** Beberapa platform referensi UI memuat ketentuan yang membatasi pengunggahan screenshot ke AI atau pembuatan karya turunan tanpa izin. Cek ketentuan terbaru di `mobbin.com/terms` sebelum mengunggah tangkapan layar dari platform tersebut; alternatif lebih aman adalah merangkum pola alur secara tekstual lalu merancang dari catatan itu.

---

## 2. Strategi Khusus per Jenis Sumber

### A. Pinterest / Moodboard (Banyak Gaya Campuran)
- Kelompokkan gambar berdasarkan kesamaan (palet, tipografi, kepadatan layout, radius).
- Ekstrak **pola berulang**, bukan meniru satu pin secara utuh. Selalu gunakan Mode B.

### B. Alur Aplikasi Multi-Layar (Onboarding, Checkout, Settings)
- Fokus pada **user flow, hierarki informasi, penempatan aksi utama, empty state, dan error handling** daripada sekadar dekorasi visual.
- Dokumentasikan alur perpindahan layar di Bagian 8 `design.md`.

### C. Rekaman Layar (Video)
- Ekstrak frame kunci via `python scripts/media_helper.py scenes video.mp4`.
- Abaikan kursor atau indikator sentuhan rekaman.
- Hitung durasi animasi (`jumlah_frame / fps`) dan perkirakan easing (`ease-out` masuk, `ease-in` keluar).

### D. Dashboard / UI Padat Data
- Prioritaskan sistem tabel, filter, badge status, dan kepadatan informasi.
- Gunakan data realistis (nama, tanggal, nominal Rupiah/USD wajar dengan `tabular-nums`), bukan "Lorem ipsum".
- Pastikan tabel responsif memiliki kontainer scroll horizontal sendiri (`overflow-x: auto`).

### E. Landing Page dengan Efek Visual Berat (Glass, Gradient, 3D, Scroll)
- Pisahkan struktur layout dasar dari efek visual khusus.
- Catat token permukaan (`--surface-glass`, `--blur-md`, `--grad-*`) di Bagian 5.4.
- Wajib sediakan fallback statis / `prefers-reduced-motion`.

### F. Mode Gelap (Dark Mode)
- Jangan pernah sekadar membalik (invert) warna mode terang.
- Gunakan hierarki **elevasi permukaan berbasis luminans** (permukaan lebih dekat ke pengguna sedikit lebih terang daripada latar dasar) dan periksa kontras secara terpisah di Bagian 5.1b.

---

## 3. Troubleshooting Cepat

| Gejala | Penyebab Umum | Solusi |
|---|---|---|
| Detail teks/border buram saat dianalisis AI | Screenshot full-page terlalu tinggi sehingga terkompresi | Jalankan `media_helper.py tile` lalu analisis per irisan |
| Elemen terlalu besar di hasil implementasi | Ukuran diambil mentah dari screenshot `@2x` / `@3x` | Bagi ukuran piksel dengan faktor skala (Fase 1) |
| Warna terlihat pudar atau meleset | Diambil dari area antialiasing/gradasi | Sampel ulang dari area datar dan uji kontras di `lint_design.py` |
| Hasil mirip tapi "terasa beda" | Hierarki visual atau ritme spasi tidak konsisten | Evaluasi ulang jarak antar section, kontras bobot font, dan penjajaran grid |
| Kontras Dark Mode gagal atau tak terdeteksi | Token gelap menimpa token terang di satu tabel | Pisahkan tabel `5.1a Warna (Light)` dan `5.1b Warna (Dark)` serta kolom `Tema` di tabel kontras |
| Layout lompat saat gambar dimuat (CLS) | Tidak ada `aspect-ratio` atau `width`/`height` | Tetapkan rasio aspek di Bagian 6 dan markup komponen |
