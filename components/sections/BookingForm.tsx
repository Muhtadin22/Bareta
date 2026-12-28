"use client";

import { Check, CheckCircle2, Copy, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { addBooking } from "@/lib/adminStore";
import { SITE_INFO } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/utils";

const SERVICE_OPTIONS = [
  "Servis Berkala & Tune-Up",
  "Upgrade Performa & Dyno Tuning",
  "Custom & Fabrikasi",
  "Restorasi & Rebuild",
  "Kelistrikan / Lainnya",
] as const;

const PHONE_REGEX = /^[0-9+\-\s()]{8,20}$/;

interface FormErrors {
  name?: string;
  phone?: string;
  bike?: string;
  dateTime?: string;
}

function sanitizeText(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").trim();
}

export function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bike, setBike] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [dateTime, setDateTime] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [lastMessage, setLastMessage] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const cleanName = sanitizeText(name);
    const cleanPhone = phone.trim();
    const cleanBike = sanitizeText(bike);

    if (cleanName.length < 2) next.name = "Nama lengkap minimal 2 karakter.";
    if (!PHONE_REGEX.test(cleanPhone) || cleanPhone.replace(/\D/g, "").length < 8) {
      next.phone = "Masukkan nomor WhatsApp yang valid (8–20 karakter).";
    }
    if (cleanBike.length < 3) next.bike = "Sebutkan tipe & tahun motor Harley Anda.";
    if (!dateTime.trim()) next.dateTime = "Pilih rencana tanggal & jam kedatangan.";
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const cleanName = sanitizeText(name);
    const cleanPhone = phone.trim();
    const cleanBike = sanitizeText(bike);
    const cleanNotes = sanitizeText(notes);

    const record = addBooking({
      name: cleanName,
      phone: cleanPhone,
      bike: cleanBike,
      service,
      dateTime,
      notes: cleanNotes,
    });

    // Kirim ke Google Sheets melalui API route (non-blocking agar WA tetap langsung terbuka)
    void fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(record),
      keepalive: true,
    }).catch(() => {
      // Tetap tersimpan di localStorage jika jaringan bermasalah
    });

    const message = [
      "Halo Baretta Motoart, saya ingin *booking servis via WhatsApp*:",
      `• Nama: ${cleanName}`,
      `• WhatsApp: ${cleanPhone}`,
      `• Motor: ${cleanBike}`,
      `• Layanan: ${service}`,
      `• Jadwal: ${dateTime}`,
      cleanNotes ? `• Catatan: ${cleanNotes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = buildWhatsAppUrl(SITE_INFO.phoneDigits, message);
    setLastMessage(message);
    setSubmittedUrl(url);
    setCopied(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    if (!lastMessage) return;
    try {
      await navigator.clipboard.writeText(lastMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const fieldBase =
    "h-[var(--control-h)] w-full rounded-[var(--radius-sm)] border bg-[var(--color-surface-elevated)] px-3.5 text-[var(--text-sm)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-sm)] md:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display-heading text-[28px] font-bold text-[var(--color-text)]">
          Booking Servis via WhatsApp
        </h2>
        <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border border-[var(--color-accent-wa)]/50 bg-[var(--color-bg-deep)] px-3 py-1 text-[11px] font-semibold text-[var(--color-accent-wa)]">
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
          Langsung ke Admin WA
        </span>
      </div>
      <p className="mt-1 text-[var(--text-sm)] text-[var(--color-text-muted)]">
        Isi data singkat di bawah ini; pesan reservasi akan otomatis disusun dan dikirim langsung ke WhatsApp resmi Baretta Motoart.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="bk-name" className="mb-1.5 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
            Nama Lengkap *
          </label>
          <input
            id="bk-name"
            type="text"
            maxLength={80}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Masukkan nama lengkap Anda..."
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "err-name" : undefined}
            className={`${fieldBase} ${errors.name ? "border-[var(--color-danger)]" : "border-[var(--color-border)]"}`}
          />
          {errors.name && (
            <p id="err-name" className="mt-1 text-[var(--text-xs)] text-[var(--color-danger)]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bk-phone" className="mb-1.5 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
            Nomor WhatsApp *
          </label>
          <input
            id="bk-phone"
            type="tel"
            maxLength={20}
            autoComplete="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Contoh: 081123456789"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "err-phone" : undefined}
            className={`${fieldBase} tabular-nums ${errors.phone ? "border-[var(--color-danger)]" : "border-[var(--color-border)]"}`}
          />
          {errors.phone && (
            <p id="err-phone" className="mt-1 text-[var(--text-xs)] text-[var(--color-danger)]">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bk-bike" className="mb-1.5 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
            Tipe &amp; Tahun Motor Harley *
          </label>
          <input
            id="bk-bike"
            type="text"
            maxLength={80}
            value={bike}
            onChange={(e) => setBike(e.target.value)}
            placeholder="Contoh: Sportster Forty-Eight 2019"
            aria-invalid={Boolean(errors.bike)}
            aria-describedby={errors.bike ? "err-bike" : undefined}
            className={`${fieldBase} ${errors.bike ? "border-[var(--color-danger)]" : "border-[var(--color-border)]"}`}
          />
          {errors.bike && (
            <p id="err-bike" className="mt-1 text-[var(--text-xs)] text-[var(--color-danger)]">
              {errors.bike}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="bk-service" className="mb-1.5 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
            Jenis Layanan / Keluhan
          </label>
          <select
            id="bk-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={`${fieldBase} border-[var(--color-border)]`}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[var(--color-surface)] text-[var(--color-text)]">
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="bk-date" className="mb-1.5 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
            Rencana Tanggal &amp; Jam Kedatangan *
          </label>
          <input
            id="bk-date"
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            aria-invalid={Boolean(errors.dateTime)}
            aria-describedby={errors.dateTime ? "err-date" : undefined}
            className={`${fieldBase} tabular-nums ${errors.dateTime ? "border-[var(--color-danger)]" : "border-[var(--color-border)]"}`}
          />
          {errors.dateTime && (
            <p id="err-date" className="mt-1 text-[var(--text-xs)] text-[var(--color-danger)]">
              {errors.dateTime}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="bk-notes" className="mb-1.5 block text-[var(--text-xs)] font-semibold text-[var(--color-text)]">
            Detail Keluhan / Catatan Tambahan
          </label>
          <textarea
            id="bk-notes"
            rows={4}
            maxLength={500}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tuliskan keluhan atau detail modifikasi yang Anda inginkan..."
            className="w-full rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-3.5 text-[var(--text-sm)] text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6">
        <Button type="submit" variant="whatsapp" size="lg" fullWidth>
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Booking Sekarang via WhatsApp
          <Send className="h-4 w-4" aria-hidden="true" />
        </Button>
        <p className="mt-2.5 flex items-center gap-1.5 text-[var(--text-xs)] text-[var(--color-text-muted)]">
          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-accent-wa)]" aria-hidden="true" />
          Data booking otomatis dikirim ke Google Sheets admin &amp; membuka WhatsApp admin (&lt; 15 menit).
        </p>
      </div>

      {submittedUrl && (
        <div
          role="status"
          className="mt-4 flex flex-col gap-3 rounded-[var(--radius-sm)] border border-[var(--color-accent-wa)]/50 bg-[var(--color-bg)] p-4 text-[var(--text-xs)] text-[var(--color-text)] sm:flex-row sm:items-center sm:justify-between"
        >
          <span>
            Pesan booking siap dikirim. Jika WhatsApp tidak terbuka otomatis,{" "}
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-primary)] underline"
            >
              klik di sini untuk membuka WA
            </a>
            .
          </span>
          <Button type="button" variant="secondary" size="sm" onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--color-accent-wa)]" aria-hidden="true" />
                Tersalin
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Salin Pesan
              </>
            )}
          </Button>
        </div>
      )}
    </form>
  );
}
