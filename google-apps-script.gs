/**
 * Google Apps Script สำหรับรับข้อมูลเช็กชื่อจากเว็บไซต์ AI Vibe Code (CS-204)
 * และบันทึกลง Google Sheet อัตโนมัติ
 *
 * วิธีติดตั้ง (ทำครั้งเดียว):
 * 1. เปิด Google Sheet: https://docs.google.com/spreadsheets/d/1c3O2mdt1PPdMo-ZJVdp8jqEhEkh22YyQ18wtar_mxSs/edit
 * 2. ไปที่เมนู Extensions (ส่วนขยาย) -> Apps Script
 * 3. ลบโค้ดเดิมออกทั้งหมด แล้ววางโค้ดไฟล์นี้ลงไป -> กด Save (บันทึก)
 * 4. กด Deploy (ทำให้ใช้งานได้) -> New deployment (การทำให้ใช้งานได้รายการใหม่)
 *    - Select type: Web app (เว็บแอป)
 *    - Execute as: Me (ฉัน)
 *    - Who has access: Anyone (ทุกคน)
 * 5. กด Deploy -> อนุญาตสิทธิ์ (Authorize) -> คัดลอก Web App URL (ลงท้ายด้วย /exec)
 * 6. นำ URL มาวางในช่องตั้งค่าบนหน้าเว็บ หรือส่งให้เพิ่มลงใน script.js ถาวร
 */

const SHEET_ID = "1c3O2mdt1PPdMo-ZJVdp8jqEhEkh22YyQ18wtar_mxSs";

function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheets()[0];

    // สร้างหัวตารางอัตโนมัติหากชีตยังว่าง
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["วันที่", "เวลา", "รหัสนักศึกษา", "ชื่อ-นามสกุล", "แหล่งที่มา"]);
    }

    let data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (_) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    const now = new Date();
    const tz = Session.getScriptTimeZone() || "Asia/Bangkok";
    const dateStr = data.date || Utilities.formatDate(now, tz, "yyyy-MM-dd");
    const timeStr = data.time || Utilities.formatDate(now, tz, "HH:mm:ss");
    const studentId = String(data.studentId || "").trim();
    const fullName = String(data.fullName || "").trim();
    const source = data.source || "AI Vibe Code Website";

    if (!studentId || !fullName) {
      return jsonResponse({ ok: false, error: "Missing studentId or fullName" });
    }

    sheet.appendRow([dateStr, timeStr, studentId, fullName, source]);

    return jsonResponse({
      ok: true,
      date: dateStr,
      time: timeStr,
      studentId: studentId,
      fullName: fullName
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doGet() {
  return jsonResponse({
    ok: true,
    service: "AI Vibe Code (CS-204) Attendance Logger",
    sheetId: SHEET_ID
  });
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
