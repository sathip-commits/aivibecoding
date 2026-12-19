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

    // กรณีบันทึกคำถามและคำตอบจาก Chatbot -> เก็บแยกชีต "Chatbot_Logs" ครบทั้งคำถามและคำตอบ
    if (data.action === "chatbot_log") {
      let chatSheet = ss.getSheetByName("Chatbot_Logs");
      if (!chatSheet) {
        chatSheet = ss.insertSheet("Chatbot_Logs");
      }
      if (chatSheet.getLastRow() === 0) {
        chatSheet.appendRow(["วันที่", "เวลา", "รหัสนักศึกษา", "ชื่อ-นามสกุล", "คำถาม", "คำตอบ"]);
      }
      const question = String(data.question || "").trim();
      const answer = String(data.answer || "").trim();
      chatSheet.appendRow([dateStr, timeStr, studentId || "GUEST-CHAT", fullName || "Chatbot Visitor", question, answer]);

      return jsonResponse({
        ok: true,
        type: "chatbot_log",
        date: dateStr,
        time: timeStr,
        question: question,
        answer: answer
      });
    }

    // กรณีบันทึก Activity Logfile ทุกกิจกรรมบนเว็บไซต์ -> เก็บแยกชีต "Activity_Logs"
    if (data.action === "activity_log") {
      let actSheet = ss.getSheetByName("Activity_Logs");
      if (!actSheet) {
        actSheet = ss.insertSheet("Activity_Logs");
      }
      if (actSheet.getLastRow() === 0) {
        actSheet.appendRow(["วันที่", "เวลา", "หน้าเว็บ", "ผู้ใช้งาน", "ประเภทกิจกรรม", "รายละเอียด"]);
      }
      actSheet.appendRow([
        dateStr,
        timeStr,
        String(data.page || "index.html"),
        String(data.user || "GUEST"),
        String(data.eventType || "action"),
        String(data.detail || "")
      ]);
      return jsonResponse({ ok: true, type: "activity_log" });
    }

    // AI Tutor Proxy — ค้นหา GEMINI_API_KEY อัตโนมัติจาก Script Properties หรือแท็บ "Config" ใน Google Sheet
    if (data.action === "tutor_ask") {
      const apiKey = getGeminiApiKeyAuto(ss);
      if (!apiKey) {
        return jsonResponse({
          ok: false,
          error: "ไม่พบ GEMINI_API_KEY (กรุณาใส่ใน Script Properties หรือสร้างแท็บ Config ใน Google Sheet ช่อง A1=GEMINI_API_KEY, B1=คีย์ของคุณ)"
        });
      }
      const allowedModels = ["gemini-flash-latest", "gemini-flash-lite-latest", "gemini-3-flash-preview", "gemini-pro-latest"];
      const model = allowedModels.indexOf(data.model) !== -1 ? data.model : "gemini-flash-latest";
      const contents = Array.isArray(data.contents) && data.contents.length
        ? data.contents
        : [{ role: "user", parts: [{ text: String(data.prompt || "") }] }];

      const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent?key=" + encodeURIComponent(apiKey);
      const payload = {
        systemInstruction: {
          parts: [{
            text: "You are 'Tutor', a friendly, knowledgeable AI tutor for university students. Answer clearly, accurately, and concisely in the same language the user writes (Thai or English). You can answer questions on any topic, including programming, AI Vibe Coding, science, study tips, and general knowledge."
          }]
        },
        contents: contents
      };

      const res = UrlFetchApp.fetch(endpoint, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify(payload),
        muteHttpExceptions: true
      });
      const code = res.getResponseCode();
      const bodyJson = JSON.parse(res.getContentText() || "{}");
      if (code < 200 || code >= 300) {
        return jsonResponse({
          ok: false,
          error: (bodyJson.error && bodyJson.error.message) || ("Gemini HTTP " + code)
        });
      }
      const parts = (bodyJson.candidates && bodyJson.candidates[0] && bodyJson.candidates[0].content && bodyJson.candidates[0].content.parts) || [];
      const replyText = parts.map(function (p) { return p.text || ""; }).join("").trim();
      return jsonResponse({ ok: true, reply: replyText || "ไม่สามารถสร้างคำตอบได้" });
    }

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

    if (action === "activity_list") {
      const ss = SpreadsheetApp.openById(SHEET_ID);
      const actSheet = ss.getSheetByName("Activity_Logs");
      if (!actSheet) {
        return jsonResponse({ ok: true, total: 0, rows: [] });
      }
      const values = actSheet.getDataRange().getValues();
      const tz = Session.getScriptTimeZone() || "Asia/Bangkok";
      const rows = [];
      for (let i = 1; i < values.length; i++) {
        const r = values[i];
        if (!r[4] && !r[5]) continue;
        const dateVal = r[0] instanceof Date ? Utilities.formatDate(r[0], tz, "yyyy-MM-dd") : String(r[0] || "");
        const timeVal = r[1] instanceof Date ? Utilities.formatDate(r[1], tz, "HH:mm:ss") : String(r[1] || "");
        rows.push({
          date: dateVal,
          time: timeVal,
          page: String(r[2] || ""),
          user: String(r[3] || ""),
          eventType: String(r[4] || ""),
          detail: String(r[5] || "")
        });
      }
      return jsonResponse({
        ok: true,
        sheetId: SHEET_ID,
        total: rows.length,
        rows: rows.reverse()
      });
    }

    if (action === "chatbot_list") {
      const ss = SpreadsheetApp.openById(SHEET_ID);
      const chatSheet = ss.getSheetByName("Chatbot_Logs");
      if (!chatSheet) {
        return jsonResponse({ ok: true, total: 0, rows: [] });
      }
      const values = chatSheet.getDataRange().getValues();
      const tz = Session.getScriptTimeZone() || "Asia/Bangkok";
      const rows = [];
      for (let i = 1; i < values.length; i++) {
        const r = values[i];
        if (!r[4] && !r[5]) continue;
        const dateVal = r[0] instanceof Date ? Utilities.formatDate(r[0], tz, "yyyy-MM-dd") : String(r[0] || "");
        const timeVal = r[1] instanceof Date ? Utilities.formatDate(r[1], tz, "HH:mm:ss") : String(r[1] || "");
        rows.push({
          date: dateVal,
          time: timeVal,
          studentId: String(r[2] || ""),
          fullName: String(r[3] || ""),
          question: String(r[4] || ""),
          answer: String(r[5] || "")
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

function getGeminiApiKeyAuto(ss) {
  // 1) ค้นหาจาก Script Properties ก่อน
  const propKey = (PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY") || "").trim();
  if (propKey) return propKey;

  // 2) ค้นหาอัตโนมัติจากแท็บ "Config" ใน Google Sheet (คอลัมน์ A = GEMINI_API_KEY, คอลัมน์ B = API Key)
  try {
    const cfgSheet = ss.getSheetByName("Config");
    if (cfgSheet && cfgSheet.getLastRow() > 0) {
      const rows = cfgSheet.getDataRange().getValues();
      for (let i = 0; i < rows.length; i++) {
        const k = String(rows[i][0] || "").trim();
        const v = String(rows[i][1] || "").trim();
        if (k === "GEMINI_API_KEY" && v) {
          PropertiesService.getScriptProperties().setProperty("GEMINI_API_KEY", v);
          return v;
        }
      }
    }
  } catch (_) {}

  return "";
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
