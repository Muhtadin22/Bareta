import { NextResponse } from "next/server";
import type { BookingRecord, BookingStatus } from "@/lib/adminStore";

export const dynamic = "force-dynamic";

const ALLOWED_STATUS: BookingStatus[] = [
  "Baru",
  "Dikonfirmasi",
  "Selesai",
  "Batal",
];

function getWebhookUrl(): string {
  return (process.env.GOOGLE_SHEET_WEBHOOK_URL || "").trim();
}

export async function GET() {
  const url = getWebhookUrl();
  if (!url) {
    return NextResponse.json({
      ok: true,
      configured: false,
      bookings: [],
    });
  }

  try {
    const res = await fetch(`${url}?action=list`, {
      method: "GET",
      cache: "no-store",
    });
    if (!res.ok) {
      return NextResponse.json(
        { ok: false, configured: true, error: `Upstream HTTP ${res.status}` },
        { status: 502 }
      );
    }
    const data = (await res.json()) as {
      ok?: boolean;
      bookings?: BookingRecord[];
      error?: string;
    };
    if (!data.ok) {
      return NextResponse.json(
        { ok: false, configured: true, error: data.error || "Apps Script error" },
        { status: 502 }
      );
    }
    return NextResponse.json({
      ok: true,
      configured: true,
      bookings: Array.isArray(data.bookings) ? data.bookings : [],
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, configured: true, error: String(err) },
      { status: 502 }
    );
  }
}

export async function POST(request: Request) {
  const url = getWebhookUrl();
  let body: Partial<BookingRecord>;
  try {
    body = (await request.json()) as Partial<BookingRecord>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.name || !body.phone) {
    return NextResponse.json(
      { ok: false, error: "Nama dan nomor WA wajib diisi" },
      { status: 400 }
    );
  }

  if (!url) {
    return NextResponse.json({ ok: true, configured: false });
  }

  const booking: BookingRecord = {
    id:
      body.id ||
      `BK-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 5)
        .toUpperCase()}`,
    name: String(body.name).slice(0, 100).trim(),
    phone: String(body.phone).slice(0, 30).trim(),
    bike: String(body.bike || "-").slice(0, 100).trim(),
    service: String(body.service || "").slice(0, 100).trim(),
    dateTime: String(body.dateTime || "").slice(0, 40).trim(),
    notes: String(body.notes || "").slice(0, 500).trim(),
    status: ALLOWED_STATUS.includes(body.status as BookingStatus)
      ? (body.status as BookingStatus)
      : "Baru",
    createdAt: body.createdAt || new Date().toISOString(),
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "create", booking }),
      cache: "no-store",
    });
    if (!res.ok) {
      return NextResponse.json(
        { ok: false, configured: true, error: `Upstream HTTP ${res.status}` },
        { status: 502 }
      );
    }
    const data = (await res.json()) as { ok?: boolean; id?: string; error?: string };
    return NextResponse.json({
      ok: Boolean(data.ok),
      configured: true,
      id: data.id || booking.id,
      booking,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, configured: true, error: String(err) },
      { status: 502 }
    );
  }
}

export async function PATCH(request: Request) {
  const url = getWebhookUrl();
  let body: { id?: string; status?: BookingStatus };
  try {
    body = (await request.json()) as { id?: string; status?: BookingStatus };
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (!body.id || !body.status || !ALLOWED_STATUS.includes(body.status)) {
    return NextResponse.json(
      { ok: false, error: "ID dan status valid wajib diisi" },
      { status: 400 }
    );
  }

  if (!url) {
    return NextResponse.json({ ok: true, configured: false });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "updateStatus",
        id: body.id,
        status: body.status,
      }),
      cache: "no-store",
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    return NextResponse.json({
      ok: Boolean(data.ok),
      configured: true,
      error: data.error,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, configured: true, error: String(err) },
      { status: 502 }
    );
  }
}

export async function DELETE(request: Request) {
  const url = getWebhookUrl();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "ID wajib diisi" }, { status: 400 });
  }

  if (!url) {
    return NextResponse.json({ ok: true, configured: false });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "delete", id }),
      cache: "no-store",
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    return NextResponse.json({
      ok: Boolean(data.ok),
      configured: true,
      error: data.error,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, configured: true, error: String(err) },
      { status: 502 }
    );
  }
}
