/**
 * Nutranovel website leads -> Google Sheet
 *
 * Standalone Apps Script project "Nutranovel Website Leads" in nutranoveladdtives@gmail.com, writing to
 * the Google Sheet "Nutranovel Website Leads" (SHEET_ID below) in the same account.
 * Deployed as Web app (Execute as: Me, Who has access: Anyone); its URL is LEAD_WEBHOOK_URL in Vercel.
 * The website's /api/lead function posts each catalogue / brochure lead here.
 *
 * Paper requests, and catalogue / brochure requests that have a PDF (lib/brochures.js), carry `file`
 * (/assets/docs/…pdf): that PDF is emailed to the visitor from the account that deploys this script.
 * The first deploy asks to allow "Send email as you" and "Connect to an external service".
 *
 * Every lead (catalogue, brochure, paper, newsletter) is also emailed to NOTIFY_TO, with
 * Reply-To set to the visitor. After editing, use Deploy > Manage deployments > Edit >
 * Version: New version, so the existing web-app URL (LEAD_WEBHOOK_URL in Vercel) keeps working.
 */
const SITE = 'https://www.nutranovel.com';
const NOTIFY_TO = 'sales@nutranovel.com';  // every website lead is emailed here
const SHEET_ID = '1hGQ5GRBfHx03wuG6U9JWDm0FA4wuJv68wTyzZ_zGjng';  // Nutranovel Website Leads
const SHEET_NAME = 'Leads';
const HEADERS = ['Date', 'Name', 'Email', 'Phone', 'Company', 'Document', 'Page', 'Paper emailed'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    }
    // A leading ' keeps values like "+91…" as text and stops formula injection
    const safe = v => (typeof v === 'string' && /^[=+\-@]/.test(v) ? "'" + v : v || '');
    let sent = '';
    if (d.file && /^\/assets\/docs\/(papers\/|brochures\/)?[a-z0-9-]+\.pdf$/.test(d.file)) {
      try {
        const pdf = UrlFetchApp.fetch(SITE + d.file).getBlob().setName(d.file.split('/').pop());
        const paper = d.file.indexOf('/papers/') !== -1;
        MailApp.sendEmail({
          to: d.email,
          subject: paper ? 'Your requested paper from Nutranovel Additives' : 'Your ' + d.document + ' from Nutranovel Additives',
          body: 'Dear ' + d.name + ',\n\n' +
                (paper ? 'Thank you for your interest in our research. Please find attached the full paper:\n\n' + d.document
                       : 'Thank you for your interest in Nutranovel Additives. Please find attached the ' + d.document + '.') +
                '\n\nFor product or technical queries, simply reply to this email or write to ' + NOTIFY_TO + '.' +
                '\n\nKind regards,\nNutranovel Additives Pvt. Ltd.',
          replyTo: NOTIFY_TO,
          name: 'Nutranovel Additives',
          attachments: [pdf],
        });
        sent = 'Yes';
      } catch (err) { sent = 'Failed: ' + err.message; }
    }
    sh.appendRow([new Date(d.at || Date.now()), d.name, d.email, d.phone, d.company, d.document, d.page, sent].map(safe));
    // Notify the sales inbox of every lead; Reply goes straight to the visitor
    try {
      MailApp.sendEmail({
        to: NOTIFY_TO,
        replyTo: d.email,
        name: 'Nutranovel Website',
        subject: 'Website lead: ' + (d.document || 'Enquiry') + ' (' + d.name + ')',
        body: 'New lead from the Nutranovel website\n\n' +
              'Name:     ' + (d.name || '') + '\n' +
              'Email:    ' + (d.email || '') + '\n' +
              'Phone:    ' + (d.phone || '') + '\n' +
              'Company:  ' + (d.company || '') + '\n' +
              'Request:  ' + (d.document || '') + '\n' +
              'Page:     ' + SITE + (d.page || '') + '\n' +
              'Paper emailed: ' + (sent || '-') + '\n' +
              'Time:     ' + (d.at || new Date().toISOString()) + '\n',
      });
    } catch (err) { console.error('notify failed: ' + err.message); }
    return ContentService.createTextOutput(JSON.stringify({ ok: true, sent: sent === 'Yes' })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
