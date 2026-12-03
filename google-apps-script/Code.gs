/**
 * Vrindavan Properties — Google Apps Script Web App
 * Database: Google Sheets ("Vrindavan Properties – Customer Inquiries")
 * Email Delivery: Google Apps Script MailApp ONLY
 *
 * Required Script Properties (Project Settings -> Script Properties):
 * - SPREADSHEET_ID: Google Spreadsheet ID
 * - SHARED_SECRET:  Strong random string matching Vercel GOOGLE_APPS_SCRIPT_SECRET
 * - ADMIN_EMAIL:    Vrindavanproperties.co@gmail.com
 */

var SHEET_NAME = "Customer Inquiries";
var DEFAULT_ADMIN_EMAIL = "Vrindavanproperties.co@gmail.com";
var HEADERS = [
  "Inquiry ID",
  "Submission Date",
  "Inquiry Type",
  "Customer Name",
  "Phone Number",
  "Email Address",
  "Interest Type",
  "Property Type",
  "Property Location",
  "Property Area",
  "Budget / Selling Price",
  "Message",
  "Contact Preference",
  "Customer Email Status",
  "Admin Email Status",
  "Lead Status",
];

/**
 * Run this function manually once from the Apps Script editor after setting
 * SPREADSHEET_ID and SHARED_SECRET in Script Properties to authorize
 * SpreadsheetApp + MailApp permissions and initialize sheet headers.
 */
function setupVrindavanInquiries() {
  var props = PropertiesService.getScriptProperties();
  var spreadsheetId = props.getProperty("SPREADSHEET_ID");
  if (!spreadsheetId) {
    throw new Error(
      "Missing Script Property: SPREADSHEET_ID. Set it in Project Settings -> Script Properties."
    );
  }

  var ss = SpreadsheetApp.openById(spreadsheetId);
  var sheet = getOrCreateSheet_(ss);
  ensureHeaders_(sheet);

  var quota = MailApp.getRemainingDailyQuota();
  Logger.log(
    "Setup complete. Sheet ready: " +
      sheet.getName() +
      " | Remaining MailApp daily quota: " +
      quota
  );
}

function doGet() {
  return jsonResponse_({
    ok: true,
    service: "Vrindavan Properties Inquiry Endpoint",
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  var lockAcquired = false;

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({
        success: false,
        sheetSaved: false,
        message: "Empty request payload.",
      });
    }

    var body = JSON.parse(e.postData.contents);
    var props = PropertiesService.getScriptProperties();
    var expectedSecret = props.getProperty("SHARED_SECRET");
    var spreadsheetId = props.getProperty("SPREADSHEET_ID");
    var adminEmail = props.getProperty("ADMIN_EMAIL") || DEFAULT_ADMIN_EMAIL;

    if (!expectedSecret || !spreadsheetId) {
      return jsonResponse_({
        success: false,
        sheetSaved: false,
        message: "Inquiry service configuration is incomplete.",
      });
    }

    if (!body || body.secret !== expectedSecret) {
      return jsonResponse_({
        success: false,
        sheetSaved: false,
        message: "Unauthorized request.",
      });
    }

    var raw = body.inquiry || {};
    var inquiry = sanitizeInquiry_(raw);

    if (!inquiry.fullName || !inquiry.phoneNumber || !inquiry.emailAddress) {
      return jsonResponse_({
        success: false,
        sheetSaved: false,
        message: "Required inquiry fields are missing.",
      });
    }

    // Acquire script lock to protect concurrent row appends and dedup checks
    lock.waitLock(15000);
    lockAcquired = true;

    var cache = CacheService.getScriptCache();
    if (inquiry.clientRequestId) {
      var cachedInquiryId = cache.get("req_" + inquiry.clientRequestId);
      if (cachedInquiryId) {
        return jsonResponse_({
          success: true,
          duplicate: true,
          sheetSaved: true,
          inquiryId: cachedInquiryId,
          inquiryType: inquiry.inquiryType,
          customerEmailStatus: "Already processed",
          adminEmailStatus: "Already processed",
          message:
            "This inquiry was already recorded under reference " +
            cachedInquiryId +
            ".",
        });
      }
    }

    var ss = SpreadsheetApp.openById(spreadsheetId);
    var sheet = getOrCreateSheet_(ss);
    ensureHeaders_(sheet);

    // Secondary duplicate check across recent sheet rows within 2 minutes
    var recentDuplicateId = findRecentDuplicate_(sheet, inquiry);
    if (recentDuplicateId) {
      if (inquiry.clientRequestId) {
        cache.put("req_" + inquiry.clientRequestId, recentDuplicateId, 21600);
      }
      return jsonResponse_({
        success: true,
        duplicate: true,
        sheetSaved: true,
        inquiryId: recentDuplicateId,
        inquiryType: inquiry.inquiryType,
        customerEmailStatus: "Already processed",
        adminEmailStatus: "Already processed",
        message:
          "Your inquiry was already recorded under reference " +
          recentDuplicateId +
          ".",
      });
    }

    var now = new Date();
    var formattedDate = Utilities.formatDate(
      now,
      "Asia/Kolkata",
      "dd MMM yyyy, hh:mm a 'IST'"
    );
    var inquiryId = generateInquiryId_(now);

    // A. Save inquiry to Google Sheets FIRST with Pending email statuses
    var newRow = [
      inquiryId,
      formattedDate,
      inquiry.inquiryType,
      inquiry.fullName,
      inquiry.phoneNumber,
      inquiry.emailAddress,
      inquiry.interestType,
      inquiry.propertyType,
      inquiry.propertyLocation,
      inquiry.propertyArea || "-",
      inquiry.budgetOrPrice || "Not specified",
      inquiry.message || "-",
      inquiry.contactPreference,
      "Pending",
      "Pending",
      "New",
    ];

    sheet.appendRow(newRow);
    var savedRowIndex = sheet.getLastRow();
    SpreadsheetApp.flush();

    if (inquiry.clientRequestId) {
      cache.put("req_" + inquiry.clientRequestId, inquiryId, 21600);
    }

    // Release lock before external MailApp calls so other writes are not blocked
    lock.releaseLock();
    lockAcquired = false;

    // B & C. Send customer and admin emails independently and record actual statuses
    var customerEmailStatus = sendCustomerConfirmationEmail_(
      inquiry,
      inquiryId
    );
    var adminEmailStatus = sendAdminNotificationEmail_(
      inquiry,
      inquiryId,
      formattedDate,
      adminEmail
    );

    // Update email status columns (14 = Customer Email Status, 15 = Admin Email Status)
    try {
      lock.waitLock(10000);
      lockAcquired = true;
      sheet.getRange(savedRowIndex, 14).setValue(customerEmailStatus);
      sheet.getRange(savedRowIndex, 15).setValue(adminEmailStatus);
      SpreadsheetApp.flush();
    } finally {
      if (lockAcquired) {
        lock.releaseLock();
        lockAcquired = false;
      }
    }

    var publicMessage =
      customerEmailStatus === "Sent"
        ? "Your inquiry has been saved under reference " +
          inquiryId +
          " and a confirmation email has been sent to " +
          inquiry.emailAddress +
          "."
        : "Your inquiry has been saved under reference " +
          inquiryId +
          ". Confirmation email could not be delivered automatically right now, so please keep your reference ID or reach us on WhatsApp.";

    return jsonResponse_({
      success: true,
      sheetSaved: true,
      inquiryId: inquiryId,
      inquiryType: inquiry.inquiryType,
      customerEmailStatus: customerEmailStatus,
      adminEmailStatus: adminEmailStatus,
      message: publicMessage,
    });
  } catch (err) {
    // Never expose internal Apps Script traces or credentials to callers
    Logger.log("doPost error: " + err);
    return jsonResponse_({
      success: false,
      sheetSaved: false,
      message:
        "Unable to save inquiry at this moment. Please try again or contact us via WhatsApp.",
    });
  } finally {
    if (lockAcquired) {
      try {
        lock.releaseLock();
      } catch (_ignore) {}
    }
  }
}

function getOrCreateSheet_(ss) {
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    var firstSheet = ss.getSheets()[0];
    if (firstSheet && firstSheet.getLastRow() === 0) {
      firstSheet.setName(SHEET_NAME);
      sheet = firstSheet;
    } else {
      sheet = ss.insertSheet(SHEET_NAME);
    }
  }
  return sheet;
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight("bold");
    headerRange.setBackground("#193747");
    headerRange.setFontColor("#FFFFFF");
    sheet.setFrozenRows(1);
  }
}

function generateInquiryId_(dateObj) {
  var datePart = Utilities.formatDate(dateObj, "Asia/Kolkata", "yyyyMMdd");
  var randPart = Math.floor(1000 + Math.random() * 9000);
  return "VP-" + datePart + "-" + randPart;
}

function findRecentDuplicate_(sheet, inquiry) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return null;

  var startRow = Math.max(2, lastRow - 19);
  var numRows = lastRow - startRow + 1;
  var values = sheet.getRange(startRow, 1, numRows, 12).getValues();

  for (var i = values.length - 1; i >= 0; i--) {
    var row = values[i];
    var rowInquiryType = String(row[2] || "");
    var rowPhone = String(row[4] || "");
    var rowEmail = String(row[5] || "").toLowerCase();
    var rowLocation = String(row[8] || "").toLowerCase();
    var rowMessage = String(row[11] || "");

    if (
      rowInquiryType === inquiry.inquiryType &&
      rowPhone === inquiry.phoneNumber &&
      rowEmail === inquiry.emailAddress.toLowerCase() &&
      rowLocation === inquiry.propertyLocation.toLowerCase() &&
      rowMessage === (inquiry.message || "-")
    ) {
      // Only treat as duplicate if created recently (same day/hour check via ID date)
      var rowId = String(row[0] || "");
      var todayPrefix =
        "VP-" + Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMdd");
      if (rowId.indexOf(todayPrefix) === 0) {
        return rowId;
      }
    }
  }
  return null;
}

function sanitizeInquiry_(raw) {
  var inquiryType =
    raw.inquiryType === "List / Sell Your Property"
      ? "List / Sell Your Property"
      : "General Property Inquiry";

  return {
    inquiryType: inquiryType,
    fullName: cleanString_(raw.fullName, 120),
    phoneNumber: cleanString_(raw.phoneNumber, 30),
    emailAddress: cleanString_(raw.emailAddress, 160),
    interestType:
      inquiryType === "General Property Inquiry"
        ? cleanString_(raw.interestType, 40) || "Buy"
        : "Sell",
    propertyType: cleanString_(raw.propertyType, 80) || "Not specified",
    propertyLocation: cleanString_(raw.propertyLocation, 160) || "Vrindavan",
    propertyArea: cleanString_(raw.propertyArea, 80),
    budgetOrPrice: cleanString_(raw.budgetOrPrice, 80),
    message: cleanString_(raw.message, 2000),
    contactPreference: cleanString_(raw.contactPreference, 40) || "Phone Call",
    clientRequestId: cleanString_(raw.clientRequestId, 80),
  };
}

function cleanString_(value, maxLen) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

function escapeHtml_(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sendCustomerConfirmationEmail_(inquiry, inquiryId) {
  try {
    var quota = MailApp.getRemainingDailyQuota();
    if (quota < 1) {
      return "Skipped: MailApp daily quota exhausted";
    }

    var subject =
      "We Have Received Your Property Inquiry | Vrindavan Properties";

    var plainBody = [
      "Dear " + inquiry.fullName + ",",
      "",
      "Thank you for contacting Vrindavan Properties.",
      "",
      "We have successfully received your property inquiry.",
      "",
      "Our team will review your requirements and contact you regarding the next steps.",
      "",
      "Inquiry Reference: " + inquiryId,
      "Inquiry Type: " + inquiry.inquiryType,
      "Property Type: " + inquiry.propertyType,
      "Location: " + inquiry.propertyLocation,
      "",
      "For assistance:",
      "Phone: +91 9927744794",
      "WhatsApp: https://wa.me/919927744794",
      "",
      "Website:",
      "https://vrindavanproperties.co",
      "",
      "Regards,",
      "Satyam Shukla",
      "Owner – Vrindavan Properties",
      "",
      "Your Goal, Our Expertise.",
    ].join("\n");

    var htmlBody =
      '<div style="background-color:#F7F8FA;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;color:#17212B;">' +
      '<div style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E2E8F0;border-radius:6px;overflow:hidden;">' +
      '<div style="background-color:#193747;padding:24px 28px;border-bottom:3px solid #C6A46A;">' +
      '<p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#D7BC8D;font-weight:700;">VRINDAVAN PROPERTIES</p>' +
      '<h1 style="margin:8px 0 0 0;font-size:20px;line-height:1.3;color:#FFFFFF;font-weight:600;">We Have Received Your Property Inquiry</h1>' +
      "</div>" +
      '<div style="padding:28px;">' +
      '<p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;">Dear <strong>' +
      escapeHtml_(inquiry.fullName) +
      "</strong>,</p>" +
      '<p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;">Thank you for contacting Vrindavan Properties.</p>' +
      '<p style="margin:0 0 14px 0;font-size:15px;line-height:1.6;">We have successfully received your property inquiry.</p>' +
      '<p style="margin:0 0 22px 0;font-size:15px;line-height:1.6;">Our team will review your requirements and contact you regarding the next steps.</p>' +
      '<div style="background-color:#F7F8FA;border-left:3px solid #C6A46A;padding:16px 20px;border-radius:4px;margin-bottom:24px;">' +
      '<p style="margin:0 0 8px 0;font-size:13px;"><strong>Inquiry Reference:</strong> ' +
      escapeHtml_(inquiryId) +
      "</p>" +
      '<p style="margin:0 0 8px 0;font-size:13px;"><strong>Inquiry Type:</strong> ' +
      escapeHtml_(inquiry.inquiryType) +
      "</p>" +
      '<p style="margin:0 0 8px 0;font-size:13px;"><strong>Property Type:</strong> ' +
      escapeHtml_(inquiry.propertyType) +
      "</p>" +
      '<p style="margin:0;font-size:13px;"><strong>Location:</strong> ' +
      escapeHtml_(inquiry.propertyLocation) +
      "</p>" +
      "</div>" +
      '<p style="margin:0 0 8px 0;font-size:14px;font-weight:700;color:#193747;">For assistance:</p>' +
      '<p style="margin:0 0 4px 0;font-size:14px;">Phone: <a href="tel:+919927744794" style="color:#193747;font-weight:600;text-decoration:none;">+91 9927744794</a></p>' +
      '<p style="margin:0 0 16px 0;font-size:14px;">WhatsApp: <a href="https://wa.me/919927744794" style="color:#193747;font-weight:600;text-decoration:none;">https://wa.me/919927744794</a></p>' +
      '<p style="margin:0 0 22px 0;font-size:14px;">Website: <a href="https://vrindavanproperties.co" style="color:#193747;font-weight:600;text-decoration:none;">https://vrindavanproperties.co</a></p>' +
      '<p style="margin:0;font-size:14px;line-height:1.6;">Regards,<br><strong>Satyam Shukla</strong><br>Owner &ndash; Vrindavan Properties</p>' +
      '<p style="margin:12px 0 0 0;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#C6A46A;font-weight:700;">Your Goal, Our Expertise.</p>' +
      "</div>" +
      "</div>" +
      "</div>";

    MailApp.sendEmail({
      to: inquiry.emailAddress,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody,
      name: "Vrindavan Properties",
      replyTo: DEFAULT_ADMIN_EMAIL,
    });

    return "Sent";
  } catch (err) {
    Logger.log("Customer email error: " + err);
    return "Failed";
  }
}

function sendAdminNotificationEmail_(
  inquiry,
  inquiryId,
  formattedDate,
  adminEmail
) {
  try {
    var quota = MailApp.getRemainingDailyQuota();
    if (quota < 1) {
      return "Skipped: MailApp daily quota exhausted";
    }

    var isSell = inquiry.inquiryType === "List / Sell Your Property";
    var badgeColor = isSell ? "#9A6B2F" : "#193747";
    var badgeText = isSell
      ? "PROPERTY SELLING / LISTING INQUIRY"
      : "GENERAL PROPERTY INQUIRY";

    var subject =
      "New Property Inquiry Received \u2013 " +
      inquiry.fullName +
      " \u2013 " +
      inquiryId;

    var cleanDigits = inquiry.phoneNumber.replace(/\D/g, "");
    var waPhone =
      cleanDigits.length === 10 ? "91" + cleanDigits : cleanDigits;
    var whatsappCustomerUrl = waPhone
      ? "https://wa.me/" +
        waPhone +
        "?text=" +
        encodeURIComponent(
          "Hello " +
            inquiry.fullName +
            ", this is Vrindavan Properties regarding your inquiry (" +
            inquiryId +
            ")."
        )
      : "https://wa.me/919927744794";

    var plainBody = [
      badgeText,
      "Inquiry ID: " + inquiryId,
      "Inquiry Type: " + inquiry.inquiryType,
      "Customer Name: " + inquiry.fullName,
      "Phone: " + inquiry.phoneNumber,
      "Email: " + inquiry.emailAddress,
      "Interest Type: " + inquiry.interestType,
      "Property Type: " + inquiry.propertyType,
      "Location: " + inquiry.propertyLocation,
      "Area: " + (inquiry.propertyArea || "-"),
      "Budget / Selling Price: " + (inquiry.budgetOrPrice || "Not specified"),
      "Preferred Contact Method: " + inquiry.contactPreference,
      "Submission Date & Time: " + formattedDate,
      "Message: " + (inquiry.message || "-"),
    ].join("\n");

    var htmlBody =
      '<div style="background-color:#F7F8FA;padding:28px 16px;font-family:Arial,Helvetica,sans-serif;color:#17212B;">' +
      '<div style="max-width:640px;margin:0 auto;background-color:#FFFFFF;border:1px solid #CBD5E1;border-radius:6px;overflow:hidden;">' +
      '<div style="background-color:' +
      badgeColor +
      ';padding:22px 26px;border-bottom:3px solid #C6A46A;">' +
      '<p style="margin:0;font-size:11px;letter-spacing:1.8px;text-transform:uppercase;color:#FDE68A;font-weight:700;">' +
      badgeText +
      "</p>" +
      '<h1 style="margin:8px 0 0 0;font-size:20px;color:#FFFFFF;">' +
      escapeHtml_(inquiry.fullName) +
      " &mdash; " +
      escapeHtml_(inquiryId) +
      "</h1>" +
      "</div>" +
      '<div style="padding:24px 26px;">' +
      '<table style="width:100%;border-collapse:collapse;font-size:14px;">' +
      rowHtml_("Inquiry ID", inquiryId) +
      rowHtml_("Inquiry Type", inquiry.inquiryType) +
      rowHtml_("Customer Name", inquiry.fullName) +
      rowHtml_("Phone", inquiry.phoneNumber) +
      rowHtml_("Email", inquiry.emailAddress) +
      rowHtml_("Interest Mode", inquiry.interestType) +
      rowHtml_("Property Type", inquiry.propertyType) +
      rowHtml_("Location", inquiry.propertyLocation) +
      rowHtml_("Area / Size", inquiry.propertyArea || "-") +
      rowHtml_(
        isSell ? "Expected Selling Price" : "Budget",
        inquiry.budgetOrPrice || "Not specified"
      ) +
      rowHtml_("Preferred Contact Method", inquiry.contactPreference) +
      rowHtml_("Submission Date & Time", formattedDate) +
      rowHtml_("Message / Details", inquiry.message || "-") +
      "</table>" +
      '<div style="margin-top:24px;padding-top:18px;border-top:1px solid #E2E8F0;">' +
      '<a href="tel:' +
      escapeHtml_(inquiry.phoneNumber) +
      '" style="display:inline-block;background-color:#193747;color:#FFFFFF;text-decoration:none;padding:10px 18px;border-radius:4px;font-size:13px;font-weight:700;margin-right:10px;">Call Customer</a>' +
      '<a href="' +
      whatsappCustomerUrl +
      '" style="display:inline-block;background-color:#C6A46A;color:#112733;text-decoration:none;padding:10px 18px;border-radius:4px;font-size:13px;font-weight:700;">Message on WhatsApp</a>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>";

    MailApp.sendEmail({
      to: adminEmail,
      subject: subject,
      body: plainBody,
      htmlBody: htmlBody,
      name: "Vrindavan Properties Website",
      replyTo: inquiry.emailAddress,
    });

    return "Sent";
  } catch (err) {
    Logger.log("Admin email error: " + err);
    return "Failed";
  }
}

function rowHtml_(label, value) {
  return (
    '<tr>' +
    '<td style="padding:8px 10px;border-bottom:1px solid #F1F5F9;font-weight:700;color:#193747;width:38%;vertical-align:top;">' +
    escapeHtml_(label) +
    "</td>" +
    '<td style="padding:8px 10px;border-bottom:1px solid #F1F5F9;color:#334155;vertical-align:top;">' +
    escapeHtml_(value).replace(/\n/g, "<br>") +
    "</td>" +
    "</tr>"
  );
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
