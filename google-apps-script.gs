/**
 * Google Apps Script สำหรับระบบเช็กชื่อ & รายงานผล Admin — AI Vibe Code (CS-204)
 * Sheet ID: 1c3O2mdt1PPdMo-ZJVdp8jqEhEkh22YyQ18wtar_mxSs
 */

const SHEET_ID = "1c3O2mdt1PPdMo-ZJVdp8jqEhEkh22YyQ18wtar_mxSs";

function doPost(e) {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheets()[0];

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

    // หากเป็นการแจ้งเตือนครูที่ปรึกษาและมีอีเมลจริง สามารถส่งอีเมลอัตโนมัติได้
    if (data.action === "advisor_alert" && data.advisorEmail && data.message) {
      try {
        MailApp.sendEmail({
          to: String(data.advisorEmail),
          subject: "[AI Vibe Code] แจ้งเตือนนักเรียนขาดเรียน (" + dateStr + ")",
          body: String(data.message)
        });
      } catch (_) {
        // ข้ามหากยังไม่เปิดสิทธิ์ MailApp หรือเป็นอีเมลสมมติ
      }
    }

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

function doGet(e) {
  try {
    const action = (e && e.parameter && e.parameter.action) || "";
    if (action === "list") {
      const ss = SpreadsheetApp.openById(SHEET_ID);
      const sheet = ss.getSheets()[0];
      const values = sheet.getDataRange().getValues();
      const tz = Session.getScriptTimeZone() || "Asia/Bangkok";
      const rows = [];

      for (let i = 1; i < values.length; i++) {
        const r = values[i];
        if (!r[0] && !r[2]) continue;
        const dateVal = r[0] instanceof Date ? Utilities.formatDate(r[0], tz, "yyyy-MM-dd") : String(r[0] || "");
        const timeVal = r[1] instanceof Date ? Utilities.formatDate(r[1], tz, "HH:mm:ss") : String(r[1] || "");
        rows.push({
          date: dateVal,
          time: timeVal,
          studentId: String(r[2] || ""),
          fullName: String(r[3] || ""),
          source: String(r[4] || "")
        });
      }

      return jsonResponse({
        ok: true,
        sheetId: SHEET_ID,
        total: rows.length,
        rows: rows.reverse()
      });
    }

    return jsonResponse({
      ok: true,
      service: "AI Vibe Code (CS-204) Attendance Logger",
      sheetId: SHEET_ID
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
