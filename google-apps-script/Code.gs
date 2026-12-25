/**
 * ACQUISITION SYSTEM — Google Sheets booking endpoint
 *
 * Paste this file into the Apps Script project connected to the spreadsheet.
 * Set API_KEY to the same value as Vercel's GOOGLE_SCRIPT_API_KEY.
 */

const CONFIG = {
  SPREADSHEET_ID: "1lyvJGp7OHWcJ7S_KwDliePEfYqYIkkmRQYl4iufa-20",
  SHEET_GID: 0,
  TIMEZONE: "Africa/Casablanca",
  API_KEY: "REPLACE_WITH_THE_SAME_LONG_RANDOM_SECRET_AS_VERCEL"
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

    if (!CONFIG.API_KEY || CONFIG.API_KEY.indexOf("REPLACE_") === 0 ||
        data.apiKey !== CONFIG.API_KEY) {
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
    const sheet = spreadsheet.getSheets().filter(function (item) {
      return item.getSheetId() === CONFIG.SHEET_GID;
    })[0];

    if (!sheet) {
      throw new Error("Spreadsheet tab with GID " + CONFIG.SHEET_GID + " not found.");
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

function jsonOutput(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
