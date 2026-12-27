export const SITE_INFO = {
  name: "Baretta Motoart",
  tagline: "Custom Build • Parts • Service",
  description:
    "Workshop spesialis & custom Harley-Davidson dengan mekanik bersertifikat, suku cadang original & premium, serta presisi pengerjaan kelas dunia.",
  phoneDisplay: "+62 811-2345-6789",
  phoneDigits: "6281123456789",
  hotlineDisplay: "(021) 7354-2800",
  email: "info@barettamotoart.com",
  address: "Jl. RC. Veteran No. 42, Bintaro, Pesanggrahan, Jakarta Selatan 12330",
  addressShort: "Jl. RC. Veteran No. 42, Bintaro, Jakarta Selatan",
  hoursWeekday: "Senin - Sabtu: 08.00 - 18.00 WIB",
  hoursSunday: "Minggu: Tutup",
  towingNote: "Khusus layanan towing derek tetap siaga 24 jam setiap hari.",
  mapsUrl: "https://maps.google.com/?q=Jl.+RC.+Veteran+No.+42,+Bintaro,+Jakarta+Selatan",
  socials: {
    instagram: "@barettamotoart",
    youtube: "Baretta Motoart",
    facebook: "Baretta Motoart Workshop",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan" },
  { href: "/hasil-kerja", label: "Hasil Kerja" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/katalog", label: "Katalog" },
  { href: "/kontak", label: "Kontak" },
] as const;

export const STATS = [
  { value: "15+ TAHUN", label: "Pengalaman Spesialis V-Twin" },
  { value: "1.200+ MOTOR", label: "Harley Telah Dirawat" },
  { value: "100% GARANSI", label: "Servis & Suku Cadang Original" },
  { value: "24/7 TOWING", label: "Layanan Derek Khusus Moge" },
] as const;

export const FEATURES = [
  {
    id: "certified",
    title: "Mekanik Bersertifikat",
    description:
      "Teknisi berpengalaman khusus mesin V-Twin & Milwaukee-Eight dengan sertifikasi resmi.",
    icon: "Wrench",
  },
  {
    id: "parts",
    title: "Sparepart Original & Premium",
    description:
      "Komponen genuine Harley-Davidson serta part aftermarket kelas dunia (S&S, Vance & Hines).",
    icon: "Settings",
  },
  {
    id: "warranty",
    title: "Garansi Servis & Pekerjaan",
    description:
      "Setiap pengerjaan dijamin presisi dengan garansi kepuasan pasca-servis hingga 6 bulan.",
    icon: "ShieldCheck",
  },
  {
    id: "towing",
    title: "Layanan Towing 24/7",
    description:
      "Armada penjemputan khusus motor besar dengan sistem flatbed hidrolik & pengamanan tinggi.",
    icon: "Truck",
  },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  subtitleBadge: string;
  shortDescription: string;
  fullDescription: string;
  ctaLabel: string;
  bullets: string[];
  icon: "Wrench" | "Gauge" | "Flame" | "Truck" | "RefreshCw";
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "maintenance",
    title: "Maintenance & Tune-Up",
    subtitleBadge: "Rekomendasi Setiap 4.000 KM",
    shortDescription:
      "Servis berkala, ganti oli, kelistrikan, & kalibrasi untuk Sportster, Softail, Touring, Dyna.",
    fullDescription:
      "Perawatan berkala menyeluruh sesuai standar manual Harley-Davidson (Sportster, Dyna, Softail, Touring, CVO).",
    ctaLabel: "Lihat Paket Servis",
    bullets: [
      "Ganti Oli Mesin, Primer & Transmisi",
      "Diagnostik Komputer Khusus Harley",
      "Pengecekan Sistem Kelistrikan & Aki",
      "Kalibrasi Rem, Drive Belt & Suspensi",
      "Pembersihan Injeksi / Karburator",
    ],
    icon: "Wrench",
    image: "/images/service-maintenance.jpg",
  },
  {
    id: "engine-performance",
    title: "Engine & Performance Upgrade",
    subtitleBadge: "Dyno Tuned & Remapped",
    shortDescription:
      "Bore-up, tuning dyno, remapping ECU, upgrade knalpot & air filter berperforma tinggi.",
    fullDescription:
      "Optimasi tenaga dan efisiensi untuk performa mesin yang lebih responsif dan bertenaga tanpa mengorbankan durabilitas.",
    ctaLabel: "Konsultasi Performa",
    bullets: [
      "Bore-Up & Camshaft Upgrade",
      "Dyno Tuning & ECU Remapping (Screamin' Eagle, Fuelpak)",
      "Pemasangan Knalpot Premium (Vance & Hines, S&S, Bassani)",
      "Upgrade Air Intake & Sistem Pengapian",
      "Porting & Polishing Cylinder Head",
    ],
    icon: "Gauge",
    image: "/images/service-engine.jpg",
  },
  {
    id: "custom-fabrication",
    title: "Custom & Fabrication",
    subtitleBadge: "Handcrafted Bespoke Build",
    shortDescription:
      "Pembuatan bodi custom, airbrush custom paint, penggantian setang & velg presisi.",
    fullDescription:
      "Mewujudkan motor kustom impian yang unik, personal, dan berkarakter kuat sesuai postur dan gaya berkendara Anda.",
    ctaLabel: "Diskusi Proyek Custom",
    bullets: [
      "Fabrikasi Bodi & Sasis Custom",
      "Pengecatan Premium (Airbrush & Custom Paint)",
      "Penggantian Setang (Ape Hanger, T-Bar) & Velg Custom",
      "Penataan Ulang Kabel (Internal Wiring)",
      "Jok & Aksesori Kustom Hand-Made",
    ],
    icon: "Flame",
    image: "/images/service-custom.jpg",
  },
  {
    id: "emergency-towing",
    title: "Emergency & Towing Service",
    subtitleBadge: "Layanan Darurat 24 Jam",
    shortDescription:
      "Layanan jemput dan derek khusus motor besar tanpa risiko kerusakan bodi atau sasis.",
    fullDescription:
      "Armada flatbed hidrolik siaga 24 jam khusus motor besar untuk evakuasi darurat di jalan maupun pengiriman antar kota.",
    ctaLabel: "Hubungi Towing Darurat",
    bullets: [
      "Armada Flatbed Hidrolik Khusus Moge",
      "Pengikat Standar Keamanan Tinggi (Soft Strap)",
      "Penjemputan Darurat Jalanan 24 Jam",
      "Pengiriman ke Bengkel / Antar Kota",
      "Penanganan Aman oleh Tim Profesional",
    ],
    icon: "Truck",
    image: "/images/service-towing.jpg",
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Konsultasi & Booking",
    description: "Diskusi keluhan & reservasi waktu via WhatsApp atau langsung ke bengkel.",
    icon: "MessageSquare",
  },
  {
    step: "02",
    title: "Cek Kondisi & Estimasi",
    description: "Inspeksi menyeluruh dengan alat diagnostik; rincian biaya disetujui di awal.",
    icon: "ClipboardCheck",
  },
  {
    step: "03",
    title: "Pengerjaan Presisi",
    description: "Ditangani mekanik bersertifikat memakai sparepart original & special tools Harley.",
    icon: "Wrench",
  },
  {
    step: "04",
    title: "Quality Control & Dyno",
    description: "Pengujian performa, uji kelayakan jalan, dan pemeriksaan detail akhir.",
    icon: "Gauge",
  },
  {
    step: "05",
    title: "Serah Terima & Garansi",
    description: "Penyerahan motor dalam kondisi prima lengkap dengan riwayat servis & garansi.",
    icon: "ShieldCheck",
  },
] as const;

export type ProjectCategory =
  | "Semua"
  | "Touring"
  | "Softail"
  | "Custom Build"
  | "Sportster"
  | "Restorasi";

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: Exclude<ProjectCategory, "Semua">;
  summary: string;
  specs: string[];
  image: string;
  hasBeforeAfter?: boolean;
  beforeSummary?: string;
  afterSummary?: string;
  year: number;
  dynoHp?: string;
  featured?: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Semua",
  "Touring",
  "Softail",
  "Custom Build",
  "Sportster",
  "Restorasi",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-042",
    code: "Project #042",
    title: "Softail Heritage Bobber Custom",
    category: "Softail",
    summary: "Custom paint satin bronze, exhaust S&S, Stage 2 cam, dan internal wiring bersih.",
    specs: ["Milwaukee-Eight 114", "S&S Grand National", "Custom Fender & Seat", "Dyno Tuned 108 HP"],
    image: "/images/project-bobber.jpg",
    hasBeforeAfter: true,
    beforeSummary: "Unit standar pabrik warna hitam polos dengan setang tinggi touring dan knalpot OEM.",
    afterSummary: "Siluet bobber rendah dengan tangki airbrush bronze matte, jok kulit jahit tangan, dan Stage 2 torque cam.",
    year: 2025,
    dynoHp: "108 HP / 162 Nm",
    featured: true,
  },
  {
    id: "proj-039",
    code: "Project #039",
    title: "Road Glide Performance Bagger",
    category: "Touring",
    summary: "Detail carbon fiber, upgrade mesin 117ci, suspensi Öhlins, dan audio touring.",
    specs: ["117ci Big Bore", "Öhlins Reservoir Rear", "Bassani 2-into-1", "T-Bar 12 Inch"],
    image: "/images/project-bagger.jpg",
    hasBeforeAfter: true,
    beforeSummary: "Touring harian suspensi standar dengan output mesin 91 HP dan bobot depan berat.",
    afterSummary: "Performance bagger agresif dengan panel carbon fiber, pengereman Brembo radial, dan torsi bawah instan.",
    year: 2025,
    dynoHp: "126 HP / 178 Nm",
    featured: true,
  },
  {
    id: "proj-045",
    code: "Project #045",
    title: "Sportster Forty-Eight Tracker",
    category: "Sportster",
    summary: "Custom burnt orange paint, stang tracker rendah, knalpot high-mount & filter terbuka.",
    specs: ["Evolution 1200cc", "Fuelpak FP4 Remap", "High-Mount Exhaust", "Spoke Wheel Setup"],
    image: "/images/project-sportster.jpg",
    year: 2025,
    dynoHp: "74 HP / 104 Nm",
    featured: true,
  },
  {
    id: "proj-036",
    code: "Project #036",
    title: "Fat Boy Blacked-Out Chopper",
    category: "Custom Build",
    summary: "Konversi ban belakang 240mm, triple tree rake custom, powder coat satin black.",
    specs: ["Twin Cam 103", "240mm Rear Tire", "Custom Oil Tank", "LED Projector Unit"],
    image: "/images/service-custom.jpg",
    hasBeforeAfter: true,
    beforeSummary: "Chrome edition standar dengan spatbor penuh dan tampilan cruiser klasik.",
    afterSummary: "Blacked-out chopper minimalis dengan roda belakang lebar dan proporsi frame bersih.",
    year: 2024,
    dynoHp: "96 HP / 145 Nm",
  },
  {
    id: "proj-031",
    code: "Project #031",
    title: "Street Glide Special Club Style",
    category: "Touring",
    summary: "Windshield tall smoke, risers 10 inci, crash bar touring, dan knalpot stainless 2-1.",
    specs: ["Milwaukee-Eight 114", "10\" Pullback Risers", "Heavy Breather Intake", "Custom Stitch Seat"],
    image: "/images/project-bagger.jpg",
    year: 2024,
    dynoHp: "112 HP / 166 Nm",
  },
  {
    id: "proj-028",
    code: "Project #028",
    title: "Shovelhead 1978 Concours Restoration",
    category: "Restorasi",
    summary: "Rebuild penuh mesin klasik, restorasi kelistrikan 12V, dan cat dua warna orisinal.",
    specs: ["Shovelhead 1340cc", "Full Engine Rebuild", "Re-chrome Hardware", "OEM Spec Carburetor"],
    image: "/images/service-engine.jpg",
    hasBeforeAfter: true,
    beforeSummary: "Kondisi bahan impor dengan kebocoran oli primer, kabel getas, dan cat kusam.",
    afterSummary: "Kembali ke spesifikasi prima pabrikan dengan start mudah dan finishing krom cermin.",
    year: 2024,
    dynoHp: "64 HP (Classic Spec)",
  },
];

export const DYNO_VIDEOS = [
  {
    id: "dyno-1",
    title: "Road Glide 117ci — Pull #3 (126 HP)",
    duration: "01:42",
    peakPower: "126 HP",
    peakTorque: "178 Nm",
    notes: "Tuning final setelah pemasangan cam torque & knalpot Bassani 2-into-1 di ruang dyno ber-AC.",
  },
  {
    id: "dyno-2",
    title: "Softail Heritage Bobber — Stage 2 Map",
    duration: "01:18",
    peakPower: "108 HP",
    peakTorque: "162 Nm",
    notes: "Kalibrasi AFR untuk karakter torsi bawah halus saat stop-and-go dalam kota Jakarta.",
  },
  {
    id: "dyno-3",
    title: "Sportster Forty-Eight — Fuelpak FP4 Run",
    duration: "00:58",
    peakPower: "74 HP",
    peakTorque: "104 Nm",
    notes: "Respons throttle lebih tajam dan suhu mesin lebih stabil untuk perjalanan jarak menengah.",
  },
] as const;

export const TESTIMONIALS = [
  {
    id: "t-1",
    quote:
      "Pelayanan profesional, handling motor besar sangat hati-hati, dyno tuning-nya bikin tarikan motor makin galak!",
    author: "Hendra S.",
    role: "HOG Jakarta Chapter",
  },
  {
    id: "t-2",
    quote:
      "Satu-satunya bengkel yang saya percayakan untuk modifikasi total Softail saya. Sangat detail dan transparan.",
    author: "Capt. Surya",
    role: "Big Bike Enthusiast",
  },
  {
    id: "t-3",
    quote:
      "Layanan towing daruratnya sangat cepat saat motor mogok di jalan. Penanganan flatbed aman dan sangat memuaskan!",
    author: "Bambang R.",
    role: "Rider Bandung",
  },
] as const;

export const TEAM_FEATURED = {
  name: 'Eko "Baretta" Prasetyo',
  role: "Founder & Kepala Mekanik",
  badge: "Certified Master V-Twin Technician — 18+ Tahun Pengalaman",
  bio: "Spesialis perbaikan mesin Evolution, Twin Cam, hingga Milwaukee-Eight. Ahli dyno tuning, troubleshooting kelistrikan, dan kustomisasi sasis presisi tinggi.",
};

export const TEAM_MEMBERS = [
  {
    name: "Rudi Santoso",
    role: "Senior Performance & Dyno Tuner",
    experience: "12+ Tahun Pengalaman",
    specialty: "Ahli Fuel Mapping & ECU",
  },
  {
    name: "Agus Wijaya",
    role: "Master Custom Fabricator",
    experience: "14+ Tahun Pengalaman",
    specialty: "Ahli Welding & Metal Shaping",
  },
  {
    name: "Dani Ramadhan",
    role: "Specialist Maintenance & Rebuild",
    experience: "8+ Tahun Pengalaman",
    specialty: "Ahli Overhaul & Routine Servicing",
  },
] as const;

export const FACILITIES = [
  {
    title: "6 Bike Lift Hidrolik Modern",
    description: "Area kerja lapang dan bersih dengan lift khusus motor besar Harley-Davidson.",
    icon: "Wrench",
  },
  {
    title: "Alat Diagnostik Komputer Khusus",
    description: "Scanner digital resmi untuk pembacaan kode, sensor, dan kelistrikan ECU.",
    icon: "Cpu",
  },
  {
    title: "Dynojet Tuning Room Ber-AC",
    description: "Ruang kedap suara khusus untuk kalibrasi performa, remapping, dan dyno test presisi.",
    icon: "Gauge",
  },
  {
    title: "Premium Customer Lounge",
    description: "Ruang tunggu nyaman ber-AC dengan kopi artisan, Wi-Fi, dan view langsung ke area servis.",
    icon: "Coffee",
  },
] as const;

export const SERVICE_FAQS = [
  {
    id: "faq-1",
    question: "Berapa lama waktu pengerjaan untuk servis rutin berkala?",
    answer:
      "Servis rutin berkala umumnya membutuhkan waktu 2–4 jam. Anda dapat menunggu di lounge ber-AC kami sambil menikmati kopi dan memantau pengerjaan langsung.",
  },
  {
    id: "faq-2",
    question: "Apakah suku cadang yang dipasang memiliki garansi resmi?",
    answer:
      "Ya, semua suku cadang original Harley-Davidson dan aftermarket premium yang kami pasang bergaransi resmi 1 s/d 6 bulan sesuai kategori komponen.",
  },
  {
    id: "faq-3",
    question: "Bisa upgrade performa tanpa mengurangi keandalan mesin?",
    answer:
      "Sangat bisa. Setiap upgrade performa dan dyno tuning di Baretta Motoart selalu mengutamakan safety margin mesin serta suhu kerja ideal untuk touring jauh.",
  },
  {
    id: "faq-4",
    question: "Bagaimana cara memanggil towing darurat jika motor mogok?",
    answer:
      "Hubungi Hotline Towing 24 Jam kami di +62 811-2345-6789. Tim kami akan langsung bergerak dengan armada flatbed hidrolik khusus motor besar.",
  },
] as const;

export const BOOKING_FAQS = [
  {
    question: "Apakah harus booking sebelum datang?",
    answer:
      "Sangat disarankan agar motor Anda langsung mendapatkan slot bike lift tanpa perlu mengantre.",
  },
  {
    question: "Bagaimana jika saya terlambat dari jam booking?",
    answer:
      "Kami memberikan toleransi keterlambatan 30 menit. Hubungi kami via WA jika ada kendala di jalan.",
  },
  {
    question: "Bisakah motor dijemput jika tidak sempat datang?",
    answer:
      "Bisa. Kami menyediakan layanan towing pickup khusus motor besar untuk area Jabodetabek.",
  },
] as const;

export type CatalogCategory =
  | "Semua"
  | "Exhaust"
  | "Engine & Performance"
  | "Suspensi & Rem"
  | "Aksesoris"
  | "Apparel";

export interface CatalogItem {
  id: string;
  sku: string;
  name: string;
  category: Exclude<CatalogCategory, "Semua">;
  brand: string;
  price: number;
  stock: "Tersedia" | "Terbatas" | "Pre-Order";
  compatibility: string;
}

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  "Semua",
  "Exhaust",
  "Engine & Performance",
  "Suspensi & Rem",
  "Aksesoris",
  "Apparel",
];

// 32 item statis sesuai keputusan HITL untuk halaman /katalog
export const CATALOG_ITEMS: CatalogItem[] = [
  { id: "cat-01", sku: "BM-EXH-001", name: "Vance & Hines Shortshots Staggered Black", category: "Exhaust", brand: "Vance & Hines", price: 11850000, stock: "Tersedia", compatibility: "Sportster 2014–2022" },
  { id: "cat-02", sku: "BM-EXH-002", name: "Bassani Road Rage III 2-into-1 Stainless", category: "Exhaust", brand: "Bassani", price: 21500000, stock: "Terbatas", compatibility: "Softail M8 2018+" },
  { id: "cat-03", sku: "BM-EXH-003", name: "S&S Cycle Grand National Slip-On Touring", category: "Exhaust", brand: "S&S Cycle", price: 14900000, stock: "Tersedia", compatibility: "Touring M8 2017+" },
  { id: "cat-04", sku: "BM-EXH-004", name: "Rinehart Racing 4.5\" DBX45 Slip-Ons", category: "Exhaust", brand: "Rinehart", price: 15600000, stock: "Tersedia", compatibility: "Touring 2017–2024" },
  { id: "cat-05", sku: "BM-EXH-005", name: "TBR Comp-S 2-into-1 Shorty Turn-Out", category: "Exhaust", brand: "Two Brothers", price: 19200000, stock: "Pre-Order", compatibility: "Dyna 2006–2017" },
  { id: "cat-06", sku: "BM-EXH-006", name: "Cobra Neighbor Hater Slip-On Chrome", category: "Exhaust", brand: "Cobra USA", price: 9450000, stock: "Tersedia", compatibility: "Touring 2017+" },
  { id: "cat-07", sku: "BM-ENG-001", name: "Screamin' Eagle Heavy Breather Extreme", category: "Engine & Performance", brand: "Harley-Davidson", price: 8950000, stock: "Tersedia", compatibility: "M8 Softail / Touring" },
  { id: "cat-08", sku: "BM-ENG-002", name: "Vance & Hines Fuelpak FP4 Bluetooth Tuner", category: "Engine & Performance", brand: "Vance & Hines", price: 7850000, stock: "Tersedia", compatibility: "CAN-Bus HD Models" },
  { id: "cat-09", sku: "BM-ENG-003", name: "S&S 475C Chain Drive Cam Chest Kit", category: "Engine & Performance", brand: "S&S Cycle", price: 24800000, stock: "Terbatas", compatibility: "Milwaukee-Eight 107/114" },
  { id: "cat-10", sku: "BM-ENG-004", name: "Arlen Ness Monster Sucker Air Cleaner", category: "Engine & Performance", brand: "Arlen Ness", price: 7200000, stock: "Tersedia", compatibility: "Sportster / Twin Cam / M8" },
  { id: "cat-11", sku: "BM-ENG-005", name: "Screamin' Eagle 117ci Stage IV Big Bore Kit", category: "Engine & Performance", brand: "Harley-Davidson", price: 46500000, stock: "Pre-Order", compatibility: "Milwaukee-Eight 107" },
  { id: "cat-12", sku: "BM-ENG-006", name: "Dynojet Power Vision 3 Flash Tuner", category: "Engine & Performance", brand: "Dynojet", price: 8400000, stock: "Tersedia", compatibility: "HD 2021+ Models" },
  { id: "cat-13", sku: "BM-ENG-007", name: "K&N High-Flow Replacement Air Filter", category: "Engine & Performance", brand: "K&N", price: 1450000, stock: "Tersedia", compatibility: "Sportster / Touring" },
  { id: "cat-14", sku: "BM-ENG-008", name: "Motul 7100 4T 20W-50 Synthetic Oil 4L", category: "Engine & Performance", brand: "Motul", price: 980000, stock: "Tersedia", compatibility: "Semua Mesin V-Twin" },
  { id: "cat-15", sku: "BM-SUS-001", name: "Öhlins HD 772 Blackline Rear Shocks", category: "Suspensi & Rem", brand: "Öhlins", price: 22900000, stock: "Terbatas", compatibility: "Touring 13 Inch" },
  { id: "cat-16", sku: "BM-SUS-002", name: "Legend Revo-A 13\" Adjustable Coil Shocks", category: "Suspensi & Rem", brand: "Legend", price: 19800000, stock: "Tersedia", compatibility: "Touring & Softail" },
  { id: "cat-17", sku: "BM-SUS-003", name: "Progressive Suspension 412 Heavy Duty", category: "Suspensi & Rem", brand: "Progressive", price: 6850000, stock: "Tersedia", compatibility: "Sportster / Dyna" },
  { id: "cat-18", sku: "BM-SUS-004", name: "Brembo M4 Monoblock Radial Caliper Set", category: "Suspensi & Rem", brand: "Brembo", price: 14200000, stock: "Pre-Order", compatibility: "Performance Bagger" },
  { id: "cat-19", sku: "BM-SUS-005", name: "Galfer Wave Floating Front Brake Rotor", category: "Suspensi & Rem", brand: "Galfer", price: 4750000, stock: "Tersedia", compatibility: "Touring / Softail" },
  { id: "cat-20", sku: "BM-SUS-006", name: "EBC Double-H Sintered Brake Pads (Set)", category: "Suspensi & Rem", brand: "EBC Brakes", price: 890000, stock: "Tersedia", compatibility: "Touring / Dyna / Softail" },
  { id: "cat-21", sku: "BM-ACC-001", name: "La Pera Kickflip Pleated Seat Black", category: "Aksesoris", brand: "La Pera", price: 9600000, stock: "Tersedia", compatibility: "Softail / Dyna / Touring" },
  { id: "cat-22", sku: "BM-ACC-002", name: "Thrashin Supply 9.5\" Pullback Risers", category: "Aksesoris", brand: "Thrashin", price: 8300000, stock: "Tersedia", compatibility: "Club Style Build" },
  { id: "cat-23", sku: "BM-ACC-003", name: "Bung King Highway Crash Bar Kit", category: "Aksesoris", brand: "Bung King", price: 7600000, stock: "Tersedia", compatibility: "Softail M8 2018+" },
  { id: "cat-24", sku: "BM-ACC-004", name: "JW Speaker 8700 Evo 2 LED Headlight 7\"", category: "Aksesoris", brand: "JW Speaker", price: 6950000, stock: "Terbatas", compatibility: "Universal 7\" Bucket" },
  { id: "cat-25", sku: "BM-ACC-005", name: "Biltwell Whiskey Throttle Tube Dual Cable", category: "Aksesoris", brand: "Biltwell", price: 1850000, stock: "Tersedia", compatibility: "1\" Handlebar" },
  { id: "cat-26", sku: "BM-ACC-006", name: "Kuryakyn Heavy Industry Mirror Pair", category: "Aksesoris", brand: "Kuryakyn", price: 2450000, stock: "Tersedia", compatibility: "Universal Harley" },
  { id: "cat-27", sku: "BM-APP-001", name: "Baretta Motoart Skull Work Shirt Black", category: "Apparel", brand: "Baretta Originals", price: 485000, stock: "Tersedia", compatibility: "Size M / L / XL / XXL" },
  { id: "cat-28", sku: "BM-APP-002", name: "Baretta Garage Heavyweight Tee 280gsm", category: "Apparel", brand: "Baretta Originals", price: 295000, stock: "Tersedia", compatibility: "Size M / L / XL / XXL" },
  { id: "cat-29", sku: "BM-APP-003", name: "Baretta Motoart Cordura Riding Jacket", category: "Apparel", brand: "Baretta Originals", price: 1850000, stock: "Terbatas", compatibility: "Size M / L / XL" },
  { id: "cat-30", sku: "BM-APP-004", name: "Baretta Leather Riding Gloves Perforated", category: "Apparel", brand: "Baretta Originals", price: 645000, stock: "Tersedia", compatibility: "Size M / L / XL" },
  { id: "cat-31", sku: "BM-APP-005", name: "Baretta Sugar Skull Snapback Cap", category: "Apparel", brand: "Baretta Originals", price: 245000, stock: "Tersedia", compatibility: "All Size Adjustable" },
  { id: "cat-32", sku: "BM-APP-006", name: "Baretta Shop Apron Heavy Canvas Waxed", category: "Apparel", brand: "Baretta Originals", price: 590000, stock: "Pre-Order", compatibility: "All Size" },
];
