// Daily Focus Cloud Sync (Google Apps Script)
// Paste this into Extensions -> Apps Script in your Google Sheet,
// then click Deploy -> New deployment -> Web app (Execute as: Me, Access: Anyone).

const SHEET_NAME = "_DailyFocusSync";
const CHUNK_SIZE = 40000;

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSyncSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.hideSheet();
  }
  return sheet;
}

function checkPin(pinParam) {
  const props = PropertiesService.getScriptProperties();
  const savedPin = props.getProperty("DAILY_FOCUS_PIN") || "";
  if (!savedPin) return true;
  return String(pinParam || "") === savedPin;
}

function doGet(e) {
  const pin = (e && e.parameter && e.parameter.pin) ? e.parameter.pin : "";
  if (!checkPin(pin)) {
    return jsonOut({ ok: false, error: "Wrong PIN" });
  }
  const sheet = getOrCreateSyncSheet();
  const lastRow = sheet.getLastRow();
  if (lastRow < 1) {
    return jsonOut({ ok: true, state: null });
  }
  const values = sheet.getRange(1, 1, lastRow, 1).getValues();
  const raw = values.map(r => r[0] || "").join("");
  if (!raw) {
    return jsonOut({ ok: true, state: null });
  }
  try {
    return jsonOut({ ok: true, state: JSON.parse(raw) });
  } catch (err) {
    return jsonOut({ ok: false, error: "Corrupted sync data" });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) ? e.postData.contents : "{}");
    const props = PropertiesService.getScriptProperties();
    const savedPin = props.getProperty("DAILY_FOCUS_PIN") || "";
    const incomingPin = String(body.pin || "");

    if (savedPin && incomingPin !== savedPin) {
      return jsonOut({ ok: false, error: "Wrong PIN" });
    }
    if (!savedPin && incomingPin) {
      props.setProperty("DAILY_FOCUS_PIN", incomingPin);
    }

    const raw = JSON.stringify(body.state || {});
    const chunks = [];
    for (let i = 0; i < raw.length; i += CHUNK_SIZE) {
      chunks.push([raw.slice(i, i + CHUNK_SIZE)]);
    }

    const sheet = getOrCreateSyncSheet();
    sheet.clearContents();
    if (chunks.length > 0) {
      sheet.getRange(1, 1, chunks.length, 1).setValues(chunks);
    }
    return jsonOut({ ok: true, savedAt: Date.now() });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
