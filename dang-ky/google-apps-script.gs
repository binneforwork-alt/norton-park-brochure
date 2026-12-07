/**
 * Norton Park – nhận đăng ký tham quan căn hộ mẫu vào Google Sheet.
 * Cách dùng: mở Google Sheet > Tiện ích mở rộng > Apps Script > dán toàn bộ file này > Lưu
 * > Triển khai > Tùy chọn triển khai mới > Loại: Ứng dụng web
 *   - Thực thi dưới dạng: Tôi
 *   - Người có quyền truy cập: Bất kỳ ai
 * > Triển khai > cấp quyền > sao chép URL kết thúc bằng /exec.
 */
const SHEET_NAME = 'Đăng ký';
const HEADERS = ['Thời gian gửi', 'Họ tên', 'SĐT / WeChat', 'Căn hộ quan tâm', 'Người giới thiệu',
                 'Loại lịch', 'Ngày xem', 'Giờ xem', 'Ghi chú', 'Ngôn ngữ', 'Trang', 'Thiết bị'];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#5B4A42').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  return sh;
}

// Chặn công thức bị chèn qua form (=, +, -, @)
function clean_(v) {
  v = String(v || '').slice(0, 500);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return out_({ ok: true }); // bot
    const sh = getSheet_();
    sh.appendRow([
      Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss'),
      clean_(p.name), clean_(p.contact), clean_(p.unit), clean_(p.referrer),
      clean_(p.slotType), clean_(p.visitDate), clean_(p.visitTime), clean_(p.note),
      clean_(p.lang), clean_(p.page), clean_(p.userAgent)
    ]);
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return out_({ ok: true, msg: 'Norton Park form endpoint đang hoạt động' });
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
