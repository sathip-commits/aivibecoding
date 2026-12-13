/* =========================================================
   AI Vibe Code (CS-204) — Global Website Activity Logfile
   Records every user selection, click, and action across pages
   ========================================================= */

(function () {
  const LOG_STORAGE_KEY = "ai-vibe-activity-logfile";
  const MAX_LOCAL_LOGS = 500;
  const SHEET_ID = "1c3O2mdt1PPdMo-ZJVdp8jqEhEkh22YyQ18wtar_mxSs";
  const DEFAULT_GAS_URL =
    "https://script.google.com/macros/s/AKfycbweM59bOKrlV0RPZK_ecreCTC3GoKwfkbA2lFcYn1lxSrK1LkvBIjU4YD3OkAnSl5dcPQ/exec";

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function getPageName() {
    const path = window.location.pathname || "";
    const file = path.split("/").pop();
    return file || "index.html";
  }

  function getCurrentUserLabel() {
    const sid = (localStorage.getItem("ai-vibe-last-student-id") || "").trim();
    const name = (localStorage.getItem("ai-vibe-last-full-name") || "").trim();
    if (sid && name) return `${sid} ${name}`;
    if (sid) return sid;
    if (name) return name;
    return "GUEST";
  }

  function loadLogs() {
    try {
      const parsed = JSON.parse(localStorage.getItem(LOG_STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function sendToSheet(entry) {
    const gasUrl = (localStorage.getItem("ai-vibe-gas-url") || DEFAULT_GAS_URL || "").trim();
    if (!gasUrl) return;
    fetch(gasUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "activity_log",
        sheetId: SHEET_ID,
        date: entry.date,
        time: entry.time,
        page: entry.page,
        user: entry.user,
        eventType: entry.eventType,
        detail: entry.detail
      })
    }).catch(() => {});
  }

  function logActivity(eventType, detail, syncToSheet = true) {
    const now = new Date();
    const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const entry = {
      timestamp: `${date} ${time}`,
      date,
      time,
      page: getPageName(),
      user: getCurrentUserLabel(),
      eventType: String(eventType || "action"),
      detail: String(detail || "").replace(/\s+/g, " ").trim().slice(0, 220)
    };

    const logs = loadLogs();
    logs.unshift(entry);
    try {
      localStorage.setItem(LOG_STORAGE_KEY, JSON.stringify(logs.slice(0, MAX_LOCAL_LOGS)));
    } catch (_) {
      // Ignore quota errors
    }

    if (syncToSheet) {
      sendToSheet(entry);
    }

    window.dispatchEvent(new CustomEvent("ai-vibe-activity-logged", { detail: entry }));
    return entry;
  }

  function formatAsLogFileText(logs) {
    return logs
      .map((e) => `[${e.date} ${e.time}] [${e.page}] [${e.user}] [${e.eventType}] ${e.detail}`)
      .join("\n");
  }

  // Expose global API
  window.ActivityLogger = {
    log: logActivity,
    getLogs: loadLogs,
    formatText: formatAsLogFileText,
    clear: function () {
      localStorage.removeItem(LOG_STORAGE_KEY);
    }
  };

  // Auto-attach global delegated listeners once DOM is ready
  document.addEventListener("DOMContentLoaded", () => {
    logActivity("page_view", `เปิดหน้า ${getPageName()}${window.location.hash || ""}`);

    // Track clicks on buttons, links, tabs, options, accordions
    document.addEventListener("click", (e) => {
      const target = e.target.closest("button, a, summary");
      if (!target) return;

      const id = target.id || "";
      const cls = target.className || "";
      const label = (target.textContent || target.getAttribute("aria-label") || "").replace(/\s+/g, " ").trim();

      if (target.matches(".nav-link")) {
        logActivity("nav_click", `เลือกเมนู: ${label} (${target.getAttribute("href") || ""})`);
      } else if (target.matches(".template-option")) {
        logActivity("template_select", `เปลี่ยน Template: ${target.getAttribute("data-template-value") || label}`);
      } else if (id === "themeToggle") {
        setTimeout(() => {
          const theme = document.documentElement.getAttribute("data-theme") || "dark";
          logActivity("theme_toggle", `สลับโหมดสีเป็น: ${theme}`);
        }, 30);
      } else if (id === "langToggle") {
        setTimeout(() => {
          const lang = document.documentElement.getAttribute("lang") || "th";
          logActivity("lang_toggle", `สลับภาษาเป็น: ${lang.toUpperCase()}`);
        }, 30);
      } else if (id === "fontDecBtn" || id === "fontIncBtn" || id === "fontResetBtn") {
        setTimeout(() => {
          const fs = document.documentElement.style.fontSize || "100%";
          logActivity("font_size", `ปรับขนาดตัวอักษรเป็น: ${fs}`);
        }, 30);
      } else if (target.matches(".filter-tab")) {
        logActivity("showcase_filter", `กรองโปรเจกต์หมวด: ${label}`);
      } else if (target.matches(".accordion-header")) {
        logActivity("accordion_toggle", `เปิด/ปิดหัวข้อ: ${label.slice(0, 80)}`);
      } else if (target.matches(".quiz-option-btn")) {
        logActivity("quiz_select", `เลือกคำตอบแบบทดสอบ: ${label.slice(0, 80)}`);
      } else if (id === "quizSubmitBtn") {
        logActivity("quiz_submit", "กดส่งคำตอบแบบทดสอบ 10 ข้อ");
      } else if (id === "chatbotToggle") {
        logActivity("chatbot_toggle", "เปิด/ปิดหน้าต่าง Chatbot");
      } else if (target.matches(".quick-chip")) {
        logActivity("chatbot_quick_reply", `กดคำถามด่วน Chatbot: ${label}`);
      } else if (id === "qrExpandBox" || id === "qrOpenModalBtn") {
        logActivity("qr_open", "เปิดดู QR Code ขยายเต็มจอ");
      } else if (id === "qrCopyUrlBtn" || id === "qrModalCopyBtn") {
        logActivity("qr_copy_url", "คัดลอกลิงก์เว็บไซต์จาก QR Code");
      } else if (id === "copyPromptBtn" || target.matches(".copy-mini")) {
        logActivity("copy_action", `กดปุ่ม: ${label}`);
      } else if (id === "checkAllBtn" || id === "uncheckAllBtn" || id === "saveToSheetBtn" || id === "sendAdvisorAlertBtn" || id === "exportRoomCsvBtn" || id === "exportCsvBtn" || id === "exportChatQaCsvBtn" || id === "exportActivityLogBtn" || id === "exportActivityCsvBtn") {
        logActivity("button_action", `กดปุ่ม: ${label}`);
      } else if (target.tagName === "A" && target.getAttribute("href")) {
        logActivity("link_click", `คลิกลิงก์: ${label || target.getAttribute("href")} -> ${target.getAttribute("href")}`);
      } else if (cls.includes("btn")) {
        logActivity("button_click", `กดปุ่ม: ${label}`);
      }
    });

    // Track changes on select dropdowns, checkboxes, and date inputs
    document.addEventListener("change", (e) => {
      const el = e.target;
      if (!el) return;

      if (el.tagName === "SELECT") {
        const selectedText = el.options[el.selectedIndex] ? el.options[el.selectedIndex].text : el.value;
        logActivity("select_change", `เลือก [${el.id || "dropdown"}]: ${selectedText}`);
      } else if (el.type === "checkbox") {
        const parentText = (el.closest("label, tr")?.textContent || el.value || "").replace(/\s+/g, " ").trim().slice(0, 70);
        logActivity("checkbox_toggle", `${el.checked ? "ติ๊กเลือก" : "ยกเลิกติ๊ก"}: ${parentText}`);
      } else if (el.type === "date") {
        logActivity("date_select", `เลือกวันที่ [${el.id || "date"}]: ${el.value}`);
      }
    });

    // Track form submissions
    document.addEventListener("submit", (e) => {
      const form = e.target;
      if (!form || form.tagName !== "FORM") return;
      logActivity("form_submit", `ส่งฟอร์ม: ${form.id || "form"}`);
    });
  });
})();
