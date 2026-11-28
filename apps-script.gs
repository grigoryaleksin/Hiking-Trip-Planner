// Paste into Extensions > Apps Script of a Google Sheet, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone). Copy the web app URL into ENDPOINT in index.html.
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Submitted','Name','Trip types','Max travel hours','Theme ranking','Selected trips','Top match']);
  }
  sh.appendRow([d.submitted, d.name, d.tripTypes, d.maxHours, d.ranking, d.selected, d.topMatch]);
  return ContentService.createTextOutput('ok');
}
