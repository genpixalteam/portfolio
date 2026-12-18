/**
 * Google Apps Script Web App for Website Lead Submissions
 *
 * Setup instructions: See GOOGLE_SHEETS_SETUP.md in your project root.
 */

var SHEET_NAME = "Leads";

var HEADERS = [
  "Lead ID",
  "Submission Date & Time",
  "Full Name",
  "Work Email",
  "Company Name",
  "Service Required",
  "Project Description",
  "Lead Source / Page URL",
];

var DUPLICATE_WINDOW_SECONDS = 60;

/**
 * Health-check endpoint so opening the Web App URL in a browser confirms it is live.
 */
function doGet() {
  return jsonResponse({
    ok: true,
    status: "Lead capture endpoint is active.",
  });
}

/**
 * Handles POST requests from the website ContactSection form.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({
        ok: false,
        message: "Empty request body.",
      });
    }

    var payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (_err) {
      return jsonResponse({
        ok: false,
        message: "Invalid JSON payload.",
      });
    }

    // 1. Honeypot spam check
    if (payload.websiteTrap && String(payload.websiteTrap).trim() !== "") {
      return jsonResponse({
        ok: false,
        message: "Invalid submission.",
      });
    }

    // 2. Validate required fields
    var fullName = cleanInput(payload.fullName, 150);
    var workEmail = cleanInput(payload.workEmail, 200);
    var companyName = cleanInput(payload.companyName, 200);
    var serviceRequired = cleanInput(payload.serviceRequired, 150);
    var projectDescription = cleanInput(payload.projectDescription, 3000);
    var pageUrl = cleanInput(payload.pageUrl || payload.sourceUrl, 500);
    var submissionId = cleanInput(payload.submissionId, 100);

    var errors = {};
    if (fullName.length < 2) {
      errors.fullName = ["Please enter your full name."];
    }
    if (!isValidEmail(workEmail)) {
      errors.workEmail = ["Please enter a valid work email address."];
    }
    if (serviceRequired.length < 1) {
      errors.serviceRequired = ["Please select a service."];
    }
    if (projectDescription.length < 15) {
      errors.projectDescription = [
        "Please describe your project requirements (at least 15 characters).",
      ];
    }

    if (Object.keys(errors).length > 0) {
      return jsonResponse({
        ok: false,
        message: "Please check the highlighted fields.",
        errors: errors,
      });
    }

    // 3. Duplicate submission protection using ScriptCache
    var cache = CacheService.getScriptCache();
    var contentKey = "lead_hash_" + sha256Hex(workEmail.toLowerCase() + "|" + projectDescription);
    var idKey = submissionId ? "lead_id_" + sha256Hex(submissionId) : "";

    if (cache.get(contentKey) || (idKey && cache.get(idKey))) {
      return jsonResponse({
        ok: false,
        message: "This inquiry was already submitted. Please wait a moment before sending another.",
      });
    }

    // 4. Acquire script lock to prevent concurrent row overwrites
    lock.waitLock(10000);

    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) {
      return jsonResponse({
        ok: false,
        message:
          'Sheet tab "' +
          SHEET_NAME +
          '" was not found. Please check your Google Sheet tab name.',
      });
    }

    // Ensure header row exists if the sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    }

    // 5. Server-side timestamp and Lead ID
    var now = new Date();
    var timeZone = spreadsheet.getSpreadsheetTimeZone() || "UTC";
    var formattedTimestamp = Utilities.formatDate(
      now,
      timeZone,
      "yyyy-MM-dd HH:mm:ss z"
    );
    var leadId =
      "LD-" +
      Utilities.formatDate(now, timeZone, "yyyyMMdd-HHmmss") +
      "-" +
      Math.floor(1000 + Math.random() * 9000);

    // 6. Sanitize cells against formula injection and insert at top (row 2)
    var rowValues = [
      leadId,
      formattedTimestamp,
      sanitizeForSheet(fullName),
      sanitizeForSheet(workEmail),
      sanitizeForSheet(companyName),
      sanitizeForSheet(serviceRequired),
      sanitizeForSheet(projectDescription),
      sanitizeForSheet(pageUrl),
    ];
    sheet.insertRowAfter(1);
    sheet
      .getRange(2, 1, 1, rowValues.length)
      .setValues([rowValues])
      .setBackground(null)
      .setFontWeight("normal")
      .setFontColor("#000000");

    // Mark as recently submitted after successful write
    cache.put(contentKey, "1", DUPLICATE_WINDOW_SECONDS);
    if (idKey) {
      cache.put(idKey, "1", DUPLICATE_WINDOW_SECONDS);
    }

    return jsonResponse({
      ok: true,
      leadId: leadId,
      message: "Inquiry received. We will respond within one business day.",
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      message: "Server error while saving your inquiry. Please try again later.",
      detail: err && err.message ? String(err.message) : "Unknown error",
    });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function cleanInput(value, maxLength) {
  if (value === null || value === undefined) return "";
  return String(value).trim().slice(0, maxLength);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Prevents spreadsheet formula injection by prefixing values that start with
 * =, +, -, @, tab, or carriage return with a single quote.
 */
function sanitizeForSheet(value) {
  if (!value) return "";
  var str = String(value);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function sha256Hex(input) {
  var rawHash = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    input,
    Utilities.Charset.UTF_8
  );
  return rawHash
    .map(function (byte) {
      var v = byte < 0 ? byte + 256 : byte;
      var hex = v.toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    })
    .join("");
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
