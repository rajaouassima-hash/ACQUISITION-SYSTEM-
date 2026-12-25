/**
 * ACQUISITION SYSTEM — Google Sheets booking endpoint
 *
 * Paste this file into the Apps Script project connected to the spreadsheet.
 *
 * One-time setup after pasting this code:
 * 1. Project Settings (gear icon, left sidebar) > Script Properties >
 *    "Add script property" > name: API_KEY, value: the same long random
 *    secret you put in Vercel's GOOGLE_SCRIPT_API_KEY.
 *    (The key lives in Script Properties, not in this file, because this
 *    repo is public — never commit the real secret here.)
 * 2. Deploy > New deployment > type "Web app" > Execute as "Me" >
 *    Who has access "Anyone" > Deploy. Copy the URL ending in /exec into
 *    Vercel's GOOGLE_SCRIPT_URL.
 * 3. If you edit this file again later, Deploy > Manage deployments >
 *    Edit > "New version" > Deploy, or the live /exec URL keeps running
 *    the old code.
 */

const CONFIG = {
  SPREADSHEET_ID: "1lyvJGp7OHWcJ7S_KwDliePEfYqYIkkmRQYl4iufa-20",
  SHEET_GID: 0,
  TIMEZONE: "Africa/Casablanca"
};

const HEADERS = [
  "Booking ID", "Received At", "Full Name", "Email", "Phone",
  "Company", "Sector", "City", "Timeline", "Appointment Date",
  "Appointment Time", "Timezone", "Need", "Budget", "Message",
  "Consent", "Request Type", "Source", "Status"
];

function doGet() {
  return jsonOutput({
    success: true,
    message: "Acquisition System Google Sheets API is online."
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(20000);

    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("Empty request.");
    }

    const data = JSON.parse(e.postData.contents);

    const apiKey = PropertiesService.getScriptProperties().getProperty("API_KEY");
    if (!apiKey || data.apiKey !== apiKey) {
      throw new Error("Unauthorized request.");
    }

    const required = ["name", "email", "phone", "company", "sector",
      "city", "appointmentDate", "appointmentTime"];

    required.forEach(function (field) {
      if (!String(data[field] || "").trim()) {
        throw new Error("Missing required field: " + field);
      }
    });

    const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
    const sheet = getTargetSheet_(spreadsheet);

    if (!sheet) {
      throw new Error("The spreadsheet has no tabs.");
    }

    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
      sheet.setFrozenRows(1);
    }

    const bookingId = "AS-" + Utilities.getUuid().substring(0, 8).toUpperCase();
    const receivedAt = Utilities.formatDate(
      new Date(), CONFIG.TIMEZONE, "yyyy-MM-dd HH:mm:ss"
    );

    const values = [
      bookingId,
      receivedAt,
      data.name,
      data.email,
      data.phone,
      data.company,
      data.sector,
      data.city,
      data.timeline || "",
      data.appointmentDate,
      data.appointmentTime,
      data.timezone || CONFIG.TIMEZONE,
      data.need || "",
      data.budget || "",
      data.message || "",
      data.consent === true ? "Yes" : "No",
      data.requestType || "diagnostic",
      data.source || "Acquisition System Website",
      "New"
    ];

    const safeValues = values.map(function (value) {
      const cell = String(value == null ? "" : value);
      return /^[=+@-]/.test(cell) ? "'" + cell : cell;
    });

    sheet.appendRow(safeValues);
    SpreadsheetApp.flush();

    return jsonOutput({
      success: true,
      message: "Booking saved successfully.",
      bookingId: bookingId,
      row: sheet.getLastRow()
    });

  } catch (error) {
    console.error(error);
    return jsonOutput({
      success: false,
      message: error && error.message ? error.message : "Unable to save booking."
    });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function getTargetSheet_(spreadsheet) {
  const sheets = spreadsheet.getSheets();
  // Prefer an exact GID match when CONFIG.SHEET_GID is a real tab id.
  if (typeof CONFIG.SHEET_GID === "number") {
    const byGid = sheets.filter(function (s) {
      return s.getSheetId() === CONFIG.SHEET_GID;
    })[0];
    if (byGid) return byGid;
  }
  // Otherwise use the first tab — fine for a single-tab bookings sheet,
  // and avoids hard failures from a renamed tab or wrong GID.
  return sheets[0];
}

function jsonOutput(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
