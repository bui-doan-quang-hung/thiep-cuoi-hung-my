/**
 * Nhận xác nhận tham dự từ thiệp cưới và ghi vào Google Sheet.
 * Cách cài: Google Sheet > Tiện ích mở rộng > Apps Script > dán toàn bộ file này > Lưu
 *          > Triển khai > Tùy chọn triển khai mới > Ứng dụng web
 *          (Thực thi với tư cách: Tôi, Người có quyền truy cập: Bất kỳ ai)
 * Sau đó copy URL dạng https://script.google.com/macros/s/.../exec vào js/config.js (rsvpEndpoint).
 */
var HEADERS = ["Thời gian", "Họ và tên", "Tham dự", "Số người", "Lời chúc", "Khách bên"];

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

function doGet() {
  return ContentService.createTextOutput("Thiệp cưới RSVP đang hoạt động");
}
