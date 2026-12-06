/**
 * Google Apps Script Backend for श्रीक्षेत्र आनंदाश्रम आनंदवाडी — दत्त जयंती उत्सव
 * (Live Multi-Device Sync to Google Sheets / Excel)
 *
 * SETUP STEPS:
 * 1. Create a new Google Sheet (https://sheets.new)
 * 2. Open Extensions -> Apps Script
 * 3. Delete any existing code and paste this entire script
 * 4. Click Deploy -> New deployment -> Select type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and paste it into `GOOGLE_SHEET_WEBAPP_URL` inside `index.html`
 */

const SHEET_NAME = 'Entries';

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'ID',
      'प्रवाशाचे नाव (Name)',
      'शहर / गाव (City)',
      'इच्छुक सेवा (Seva)',
      'प्रकार (Trip Type)',
      'येण्याची तारीख (Arrival)',
      'परतीचा प्रवास (Return)',
      'कालावधी (Duration)',
      'नोंदणी वेळ (Submitted At)'
    ]);
    sheet.getRange(1, 1, 1, 9).setFontWeight('bold').setBackground('#FF9933').setFontColor('#000000');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const sheet = getOrCreateSheet();
  const values = sheet.getDataRange().getValues();
  const records = [];

  for (let i = values.length - 1; i >= 1; i--) {
    const row = values[i];
    if (!row[0] && !row[1]) continue;
    records.push({
      id: String(row[0] || ''),
      fullName: String(row[1] || ''),
      travelCity: String(row[2] || ''),
      sevaTask: String(row[3] || ''),
      tripType: String(row[4] || ''),
      arrivalDate: String(row[5] || ''),
      returnDate: String(row[6] || ''),
      duration: String(row[7] || ''),
      submittedAt: String(row[8] || '')
    });
  }

  return jsonResponse({ status: 'ok', records: records });
}

function doPost(e) {
  const sheet = getOrCreateSheet();
  const body = JSON.parse(e.postData.contents || '{}');
  const action = body.action || 'add';

  if (action === 'add' && body.entry) {
    const entry = body.entry;
    sheet.appendRow([
      entry.id || ('trv-' + Date.now()),
      entry.fullName || '',
      entry.travelCity || '',
      entry.sevaTask || '',
      entry.tripType || '',
      entry.arrivalDate || '',
      entry.returnDate || '',
      entry.duration || '',
      entry.submittedAt || new Date().toLocaleString('mr-IN')
    ]);
    return jsonResponse({ status: 'ok' });
  }

  if (action === 'delete' && body.id) {
    const values = sheet.getDataRange().getValues();
    for (let i = values.length - 1; i >= 1; i--) {
      if (String(values[i][0]) === String(body.id)) {
        sheet.deleteRow(i + 1);
        break;
      }
    }
    return jsonResponse({ status: 'ok' });
  }

  if (action === 'clear') {
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      sheet.deleteRows(2, lastRow - 1);
    }
    return jsonResponse({ status: 'ok' });
  }

  return jsonResponse({ status: 'error', message: 'Unknown action' });
}
