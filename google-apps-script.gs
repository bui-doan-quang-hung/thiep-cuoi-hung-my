/**
 * Nhận xác nhận tham dự từ thiệp cưới và ghi vào Google Sheet.
 * Cách cài: Google Sheet > Tiện ích mở rộng > Apps Script > dán toàn bộ file này > Lưu
 *          > Triển khai > Tùy chọn triển khai mới > Ứng dụng web
 *          (Thực thi với tư cách: Tôi, Người có quyền truy cập: Bất kỳ ai)
 * Sau đó copy URL dạng https://script.google.com/macros/s/.../exec vào js/config.js (rsvpEndpoint).
 */
var HEADERS = ["Thời gian", "Họ và tên", "Tham dự", "Số người", "Lời chúc", "Khách bên", "Ẩn"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }
    var p = e.parameter || {};
    sheet.appendRow([
      Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss"),
      p.name || "",
      p.attend === "yes" ? "Có" : "Không",
      Number(p.count || 0),
      p.wish || "",
      p.side === "gai" ? "Nhà gái" : (p.side === "trai" ? "Nhà trai" : (p.side || ""))
    ]);
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}

/**
 * Trả danh sách lời chúc (mới nhất trước) để hiện trên thiệp.
 * Muốn ẩn một lời chúc: gõ "x" vào cột G (Ẩn) của dòng đó.
 */
function doGet() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var rows = sheet.getLastRow() > 1 ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 7).getDisplayValues() : [];
  var wishes = [];
  for (var i = rows.length - 1; i >= 0 && wishes.length < 200; i--) {
    var r = rows[i];
    if (!r[4] || String(r[6]).trim()) continue;
    wishes.push({ time: r[0], name: r[1], wish: r[4] });
  }
  return ContentService.createTextOutput(JSON.stringify({ wishes: wishes }))
    .setMimeType(ContentService.MimeType.JSON);
}
