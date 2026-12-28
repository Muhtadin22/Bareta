/**
 * Google Apps Script untuk Baretta Motoart Booking Inbox
 *
 * Cara pasang:
 * 1. Buat Google Sheet baru (mis. "Baretta Motoart Bookings").
 * 2. Klik menu: Extensions -> Apps Script.
 * 3. Hapus semua kode bawaan, lalu paste seluruh kode file ini.
 * 4. Klik Save (ikon disket).
 * 5. Klik Deploy -> New deployment -> pilih type "Web app":
 *    - Description: Baretta Bookings API
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Klik Deploy -> salin "Web app URL" (berakhiran /exec).
 * 7. Tambahkan ke Vercel -> Project Settings -> Environment Variables:
 *    - Name : GOOGLE_SHEET_WEBHOOK_URL
 *    - Value: (paste Web app URL tadi)
 * 8. Redeploy project di Vercel.
 */

const SHEET_NAME = "Bookings";
const HEADERS = [
  "id",
  "name",
  "phone",
  "bike",
  "service",
  "dateTime",
  "notes",
  "status",
  "createdAt",
];

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return sheet;
}

function jsonOutput(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function listBookings() {
  const sheet = getSheet();
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];

  const values = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  return values
    .filter((row) => row[0] !== "")
    .map((row) => {
      const obj = {};
      HEADERS.forEach((key, idx) => {
        const val = row[idx];
        obj[key] = val instanceof Date ? val.toISOString() : String(val ?? "");
      });
      return obj;
    })
    .reverse(); // Terbaru di atas
}

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || "list";
    if (action === "list") {
      return jsonOutput({ ok: true, bookings: listBookings() });
    }
    return jsonOutput({ ok: false, error: "Unknown action" });
  } catch (err) {
    return jsonOutput({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    const body = JSON.parse(raw);
    const action = body.action || "create";
    const sheet = getSheet();

    if (action === "create") {
      const b = body.booking || body;
      const row = [
        b.id || "BK-" + Date.now().toString(36).toUpperCase(),
        String(b.name || "").trim(),
        String(b.phone || "").trim(),
        String(b.bike || "-").trim(),
        String(b.service || "").trim(),
        String(b.dateTime || "").trim(),
        String(b.notes || "").trim(),
        String(b.status || "Baru").trim(),
        b.createdAt || new Date().toISOString(),
      ];
      sheet.appendRow(row);
      return jsonOutput({ ok: true, id: row[0] });
    }

    if (action === "updateStatus") {
      const id = String(body.id || "");
      const status = String(body.status || "Baru");
      const lastRow = sheet.getLastRow();
      if (lastRow <= 1) return jsonOutput({ ok: false, error: "Empty sheet" });

      const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === id) {
          sheet.getRange(i + 2, 8).setValue(status); // kolom H = status
          return jsonOutput({ ok: true, id, status });
        }
      }
      return jsonOutput({ ok: false, error: "Booking not found" });
    }

    if (action === "delete") {
      const id = String(body.id || "");
      const lastRow = sheet.getLastRow();
      if (lastRow <= 1) return jsonOutput({ ok: false, error: "Empty sheet" });

      const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
      for (let i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === id) {
          sheet.deleteRow(i + 2);
          return jsonOutput({ ok: true, id });
        }
      }
      return jsonOutput({ ok: false, error: "Booking not found" });
    }

    return jsonOutput({ ok: false, error: "Unknown action" });
  } catch (err) {
    return jsonOutput({ ok: false, error: String(err) });
  }
}
