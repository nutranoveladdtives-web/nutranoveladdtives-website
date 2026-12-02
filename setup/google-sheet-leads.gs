/**
 * Nutranovel website leads -> Google Sheet
 *
 * Paste this into the sheet's Extensions > Apps Script editor, then
 * Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
 * The website's /api/lead function posts each catalogue / brochure lead here.
 *
 * Scientific-paper requests also carry `file` (e.g. /assets/docs/papers/….pdf): the paper is then
 * emailed to the visitor as a PDF attachment from the account that deploys this script.
 * The first deploy asks to allow "Send email as you" and "Connect to an external service".
 */
const SITE = 'https://nutranoveladdtives-website.vercel.app';  // change when the site moves to its own domain
const SHEET_NAME = 'Leads';
const HEADERS = ['Date', 'Name', 'Email', 'Phone', 'Company', 'Document', 'Page', 'Paper emailed'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }
    // A leading ' keeps values like "+91…" as text and stops formula injection
    const safe = v => (typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v || '');
    let sent = '';
    if (d.file && /^\/assets\/docs\/papers\/[a-z0-9-]+\.pdf$/.test(d.file)) {
      try {
        const pdf = UrlFetchApp.fetch(SITE + d.file).getBlob().setName(d.file.split('/').pop());
        MailApp.sendEmail({
          to: d.email,
          subject: 'Your requested paper from Nutranovel Additives',
          body: 'Dear ' + d.name + ',\n\nThank you for your interest in our research. Please find attached the full paper:\n\n' +
                d.document + '\n\nKind regards,\nNutranovel Additives Pvt. Ltd.',
          name: 'Nutranovel Additives',
          attachments: [pdf],
        });
        sent = 'Yes';
      } catch (err) { sent = 'Failed: ' + err.message; }
    }
    sh.appendRow([new Date(d.at || Date.now()), d.name, d.email, d.phone, d.company, d.document, d.page, sent].map(safe));
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
