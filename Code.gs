// Google Apps Script: receives attendance from the web page and writes rows to the sheet.
// Columns: Timestamp | Name | Matric Number | Phone Number
var SHEET_NAME = 'Attendance';
var TZ = 'Asia/Kuala_Lumpur';

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var d = JSON.parse(e.postData.contents);
    var name = clean(d.name, 80);
    var matric = clean(d.matric, 30).toUpperCase().replace(/\s+/g, '');
    var phone = clean(d.phone, 20);
    if (name.length < 2 ||
        !/^[A-Z0-9][A-Z0-9\-\/.]{2,29}$/.test(matric) ||
        !/^\+?[0-9][0-9\-\s]{6,18}$/.test(phone)) {
      return out({ ok: false, error: 'invalid' });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.getRange('A:D').setNumberFormat('@');
      sh.appendRow(['Timestamp', 'Name', 'Matric Number', 'Phone Number']);
      sh.setFrozenRows(1);
    }

    var stamp = Utilities.formatDate(parseTs(d.ts), TZ, 'yyyy-MM-dd HH:mm:ss');
    var day = stamp.slice(0, 10);
    var last = sh.getLastRow();

    // Same matric number on the same day: update that row instead of adding a duplicate.
    if (last > 1) {
      var vals = sh.getRange(2, 1, last - 1, 3).getValues();
      for (var i = vals.length - 1; i >= 0; i--) {
        if (String(vals[i][2]).toUpperCase() === matric && String(vals[i][0]).slice(0, 10) === day) {
          sh.getRange(i + 2, 1, 1, 4).setNumberFormat('@').setValues([[stamp, name, matric, phone]]);
          return out({ ok: true, updated: true });
        }
      }
    }
    sh.getRange(last + 1, 1, 1, 4).setNumberFormat('@').setValues([[stamp, name, matric, phone]]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return out({ ok: true, service: 'attendance' }); }

function clean(v, max) { return String(v == null ? '' : v).trim().replace(/\s+/g, ' ').slice(0, max); }

// Use the phone's time if it is recent (for entries sent after being offline), otherwise the server time.
function parseTs(v) {
  var t = v ? new Date(v) : null, now = new Date();
  if (t && !isNaN(t) && t.getTime() <= now.getTime() + 5 * 60 * 1000 && now.getTime() - t.getTime() < 7 * 24 * 3600 * 1000) return t;
  return now;
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
