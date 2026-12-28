import { SERVICES, SITE_INFO, type ServiceItem } from "@/lib/data";

export type BookingStatus = "Baru" | "Dikonfirmasi" | "Selesai" | "Batal";

export interface BookingRecord {
  id: string;
  name: string;
  phone: string;
  bike: string;
  service: string;
  dateTime: string;
  notes: string;
  status: BookingStatus;
  createdAt: string;
}

export interface SiteSettings {
  name: string;
  tagline: string;
  description: string;
  phoneDisplay: string;
  phoneDigits: string;
  hotlineDisplay: string;
  email: string;
  address: string;
  addressShort: string;
  hoursWeekday: string;
  hoursSunday: string;
  mapsUrl: string;
}

const KEYS = {
  bookings: "baretta_admin_bookings_v1",
  site: "baretta_admin_site_v1",
  services: "baretta_admin_services_v1",
  session: "baretta_admin_session_v1",
  pin: "baretta_admin_pin_v1",
} as const;

export const DEFAULT_ADMIN_PIN = "baretta2026";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  name: SITE_INFO.name,
  tagline: SITE_INFO.tagline,
  description: SITE_INFO.description,
  phoneDisplay: SITE_INFO.phoneDisplay,
  phoneDigits: SITE_INFO.phoneDigits,
  hotlineDisplay: SITE_INFO.hotlineDisplay,
  email: SITE_INFO.email,
  address: SITE_INFO.address,
  addressShort: SITE_INFO.addressShort,
  hoursWeekday: SITE_INFO.hoursWeekday,
  hoursSunday: SITE_INFO.hoursSunday,
  mapsUrl: SITE_INFO.mapsUrl,
};

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!canUseStorage()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika storage penuh / diblokir browser
  }
}

export function getBookings(): BookingRecord[] {
  const list = readJson<BookingRecord[]>(KEYS.bookings, []);
  return Array.isArray(list) ? list : [];
}

export function saveBookings(bookings: BookingRecord[]): void {
  writeJson(KEYS.bookings, bookings);
}

export function addBooking(
  input: Omit<BookingRecord, "id" | "status" | "createdAt"> & {
    status?: BookingStatus;
  }
): BookingRecord {
  const record: BookingRecord = {
    id: `BK-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 5)
      .toUpperCase()}`,
    name: input.name,
    phone: input.phone,
    bike: input.bike,
    service: input.service,
    dateTime: input.dateTime,
    notes: input.notes,
    status: input.status ?? "Baru",
    createdAt: new Date().toISOString(),
  };
  const current = getBookings();
  saveBookings([record, ...current]);
  return record;
}

export function updateBookingStatus(id: string, status: BookingStatus): BookingRecord[] {
  const next = getBookings().map((b) => (b.id === id ? { ...b, status } : b));
  saveBookings(next);
  return next;
}

export function deleteBooking(id: string): BookingRecord[] {
  const next = getBookings().filter((b) => b.id !== id);
  saveBookings(next);
  return next;
}

export function clearBookings(): void {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(KEYS.bookings);
}

export function getSiteSettings(): SiteSettings {
  const stored = readJson<Partial<SiteSettings>>(KEYS.site, {});
  return { ...DEFAULT_SITE_SETTINGS, ...stored };
}

export function saveSiteSettings(settings: SiteSettings): void {
  writeJson(KEYS.site, settings);
}

export function resetSiteSettings(): SiteSettings {
  if (canUseStorage()) {
    window.localStorage.removeItem(KEYS.site);
  }
  return { ...DEFAULT_SITE_SETTINGS };
}

export function getAdminServices(): ServiceItem[] {
  const stored = readJson<ServiceItem[] | null>(KEYS.services, null);
  if (Array.isArray(stored) && stored.length > 0) return stored;
  return SERVICES.map((s) => ({ ...s, bullets: [...s.bullets] }));
}

export function saveAdminServices(services: ServiceItem[]): void {
  writeJson(KEYS.services, services);
}

export function resetAdminServices(): ServiceItem[] {
  if (canUseStorage()) {
    window.localStorage.removeItem(KEYS.services);
  }
  return SERVICES.map((s) => ({ ...s, bullets: [...s.bullets] }));
}

export function getAdminPin(): string {
  if (!canUseStorage()) return DEFAULT_ADMIN_PIN;
  return window.localStorage.getItem(KEYS.pin) || DEFAULT_ADMIN_PIN;
}

export function setAdminPin(newPin: string): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(KEYS.pin, newPin.trim());
}

export function isAdminAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(KEYS.session) === "1";
  } catch {
    return false;
  }
}

export function loginAdmin(pin: string): boolean {
  if (pin.trim() === getAdminPin()) {
    try {
      window.sessionStorage.setItem(KEYS.session, "1");
    } catch {
      // Abaikan jika sessionStorage tidak tersedia
    }
    return true;
  }
  return false;
}

export function logoutAdmin(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(KEYS.session);
  } catch {
    // Abaikan
  }
}

export function exportBackupJson(): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      bookings: getBookings(),
      site: getSiteSettings(),
      services: getAdminServices(),
    },
    null,
    2
  );
}

export function importBackupJson(raw: string): {
  bookings: BookingRecord[];
  site: SiteSettings;
  services: ServiceItem[];
} {
  const parsed = JSON.parse(raw) as {
    bookings?: BookingRecord[];
    site?: Partial<SiteSettings>;
    services?: ServiceItem[];
  };
  if (Array.isArray(parsed.bookings)) saveBookings(parsed.bookings);
  if (parsed.site && typeof parsed.site === "object") {
    saveSiteSettings({ ...DEFAULT_SITE_SETTINGS, ...parsed.site });
  }
  if (Array.isArray(parsed.services) && parsed.services.length > 0) {
    saveAdminServices(parsed.services);
  }
  return {
    bookings: getBookings(),
    site: getSiteSettings(),
    services: getAdminServices(),
  };
}

export function bookingsToCsv(bookings: BookingRecord[]): string {
  const headers = [
    "ID",
    "Nama",
    "WhatsApp",
    "Motor",
    "Layanan",
    "Jadwal",
    "Catatan",
    "Status",
    "Waktu Masuk",
  ];
  const escape = (val: string) => `"${String(val ?? "").replace(/"/g, '""')}"`;
  const rows = bookings.map((b) =>
    [
      b.id,
      b.name,
      b.phone,
      b.bike,
      b.service,
      b.dateTime,
      b.notes,
      b.status,
      b.createdAt,
    ]
      .map(escape)
      .join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}
