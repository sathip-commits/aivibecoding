/* =========================================================
   AI Vibe Code (CS-204) — Admin Registration Report Dashboard
   ========================================================= */

const ADMIN_SHEET_ID = "1c3O2mdt1PPdMo-ZJVdp8jqEhEkh22YyQ18wtar_mxSs";
const ADMIN_DEFAULT_GAS_URL =
  "https://script.google.com/macros/s/AKfycbweM59bOKrlV0RPZK_ecreCTC3GoKwfkbA2lFcYn1lxSrK1LkvBIjU4YD3OkAnSl5dcPQ/exec";
const ADMIN_PASSCODE = "admin204";
const ADMIN_SESSION_KEY = "ai-vibe-admin-auth";

let allRecords = [];
let filteredRecords = [];
let chatQaRecords = [];
let activityLogRecords = [];

document.addEventListener("DOMContentLoaded", () => {
  initAdminAuth();
  initAdminControls();
});

function initAdminAuth() {
  const loginSection = document.getElementById("adminLoginSection");
  const dashSection = document.getElementById("adminDashboardSection");
  const logoutBtn = document.getElementById("adminLogoutBtn");
  const loginForm = document.getElementById("adminLoginForm");
  const passInput = document.getElementById("adminPassInput");
  const errEl = document.getElementById("adminLoginError");

  function showDashboard() {
    loginSection.style.display = "none";
    dashSection.style.display = "block";
    logoutBtn.style.display = "inline-flex";
    fetchRegistrationReport();
    fetchChatbotQaReport();
    fetchActivityLogReport();
  }

  function showLogin() {
    loginSection.style.display = "flex";
    dashSection.style.display = "none";
    logoutBtn.style.display = "none";
  }

  if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "1") {
    showDashboard();
  } else {
    showLogin();
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = (passInput.value || "").trim();
    if (val === ADMIN_PASSCODE) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      errEl.textContent = "";
      passInput.value = "";
      showDashboard();
    } else {
      errEl.textContent = "รหัสผ่านไม่ถูกต้อง (ค่าเริ่มต้นคือ admin204)";
    }
  });

  logoutBtn.addEventListener("click", () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    showLogin();
  });
}

function initAdminControls() {
  const refreshBtn = document.getElementById("refreshReportBtn");
  const exportBtn = document.getElementById("exportCsvBtn");
  const printBtn = document.getElementById("printReportBtn");
  const searchInput = document.getElementById("adminSearchInput");
  const dateFilter = document.getElementById("adminDateFilter");

  if (refreshBtn) refreshBtn.addEventListener("click", () => {
    fetchRegistrationReport();
    fetchChatbotQaReport();
    fetchActivityLogReport();
  });
  if (exportBtn) exportBtn.addEventListener("click", exportFilteredCsv);
  const exportChatBtn = document.getElementById("exportChatQaCsvBtn");
  if (exportChatBtn) exportChatBtn.addEventListener("click", exportChatQaCsv);

  const exportActLogBtn = document.getElementById("exportActivityLogBtn");
  const exportActCsvBtn = document.getElementById("exportActivityCsvBtn");
  const clearActBtn = document.getElementById("clearActivityLogBtn");
  const actSearch = document.getElementById("activitySearchInput");
  const actType = document.getElementById("activityTypeFilter");
  if (exportActLogBtn) exportActLogBtn.addEventListener("click", exportActivityLogFile);
  if (exportActCsvBtn) exportActCsvBtn.addEventListener("click", exportActivityCsvFile);
  if (clearActBtn) {
    clearActBtn.addEventListener("click", () => {
      if (window.ActivityLogger) window.ActivityLogger.clear();
      fetchActivityLogReport();
      showToast("ล้าง Activity Log ในเครื่องแล้ว");
    });
  }
  if (actSearch) actSearch.addEventListener("input", renderActivityLogTable);
  if (actType) actType.addEventListener("change", renderActivityLogTable);
  if (printBtn) printBtn.addEventListener("click", () => window.print());
  if (searchInput) searchInput.addEventListener("input", applyFiltersAndRender);
  if (dateFilter) dateFilter.addEventListener("change", applyFiltersAndRender);
}

function getGasUrl() {
  return (localStorage.getItem("ai-vibe-gas-url") || ADMIN_DEFAULT_GAS_URL).trim();
}

async function fetchRegistrationReport() {
  const sourceInfo = document.getElementById("adminSourceInfo");
  const sourceBadge = document.getElementById("kpiSourceBadge");
  sourceInfo.textContent = "กำลังดึงข้อมูลล่าสุดจาก Google Sheet...";

  // 1) Try Apps Script ?action=list
  const gasUrl = getGasUrl();
  if (gasUrl) {
    try {
      const sep = gasUrl.includes("?") ? "&" : "?";
      const res = await fetch(`${gasUrl}${sep}action=list`);
      if (res.ok) {
        const json = await res.json();
        if (json && json.ok && Array.isArray(json.rows)) {
          allRecords = json.rows;
          sourceInfo.textContent = `เชื่อมต่อข้อมูลสดจาก Google Sheet สำเร็จ (${allRecords.length} รายการ)`;
          sourceBadge.textContent = "Google Apps Script (Live)";
          onRecordsLoaded();
          return;
        }
      }
    } catch (_) {
      // Fallback to GViz
    }
  }

  // 2) Fallback: Try Google Sheets public GViz JSON
  try {
    const gvizUrl = `https://docs.google.com/spreadsheets/d/${ADMIN_SHEET_ID}/gviz/tq?tqx=out:json`;
    const res = await fetch(gvizUrl);
    if (res.ok) {
      const text = await res.text();
      const match = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]+)\);?/);
      if (match) {
        const data = JSON.parse(match[1]);
        const rows = (data.table && data.table.rows) || [];
        allRecords = rows
          .map((r) => {
            const c = r.c || [];
            return {
              date: (c[0] && (c[0].f || c[0].v)) ? String(c[0].f || c[0].v) : "",
              time: (c[1] && (c[1].f || c[1].v)) ? String(c[1].f || c[1].v) : "",
              studentId: (c[2] && c[2].v != null) ? String(c[2].v) : "",
              fullName: (c[3] && c[3].v != null) ? String(c[3].v) : "",
              source: (c[4] && c[4].v != null) ? String(c[4].v) : "Google Sheet"
            };
          })
          .filter((r) => r.studentId || r.fullName)
          .reverse();

        sourceInfo.textContent = `ดึงข้อมูลจาก Google Sheet (GViz) สำเร็จ (${allRecords.length} รายการ)`;
        sourceBadge.textContent = "Google Sheet (Live)";
        onRecordsLoaded();
        return;
      }
    }
  } catch (_) {
    // Fallback to localStorage
  }

  // 3) Fallback: Local browser check-in log
  try {
    const localLogs = JSON.parse(localStorage.getItem("ai-vibe-checkin-log") || "[]");
    allRecords = Array.isArray(localLogs)
      ? localLogs.map((r) => ({
          date: r.date || "",
          time: r.time || "",
          studentId: r.studentId || "",
          fullName: r.fullName || "-",
          source: r.synced ? "Synced (Local Cache)" : "Local Only"
        }))
      : [];
  } catch (_) {
    allRecords = [];
  }

  sourceInfo.textContent =
    "กำลังแสดงข้อมูลจากเบราว์เซอร์นี้ (อัปเดต google-apps-script.gs เวอร์ชันใหม่ใน Google Sheet เพื่อดึงข้อมูลรวมทุกคนแบบสด)";
  sourceBadge.textContent = "Local Cache";
  onRecordsLoaded();
}

function onRecordsLoaded() {
  populateDateFilter();
  updateKpis();
  renderDailyChart();
  applyFiltersAndRender();
}

function getTodayStr() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function updateKpis() {
  const todayStr = getTodayStr();
  const todayCount = allRecords.filter((r) => String(r.date).startsWith(todayStr)).length;
  const uniqueIds = new Set(allRecords.map((r) => String(r.studentId).trim()).filter(Boolean));
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");

  document.getElementById("kpiTotal").textContent = allRecords.length;
  document.getElementById("kpiToday").textContent = todayCount;
  document.getElementById("kpiTodayDate").textContent = `วันที่ ${todayStr}`;
  document.getElementById("kpiUnique").textContent = uniqueIds.size;
  document.getElementById("kpiUpdated").textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
}

function populateDateFilter() {
  const select = document.getElementById("adminDateFilter");
  if (!select) return;
  const currentVal = select.value;
  const dates = Array.from(new Set(allRecords.map((r) => r.date).filter(Boolean))).sort().reverse();
  select.innerHTML = '<option value="all">ทุกวันที่</option>';
  dates.forEach((d) => {
    const opt = document.createElement("option");
    opt.value = d;
    opt.textContent = d;
    select.appendChild(opt);
  });
  if (dates.includes(currentVal)) select.value = currentVal;
}

function renderDailyChart() {
  const wrap = document.getElementById("dailyChartList");
  if (!wrap) return;
  wrap.innerHTML = "";

  const counts = {};
  allRecords.forEach((r) => {
    const key = r.date || "ไม่ระบุวันที่";
    counts[key] = (counts[key] || 0) + 1;
  });

  const entries = Object.entries(counts).sort((a, b) => b[0].localeCompare(a[0])).slice(0, 7);
  if (!entries.length) {
    wrap.innerHTML = '<p class="section-desc" style="font-size:0.88rem;">ยังไม่มีข้อมูลการลงทะเบียน</p>';
    return;
  }

  const maxCount = Math.max(...entries.map((e) => e[1]), 1);
  entries.forEach(([date, count]) => {
    const pct = Math.round((count / maxCount) * 100);
    const row = document.createElement("div");
    row.className = "grade-row";
    row.innerHTML = `
      <div class="grade-label">
        <span>${escapeHtml(date)}</span>
        <strong>${count} รายการ</strong>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    `;
    wrap.appendChild(row);
  });
}

function applyFiltersAndRender() {
  const query = (document.getElementById("adminSearchInput").value || "").trim().toLowerCase();
  const dateVal = document.getElementById("adminDateFilter").value;

  filteredRecords = allRecords.filter((r) => {
    const matchDate = dateVal === "all" || r.date === dateVal;
    const matchQuery =
      !query ||
      String(r.studentId).toLowerCase().includes(query) ||
      String(r.fullName).toLowerCase().includes(query) ||
      String(r.date).toLowerCase().includes(query);
    return matchDate && matchQuery;
  });

  const tbody = document.getElementById("adminTableBody");
  tbody.innerHTML = "";

  if (!filteredRecords.length) {
    tbody.innerHTML =
      '<tr><td colspan="6" style="text-align:center;color:var(--text-secondary);padding:1.5rem;">ไม่พบข้อมูลที่ตรงกับเงื่อนไข</td></tr>';
    return;
  }

  filteredRecords.forEach((r, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${escapeHtml(r.date)}</td>
      <td>${escapeHtml(r.time)}</td>
      <td>${escapeHtml(r.studentId)}</td>
      <td>${escapeHtml(r.fullName || "-")}</td>
      <td>${escapeHtml(r.source || "-")}</td>
    `;
    tbody.appendChild(tr);
  });
}

function exportFilteredCsv() {
  if (!filteredRecords.length) {
    showToast("ไม่มีข้อมูลสำหรับส่งออก");
    return;
  }
  const header = ["ลำดับ", "วันที่", "เวลา", "รหัสนักศึกษา", "ชื่อ-นามสกุล", "แหล่งที่มา"];
  const lines = [header.join(",")];
  filteredRecords.forEach((r, idx) => {
    const cols = [idx + 1, r.date, r.time, r.studentId, r.fullName, r.source].map(
      (v) => `"${String(v ?? "").replace(/"/g, '""')}"`
    );
    lines.push(cols.join(","));
  });

  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ai-vibe-code-attendance-${getTodayStr()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("ส่งออกไฟล์ CSV เรียบร้อยแล้ว!");
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function fetchChatbotQaReport() {
  const gasUrl = getGasUrl();
  if (gasUrl) {
    try {
      const sep = gasUrl.includes("?") ? "&" : "?";
      const res = await fetch(`${gasUrl}${sep}action=chatbot_list`);
      if (res.ok) {
        const json = await res.json();
        if (json && json.ok && Array.isArray(json.rows)) {
          chatQaRecords = json.rows;
          renderChatbotQaTable();
          return;
        }
      }
    } catch (_) {
      // fallback to localStorage
    }
  }

  try {
    const localQa = JSON.parse(localStorage.getItem("ai-vibe-chat-qa-log") || "[]");
    chatQaRecords = Array.isArray(localQa) ? localQa : [];
  } catch (_) {
    chatQaRecords = [];
  }
  renderChatbotQaTable();
}

function renderChatbotQaTable() {
  const tbody = document.getElementById("adminChatQaBody");
  if (!tbody) return;
  tbody.innerHTML = "";

  if (!chatQaRecords.length) {
    tbody.innerHTML =
      '<tr><td colspan="5" style="text-align:center;color:var(--text-secondary);padding:1.25rem;">ยังไม่มีบันทึกคำถาม-คำตอบจาก Chatbot</td></tr>';
    return;
  }

  chatQaRecords.forEach((item, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${escapeHtml(item.date)} ${escapeHtml(item.time)}</td>
      <td style="font-family:'Prompt',sans-serif;">${escapeHtml(item.fullName || item.studentId || "-")}</td>
      <td style="font-family:'Prompt',sans-serif;white-space:pre-line;">${escapeHtml(item.question)}</td>
      <td style="font-family:'Prompt',sans-serif;white-space:pre-line;">${escapeHtml(item.answer)}</td>
    `;
    tbody.appendChild(tr);
  });
}

function exportChatQaCsv() {
  if (!chatQaRecords.length) {
    showToast("ยังไม่มีข้อมูลคำถาม-คำตอบ Chatbot สำหรับส่งออก");
    return;
  }
  const header = ["ลำดับ", "วันที่", "เวลา", "รหัสนักศึกษา", "ชื่อ-นามสกุล", "คำถาม", "คำตอบ"];
  const lines = [header.join(",")];
  chatQaRecords.forEach((r, idx) => {
    const cols = [idx + 1, r.date, r.time, r.studentId, r.fullName, r.question, r.answer].map(
      (v) => `"${String(v ?? "").replace(/"/g, '""')}"`
    );
    lines.push(cols.join(","));
  });
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ai-vibe-code-chatbot-qa-${getTodayStr()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("ส่งออก CSV คำถาม-คำตอบ Chatbot เรียบร้อยแล้ว!");
}

async function fetchActivityLogReport() {
  const gasUrl = getGasUrl();
  if (gasUrl) {
    try {
      const sep = gasUrl.includes("?") ? "&" : "?";
      const res = await fetch(`${gasUrl}${sep}action=activity_list`);
      if (res.ok) {
        const json = await res.json();
        if (json && json.ok && Array.isArray(json.rows) && json.rows.length > 0) {
          activityLogRecords = json.rows;
          populateActivityTypeFilter();
          renderActivityLogTable();
          return;
        }
      }
    } catch (_) {
      // Fallback to localStorage
    }
  }

  activityLogRecords = window.ActivityLogger ? window.ActivityLogger.getLogs() : [];
  populateActivityTypeFilter();
  renderActivityLogTable();
}

function populateActivityTypeFilter() {
  const sel = document.getElementById("activityTypeFilter");
  if (!sel) return;
  const current = sel.value;
  const types = Array.from(new Set(activityLogRecords.map((r) => r.eventType).filter(Boolean))).sort();
  sel.innerHTML = '<option value="all">ทุกประเภทกิจกรรม</option>';
  types.forEach((tp) => {
    const opt = document.createElement("option");
    opt.value = tp;
    opt.textContent = tp;
    sel.appendChild(opt);
  });
  if (types.includes(current)) sel.value = current;
}

function getFilteredActivityLogs() {
  const q = (document.getElementById("activitySearchInput")?.value || "").trim().toLowerCase();
  const typeVal = document.getElementById("activityTypeFilter")?.value || "all";
  return activityLogRecords.filter((r) => {
    const matchType = typeVal === "all" || r.eventType === typeVal;
    const matchQ =
      !q ||
      String(r.eventType).toLowerCase().includes(q) ||
      String(r.detail).toLowerCase().includes(q) ||
      String(r.page).toLowerCase().includes(q) ||
      String(r.user).toLowerCase().includes(q);
    return matchType && matchQ;
  });
}

function renderActivityLogTable() {
  const tbody = document.getElementById("adminActivityLogBody");
  if (!tbody) return;
  const list = getFilteredActivityLogs();
  tbody.innerHTML = "";

  if (!list.length) {
    tbody.innerHTML =
      '<tr><td colspan="6" style="text-align:center;color:var(--text-secondary);padding:1.25rem;">ยังไม่มีบันทึกกิจกรรม</td></tr>';
    return;
  }

  list.slice(0, 200).forEach((r, idx) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td>${escapeHtml(r.date)} ${escapeHtml(r.time)}</td>
      <td>${escapeHtml(r.page || "-")}</td>
      <td style="font-family:'Prompt',sans-serif;">${escapeHtml(r.user || "GUEST")}</td>
      <td><span class="badge-tag">${escapeHtml(r.eventType)}</span></td>
      <td style="font-family:'Prompt',sans-serif;">${escapeHtml(r.detail)}</td>
    `;
    tbody.appendChild(tr);
  });
}

function exportActivityLogFile() {
  const list = getFilteredActivityLogs();
  if (!list.length) {
    showToast("ไม่มีข้อมูล Log สำหรับดาวน์โหลด");
    return;
  }
  const text = list
    .map((e) => `[${e.date} ${e.time}] [${e.page || "-"}] [${e.user || "GUEST"}] [${e.eventType}] ${e.detail}`)
    .join("\n");
  const blob = new Blob([text], { type: "text/plain;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ai-vibe-code-activity-${getTodayStr()}.log`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("ดาวน์โหลดไฟล์ .LOG เรียบร้อยแล้ว!");
}

function exportActivityCsvFile() {
  const list = getFilteredActivityLogs();
  if (!list.length) {
    showToast("ไม่มีข้อมูล Log สำหรับส่งออก");
    return;
  }
  const header = ["ลำดับ", "วันที่", "เวลา", "หน้าเว็บ", "ผู้ใช้งาน", "ประเภทกิจกรรม", "รายละเอียด"];
  const lines = [header.join(",")];
  list.forEach((r, idx) => {
    const cols = [idx + 1, r.date, r.time, r.page, r.user, r.eventType, r.detail].map(
      (v) => `"${String(v ?? "").replace(/"/g, '""')}"`
    );
    lines.push(cols.join(","));
  });
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ai-vibe-code-activity-${getTodayStr()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("ส่งออกไฟล์ CSV Activity Log เรียบร้อยแล้ว!");
}
