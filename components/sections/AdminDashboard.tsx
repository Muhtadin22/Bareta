"use client";

import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  Info,
  KeyRound,
  Lock,
  LogOut,
  MessageCircle,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Settings,
  Trash2,
  Upload,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button, ButtonLink } from "@/components/ui/Button";
import {
  addBooking,
  bookingsToCsv,
  clearBookings,
  DEFAULT_ADMIN_PIN,
  deleteBooking,
  exportBackupJson,
  getAdminServices,
  getBookings,
  getSiteSettings,
  importBackupJson,
  isAdminAuthenticated,
  loginAdmin,
  logoutAdmin,
  resetAdminServices,
  resetSiteSettings,
  saveAdminServices,
  saveSiteSettings,
  setAdminPin,
  updateBookingStatus,
  type BookingRecord,
  type BookingStatus,
  type SiteSettings,
} from "@/lib/adminStore";
import type { ServiceItem } from "@/lib/data";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

type AdminTab = "bookings" | "site" | "services" | "settings";

const STATUS_OPTIONS: BookingStatus[] = ["Baru", "Dikonfirmasi", "Selesai", "Batal"];

const STATUS_STYLES: Record<BookingStatus, string> = {
  Baru: "border-[var(--color-primary)]/60 bg-[var(--color-primary)]/15 text-[var(--color-primary)]",
  Dikonfirmasi: "border-sky-500/50 bg-sky-500/15 text-sky-300",
  Selesai: "border-[var(--color-accent-wa)]/50 bg-[var(--color-accent-wa)]/15 text-[var(--color-accent-wa)]",
  Batal: "border-[var(--color-danger)]/50 bg-[var(--color-danger)]/15 text-[var(--color-danger)]",
};

const SERVICE_NAMES = [
  "Servis Berkala & Tune-Up",
  "Upgrade Performa & Dyno Tuning",
  "Custom & Fabrikasi",
  "Restorasi & Rebuild",
  "Kelistrikan / Lainnya",
];

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function normalizePhoneForWa(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  if (digits.startsWith("8")) return `62${digits}`;
  return digits;
}

function formatDateTime(isoOrLocal: string): string {
  if (!isoOrLocal) return "-";
  const d = new Date(isoOrLocal);
  if (Number.isNaN(d.getTime())) return isoOrLocal;
  return d.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AdminDashboard() {
  const [hydrated, setHydrated] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [tab, setTab] = useState<AdminTab>("bookings");
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [sheetConnected, setSheetConnected] = useState<boolean | null>(null);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [site, setSite] = useState<SiteSettings>(() => getSiteSettings());
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // Filter booking
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"Semua" | BookingStatus>("Semua");
  const [showAddForm, setShowAddForm] = useState(false);
  const [manualName, setManualName] = useState("");
  const [manualPhone, setManualPhone] = useState("");
  const [manualBike, setManualBike] = useState("");
  const [manualService, setManualService] = useState(SERVICE_NAMES[0]);
  const [manualDate, setManualDate] = useState("");
  const [manualNotes, setManualNotes] = useState("");

  // Settings PIN
  const [newPin, setNewPin] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchFromSheet = async (showNotice = false) => {
    setLoadingBookings(true);
    try {
      const res = await fetch("/api/bookings", { cache: "no-store" });
      const data = (await res.json()) as {
        ok?: boolean;
        configured?: boolean;
        bookings?: BookingRecord[];
        error?: string;
      };
      if (data.configured && data.ok && Array.isArray(data.bookings)) {
        setSheetConnected(true);
        setBookings(data.bookings);
        if (showNotice) notify("Data booking berhasil disinkronkan dari Google Sheets.");
      } else if (data.configured === false) {
        setSheetConnected(false);
        setBookings(getBookings());
        if (showNotice) notify("Google Sheets belum terhubung (env GOOGLE_SHEET_WEBHOOK_URL).");
      } else {
        setSheetConnected(false);
        if (showNotice) notify(`Gagal sinkron Google Sheets: ${data.error || "error"}`);
      }
    } catch {
      setSheetConnected(false);
      if (showNotice) notify("Gagal menghubungi server Google Sheets.");
    } finally {
      setLoadingBookings(false);
    }
  };

  useEffect(() => {
    setHydrated(true);
    const isAuth = isAdminAuthenticated();
    setAuthed(isAuth);
    setBookings(getBookings());
    setSite(getSiteSettings());
    setServices(getAdminServices());
    if (isAuth) {
      void fetchFromSheet(false);
    }
  }, []);

  // Sinkronisasi otomatis antar tab browser yang sama
  useEffect(() => {
    const onStorage = () => {
      setBookings(getBookings());
      setSite(getSiteSettings());
      setServices(getAdminServices());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (loginAdmin(pinInput)) {
      setAuthed(true);
      setPinInput("");
      setLoginError("");
      setBookings(getBookings());
      void fetchFromSheet(false);
    } else {
      setLoginError("Kode akses salah. Silakan coba lagi.");
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    setAuthed(false);
  };

  const handleAddManual = async (e: FormEvent) => {
    e.preventDefault();
    if (manualName.trim().length < 2 || manualPhone.trim().length < 6) {
      notify("Nama dan nomor WA wajib diisi.");
      return;
    }
    const record = addBooking({
      name: manualName.trim(),
      phone: manualPhone.trim(),
      bike: manualBike.trim() || "-",
      service: manualService,
      dateTime: manualDate || new Date().toISOString().slice(0, 16),
      notes: manualNotes.trim(),
    });
    setBookings((prev) => [record, ...prev]);
    setManualName("");
    setManualPhone("");
    setManualBike("");
    setManualDate("");
    setManualNotes("");
    setShowAddForm(false);

    if (sheetConnected) {
      try {
        await fetch("/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record),
        });
        notify("Booking disimpan ke Google Sheets.");
        return;
      } catch {
        notify("Tersimpan lokal, gagal kirim ke Google Sheets.");
        return;
      }
    }
    notify("Data booking berhasil ditambahkan (lokal).");
  };

  const handleStatusChange = async (id: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    updateBookingStatus(id, status);
    if (sheetConnected) {
      try {
        await fetch("/api/bookings", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, status }),
        });
      } catch {
        notify("Status gagal disinkron ke Google Sheets.");
        return;
      }
    }
    notify(`Status diperbarui ke "${status}".`);
  };

  const handleDeleteBooking = async (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    deleteBooking(id);
    if (sheetConnected) {
      try {
        await fetch(`/api/bookings?id=${encodeURIComponent(id)}`, {
          method: "DELETE",
        });
      } catch {
        notify("Gagal menghapus dari Google Sheets.");
        return;
      }
    }
    notify("Data booking dihapus.");
  };

  const handleSaveSite = (e: FormEvent) => {
    e.preventDefault();
    saveSiteSettings(site);
    notify("Pengaturan website disimpan di browser.");
  };

  const handleResetSite = () => {
    setSite(resetSiteSettings());
    notify("Pengaturan website dikembalikan ke default.");
  };

  const handleServiceChange = (
    idx: number,
    patch: Partial<ServiceItem>
  ) => {
    setServices((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  };

  const handleAddService = () => {
    setServices((prev) => [
      ...prev,
      {
        id: `layanan-${Date.now().toString(36)}`,
        title: "Layanan Baru",
        subtitleBadge: "Spesialis V-Twin",
        shortDescription: "Deskripsi singkat layanan baru.",
        fullDescription: "Deskripsi lengkap layanan baru.",
        ctaLabel: "Konsultasi Layanan",
        bullets: ["Poin layanan 1", "Poin layanan 2"],
        icon: "Wrench",
        image: "/images/service-maintenance.jpg",
      },
    ]);
  };

  const handleSaveServices = () => {
    saveAdminServices(services);
    notify("Daftar layanan berhasil disimpan.");
  };

  const handleResetServices = () => {
    setServices(resetAdminServices());
    notify("Daftar layanan dikembalikan ke default.");
  };

  const handleExportJson = () => {
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(
      `baretta-backup-${stamp}.json`,
      exportBackupJson(),
      "application/json"
    );
    notify("Backup JSON berhasil diunduh.");
  };

  const handleExportCsv = () => {
    const stamp = new Date().toISOString().slice(0, 10);
    downloadFile(
      `baretta-bookings-${stamp}.csv`,
      bookingsToCsv(bookings),
      "text/csv;charset=utf-8"
    );
    notify("File CSV berhasil diunduh.");
  };

  const handleImportJson = async (file: File) => {
    try {
      const text = await file.text();
      const restored = importBackupJson(text);
      setBookings(restored.bookings);
      setSite(restored.site);
      setServices(restored.services);
      notify("Backup JSON berhasil di-import.");
    } catch {
      notify("Gagal membaca file JSON backup.");
    }
  };

  const handleUpdatePin = (e: FormEvent) => {
    e.preventDefault();
    if (newPin.trim().length < 4) {
      notify("PIN baru minimal 4 karakter.");
      return;
    }
    setAdminPin(newPin);
    setNewPin("");
    notify("PIN akses admin berhasil diperbarui.");
  };

  const handleClearAllBookings = () => {
    if (!window.confirm("Yakin hapus semua data booking lokal?")) return;
    clearBookings();
    setBookings([]);
    notify("Semua data booking lokal telah dihapus.");
  };

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== "Semua" && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.bike.toLowerCase().includes(q) ||
        b.service.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q)
      );
    });
  }, [bookings, search, statusFilter]);

  const counts = useMemo(() => {
    const result = { total: bookings.length, Baru: 0, Dikonfirmasi: 0, Selesai: 0, Batal: 0 };
    for (const b of bookings) result[b.status] += 1;
    return result;
  }, [bookings]);

  const fieldCls =
    "h-[var(--control-h)] w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3.5 text-[var(--text-sm)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none";

  if (!hydrated) {
    return (
      <section className="min-h-[70vh] bg-[var(--color-bg)] py-20">
        <div className="mx-auto max-w-[1200px] px-4 text-center text-[var(--text-sm)] text-[var(--color-text-muted)]">
          Memuat panel admin...
        </div>
      </section>
    );
  }

  if (!authed) {
    return (
      <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[var(--color-bg)] px-4 py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 garage-grid-pattern opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, rgb(244 102 14 / 0.14), transparent 55%)",
          }}
        />
        <form
          onSubmit={handleLogin}
          className="relative z-10 w-full max-w-md rounded-[var(--radius-md)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-7 shadow-[var(--shadow-sm)]"
        >
          <div className="flex flex-col items-center text-center">
            <BrandLogo size="lg" showTagline={false} />
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--color-primary)]/40 bg-[var(--color-bg-deep)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-primary)]">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Panel Admin Internal
            </div>
            <h1 className="font-display-heading mt-3 text-[30px] font-extrabold text-[var(--color-text)]">
              Masuk Admin Baretta
            </h1>
            <p className="mt-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
              Kelola data booking customer dan konten website tanpa database.
            </p>
          </div>

          <div className="mt-6">
            <label
              htmlFor="admin-pin"
              className="mb-1.5 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]"
            >
              Kode Akses Admin
            </label>
            <div className="relative">
              <input
                id="admin-pin"
                type={showPin ? "text" : "password"}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Masukkan kode akses..."
                autoComplete="current-password"
                className={`${fieldCls} pr-11`}
              />
              <button
                type="button"
                onClick={() => setShowPin((v) => !v)}
                aria-label={showPin ? "Sembunyikan kode" : "Tampilkan kode"}
                className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[var(--radius-sm)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              >
                {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {loginError && (
              <p className="mt-1.5 text-[var(--text-xs)] text-[var(--color-danger)]">
                {loginError}
              </p>
            )}
          </div>

          <Button type="submit" size="lg" fullWidth className="mt-5">
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            Masuk ke Dashboard
          </Button>

          <p className="mt-4 rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-bg-deep)] p-3 text-[11px] leading-relaxed text-[var(--color-text-muted)]">
            Mode tanpa database (penyimpanan lokal browser / <code className="text-[var(--color-text)]">localStorage</code>). Kode default:{" "}
            <code className="font-semibold text-[var(--color-primary)]">{DEFAULT_ADMIN_PIN}</code>.
          </p>
        </form>
      </section>
    );
  }

  return (
    <section className="min-h-[80vh] bg-[var(--color-bg)] py-10 md:py-14">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[var(--text-xs)] font-semibold uppercase tracking-[0.08em] text-[var(--color-primary)]">
              Baretta Motoart • Admin Panel
            </p>
            <h1 className="font-display-heading mt-1 text-[32px] font-extrabold text-[var(--color-text)] md:text-[38px]">
              Dashboard Pengelolaan
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ButtonLink href="/" variant="secondary" size="sm">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Lihat Website
            </ButtonLink>
            <Button variant="secondary" size="sm" onClick={handleExportJson}>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Backup JSON
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Import JSON
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImportJson(file);
                e.target.value = "";
              }}
            />
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Keluar
            </Button>
          </div>
        </div>

        {/* Status Koneksi Google Sheets */}
        {sheetConnected ? (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--color-accent-wa)]/45 bg-[var(--color-accent-wa)]/10 p-4 text-[var(--text-xs)] text-[var(--color-text)]">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--color-accent-wa)]" aria-hidden="true" />
              <p>
                <strong>Google Sheets Terhubung:</strong> Semua booking dari HP/laptop customer otomatis masuk ke spreadsheet dan tampil di sini.
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void fetchFromSheet(true)}
              disabled={loadingBookings}
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", loadingBookings && "animate-spin")}
                aria-hidden="true"
              />
              Refresh
            </Button>
          </div>
        ) : (
          <div className="mt-5 flex flex-wrap items-start justify-between gap-3 rounded-[var(--radius-md)] border border-[var(--color-primary)]/40 bg-[var(--color-surface)] p-4 text-[var(--text-xs)] text-[var(--color-text-muted)]">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="text-[var(--color-text)]">Google Sheets Belum Terhubung:</strong>{" "}
                Pasang script dari <code className="text-[var(--color-text)]">docs/google-apps-script.gs</code> di Google Sheet Anda, lalu isi env var{" "}
                <code className="font-semibold text-[var(--color-primary)]">GOOGLE_SHEET_WEBHOOK_URL</code> di Vercel &amp; redeploy. Saat ini masih memakai fallback lokal browser.
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void fetchFromSheet(true)}
              disabled={loadingBookings}
            >
              <RefreshCw
                className={cn("h-3.5 w-3.5", loadingBookings && "animate-spin")}
                aria-hidden="true"
              />
              Cek Koneksi
            </Button>
          </div>
        )}

        {/* KPI Cards */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center justify-between text-[var(--color-text-muted)]">
              <span className="text-[var(--text-xs)] font-semibold uppercase tracking-[0.06em]">
                Total Booking
              </span>
              <ClipboardList className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            </div>
            <p className="font-display-heading mt-2 text-[34px] font-extrabold tabular-nums text-[var(--color-text)]">
              {counts.total}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center justify-between text-[var(--color-text-muted)]">
              <span className="text-[var(--text-xs)] font-semibold uppercase tracking-[0.06em]">
                Menunggu (Baru)
              </span>
              <Clock className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
            </div>
            <p className="font-display-heading mt-2 text-[34px] font-extrabold tabular-nums text-[var(--color-primary)]">
              {counts.Baru}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center justify-between text-[var(--color-text-muted)]">
              <span className="text-[var(--text-xs)] font-semibold uppercase tracking-[0.06em]">
                Dikonfirmasi
              </span>
              <CalendarCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
            </div>
            <p className="font-display-heading mt-2 text-[34px] font-extrabold tabular-nums text-sky-300">
              {counts.Dikonfirmasi}
            </p>
          </div>
          <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center justify-between text-[var(--color-text-muted)]">
              <span className="text-[var(--text-xs)] font-semibold uppercase tracking-[0.06em]">
                Selesai
              </span>
              <CheckCircle2 className="h-4 w-4 text-[var(--color-accent-wa)]" aria-hidden="true" />
            </div>
            <p className="font-display-heading mt-2 text-[34px] font-extrabold tabular-nums text-[var(--color-accent-wa)]">
              {counts.Selesai}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-[var(--color-border)] pb-3">
          {(
            [
              { id: "bookings", label: `Data Booking (${counts.total})`, icon: ClipboardList },
              { id: "site", label: "Kelola Info Website", icon: Globe },
              { id: "services", label: `Kelola Layanan (${services.length})`, icon: Wrench },
              { id: "settings", label: "Pengaturan", icon: Settings },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "inline-flex min-h-[40px] items-center gap-2 rounded-[var(--radius-pill)] border px-4 text-[var(--text-xs)] font-semibold uppercase tracking-[0.06em] transition-colors",
                  active
                    ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-on-primary)]"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)]"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Toast Feedback */}
        {toast && (
          <div
            role="status"
            className="mt-4 flex items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--color-accent-wa)]/50 bg-[var(--color-surface)] px-4 py-2.5 text-[var(--text-xs)] font-medium text-[var(--color-accent-wa)]"
          >
            <span>{toast}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Tutup notifikasi"
              className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* TAB 1: DATA BOOKING */}
        {tab === "bookings" && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="relative flex-1 md:max-w-sm">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nama, WA, motor, atau kode..."
                  className={`${fieldCls} pl-9`}
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  onClick={() => setShowAddForm((v) => !v)}
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Tambah Booking
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleExportCsv}
                  disabled={bookings.length === 0}
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Export CSV
                </Button>
              </div>
            </div>

            {/* Filter Status Pills */}
            <div className="flex flex-wrap gap-2">
              {(["Semua", ...STATUS_OPTIONS] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  className={cn(
                    "min-h-[34px] rounded-[var(--radius-pill)] border px-3.5 text-[var(--text-xs)] font-semibold transition-colors",
                    statusFilter === s
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Form Tambah Manual */}
            {showAddForm && (
              <form
                onSubmit={handleAddManual}
                className="rounded-[var(--radius-md)] border border-[var(--color-primary)]/45 bg-[var(--color-surface)] p-5"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="font-display-heading text-[22px] font-bold text-[var(--color-text)]">
                    Input Booking Manual
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    aria-label="Tutup form"
                    className="text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <input
                    required
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    placeholder="Nama customer *"
                    className={fieldCls}
                  />
                  <input
                    required
                    value={manualPhone}
                    onChange={(e) => setManualPhone(e.target.value)}
                    placeholder="No. WhatsApp *"
                    className={`${fieldCls} tabular-nums`}
                  />
                  <input
                    value={manualBike}
                    onChange={(e) => setManualBike(e.target.value)}
                    placeholder="Tipe & tahun motor"
                    className={fieldCls}
                  />
                  <select
                    value={manualService}
                    onChange={(e) => setManualService(e.target.value)}
                    className={fieldCls}
                  >
                    {SERVICE_NAMES.map((name) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="datetime-local"
                    value={manualDate}
                    onChange={(e) => setManualDate(e.target.value)}
                    className={`${fieldCls} tabular-nums`}
                  />
                  <input
                    value={manualNotes}
                    onChange={(e) => setManualNotes(e.target.value)}
                    placeholder="Catatan singkat"
                    className={fieldCls}
                  />
                </div>
                <div className="mt-4 flex justify-end gap-2">
                  <Button type="button" variant="secondary" size="sm" onClick={() => setShowAddForm(false)}>
                    Batal
                  </Button>
                  <Button type="submit" size="sm">
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    Simpan Booking
                  </Button>
                </div>
              </form>
            )}

            {/* Daftar Booking */}
            {filteredBookings.length === 0 ? (
              <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center">
                <ClipboardList className="mx-auto h-8 w-8 text-[var(--color-border-strong)]" />
                <p className="mt-3 text-[var(--text-sm)] font-semibold text-[var(--color-text)]">
                  Belum ada data booking
                </p>
                <p className="mt-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                  Data akan otomatis muncul saat form di halaman{" "}
                  <Link href="/kontak" className="text-[var(--color-primary)] underline">
                    /kontak
                  </Link>{" "}
                  dikirim, atau klik <strong>Tambah Booking</strong> untuk input manual.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredBookings.map((b) => {
                  const waReply = buildWhatsAppUrl(
                    normalizePhoneForWa(b.phone),
                    `Halo ${b.name}, kami dari Baretta Motoart ingin mengonfirmasi booking servis (${b.id}) untuk motor ${b.bike} - layanan ${b.service} pada ${formatDateTime(b.dateTime)}.`
                  );
                  return (
                    <article
                      key={b.id}
                      className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-border-strong)] md:p-5"
                    >
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[11px] font-semibold tabular-nums text-[var(--color-text-muted)]">
                              {b.id}
                            </span>
                            <span
                              className={cn(
                                "inline-flex rounded-[var(--radius-pill)] border px-2.5 py-0.5 text-[11px] font-semibold",
                                STATUS_STYLES[b.status]
                              )}
                            >
                              {b.status}
                            </span>
                            <span className="text-[11px] text-[var(--color-text-muted)]">
                              Masuk: {formatDateTime(b.createdAt)}
                            </span>
                          </div>
                          <h3 className="text-[var(--text-md)] font-bold text-[var(--color-text)]">
                            {b.name}{" "}
                            <span className="font-normal text-[var(--color-text-muted)] tabular-nums">
                              • {b.phone}
                            </span>
                          </h3>
                          <p className="text-[var(--text-xs)] text-[var(--color-text)]">
                            <strong className="text-[var(--color-primary)]">Motor:</strong> {b.bike} &nbsp;|&nbsp;{" "}
                            <strong className="text-[var(--color-primary)]">Layanan:</strong> {b.service} &nbsp;|&nbsp;{" "}
                            <strong className="text-[var(--color-primary)]">Jadwal:</strong>{" "}
                            <span className="tabular-nums">{formatDateTime(b.dateTime)}</span>
                          </p>
                          {b.notes && (
                            <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
                              Catatan: {b.notes}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                          <select
                            aria-label={`Status booking ${b.name}`}
                            value={b.status}
                            onChange={(e) =>
                              handleStatusChange(b.id, e.target.value as BookingStatus)
                            }
                            className="h-[36px] rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-[var(--color-surface-elevated)] px-2.5 text-[var(--text-xs)] font-semibold text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ButtonLink href={waReply} external variant="whatsapp" size="sm">
                            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            Balas WA
                          </ButtonLink>
                          <button
                            type="button"
                            onClick={() => handleDeleteBooking(b.id)}
                            aria-label={`Hapus booking ${b.name}`}
                            className="inline-flex h-[36px] w-[36px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-danger)] hover:text-[var(--color-danger)]"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: KELOLA INFO WEBSITE */}
        {tab === "site" && (
          <form
            onSubmit={handleSaveSite}
            className="mt-6 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 md:p-7"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display-heading text-[24px] font-bold text-[var(--color-text)]">
                  Informasi Umum Website
                </h2>
                <p className="text-[var(--text-xs)] text-[var(--color-text-muted)]">
                  Simpan draf konfigurasi kontak, alamat, dan jam operasional workshop secara lokal.
                </p>
              </div>
              <Button type="button" variant="secondary" size="sm" onClick={handleResetSite}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Default
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {(
                [
                  ["name", "Nama Workshop"],
                  ["tagline", "Tagline"],
                  ["phoneDisplay", "No. WA (Tampilan)"],
                  ["phoneDigits", "No. WA (Digits wa.me)"],
                  ["hotlineDisplay", "Telepon Workshop"],
                  ["email", "Email"],
                  ["hoursWeekday", "Jam Operasional (Senin–Sabtu)"],
                  ["hoursSunday", "Jam Operasional (Minggu)"],
                  ["addressShort", "Alamat Singkat"],
                  ["mapsUrl", "Link Google Maps"],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label className="mb-1.5 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
                    {label}
                  </label>
                  <input
                    value={site[key]}
                    onChange={(e) => setSite((prev) => ({ ...prev, [key]: e.target.value }))}
                    className={fieldCls}
                  />
                </div>
              ))}
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
                  Alamat Lengkap
                </label>
                <input
                  value={site.address}
                  onChange={(e) => setSite((prev) => ({ ...prev, address: e.target.value }))}
                  className={fieldCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
                  Deskripsi Website
                </label>
                <textarea
                  rows={3}
                  value={site.description}
                  onChange={(e) => setSite((prev) => ({ ...prev, description: e.target.value }))}
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-3.5 text-[var(--text-sm)] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <Button type="submit" size="md">
                <Save className="h-4 w-4" aria-hidden="true" />
                Simpan Info Website
              </Button>
            </div>
          </form>
        )}

        {/* TAB 3: KELOLA LAYANAN */}
        {tab === "services" && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display-heading text-[24px] font-bold text-[var(--color-text)]">
                Kelola Daftar Layanan
              </h2>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={handleResetServices}>
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset Default
                </Button>
                <Button variant="secondary" size="sm" onClick={handleAddService}>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Tambah Layanan
                </Button>
                <Button size="sm" onClick={handleSaveServices}>
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  Simpan Semua
                </Button>
              </div>
            </div>

            {services.map((svc, idx) => (
              <div
                key={svc.id}
                className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="text-[var(--text-xs)] font-semibold uppercase tracking-[0.06em] text-[var(--color-primary)]">
                    Layanan #{idx + 1} ({svc.id})
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      setServices((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--color-border)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-text-muted)] hover:border-[var(--color-danger)] hover:text-[var(--color-danger)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Hapus
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
                      Judul
                    </label>
                    <input
                      value={svc.title}
                      onChange={(e) => handleServiceChange(idx, { title: e.target.value })}
                      className={fieldCls}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
                      Badge
                    </label>
                    <input
                      value={svc.subtitleBadge}
                      onChange={(e) =>
                        handleServiceChange(idx, { subtitleBadge: e.target.value })
                      }
                      className={fieldCls}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
                      Deskripsi Singkat
                    </label>
                    <input
                      value={svc.shortDescription}
                      onChange={(e) =>
                        handleServiceChange(idx, { shortDescription: e.target.value })
                      }
                      className={fieldCls}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
                      Poin Layanan (1 baris per poin)
                    </label>
                    <textarea
                      rows={3}
                      value={svc.bullets.join("\n")}
                      onChange={(e) =>
                        handleServiceChange(idx, {
                          bullets: e.target.value.split("\n"),
                        })
                      }
                      className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-3 text-[var(--text-xs)] text-[var(--color-text)] focus:border-[var(--color-primary)] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: PENGATURAN */}
        {tab === "settings" && (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            <form
              onSubmit={handleUpdatePin}
              className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
            >
              <h2 className="font-display-heading text-[22px] font-bold text-[var(--color-text)]">
                Ubah Kode Akses Admin
              </h2>
              <p className="mt-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                Kode disimpan di browser ini (<code className="text-[var(--color-text)]">localStorage</code>).
              </p>
              <input
                type="password"
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                placeholder="Kode akses baru (min. 4 karakter)"
                className={`${fieldCls} mt-4`}
              />
              <Button type="submit" size="sm" className="mt-3">
                <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                Simpan Kode Baru
              </Button>
            </form>

            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <h2 className="font-display-heading text-[22px] font-bold text-[var(--color-text)]">
                Backup &amp; Bersihkan Data
              </h2>
              <p className="mt-1 text-[var(--text-xs)] text-[var(--color-text-muted)]">
                Unduh cadangan JSON sebelum mengganti perangkat atau membersihkan cache browser.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={handleExportJson}>
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download Backup JSON
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleClearAllBookings}
                  className="hover:border-[var(--color-danger)] hover:text-[var(--color-danger)]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Hapus Semua Booking
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
