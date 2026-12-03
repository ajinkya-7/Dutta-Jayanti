# दत्त जयंती उत्सव — Live Multi-Device Travel Registration

## Files Included
1. `index.html` — The Marathi frontend website with live cloud sync support.
2. `google-apps-script.gs` — Free Google Sheets backend script so submissions from ANY phone, computer, or location save live and appear immediately in your Admin Portal.

## How to Enable Live Entries Across All Devices (Free in 2 Minutes)
1. Open https://sheets.new to create a blank Google Sheet.
2. In the menu bar, click **Extensions → Apps Script**.
3. Delete any starter code in the editor, open `google-apps-script.gs` from this ZIP, and paste the entire code into the Apps Script editor.
4. Click **Deploy → New deployment**:
   - Click the gear icon next to *Select type* and choose **Web app**.
   - Set **Execute as** to **Me**.
   - Set **Who has access** to **Anyone**.
   - Click **Deploy** and authorize permissions when prompted.
5. Copy the generated **Web app URL** (it ends with `/exec`).
6. Open `index.html` in a text editor, find line:
   `const GOOGLE_SHEET_WEBAPP_URL = '';`
   and paste your URL inside the quotes:
   `const GOOGLE_SHEET_WEBAPP_URL = 'https://script.google.com/macros/s/YOUR_ID/exec';`
7. Upload `index.html` to Netlify Drop (https://app.netlify.com/drop) or GitHub Pages.

## Admin Portal Access
- Click **अॅडमिन** in the top-right header.
- Enter passcode: `Saffron@2026`
- Every entry submitted by visitors anywhere will appear automatically (and refreshes every 12 seconds or via **नोंदी रिफ्रेश करा**), with one-click **एक्सेल डाउनलोड करा (.xls)** export.
