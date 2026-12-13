/* =========================================================
   Classroom Attendance Roll-Call System
   9 Departments × 5 Year Levels × 5 Rooms = 225 Classrooms
   ========================================================= */

const ROLL_SHEET_ID = "1c3O2mdt1PPdMo-ZJVdp8jqEhEkh22YyQ18wtar_mxSs";
const ROLL_DEFAULT_GAS_URL =
  "https://script.google.com/macros/s/AKfycbweM59bOKrlV0RPZK_ecreCTC3GoKwfkbA2lFcYn1lxSrK1LkvBIjU4YD3OkAnSl5dcPQ/exec";
const ROLL_STORAGE_KEY = "ai-vibe-rollcall-records";
const STUDENTS_PER_ROOM = 15;

const DEPARTMENTS = [
  { id: 1, code: "CS", name: "แผนกวิทยาการคอมพิวเตอร์" },
  { id: 2, code: "IT", name: "แผนกเทคโนโลยีสารสนเทศ" },
  { id: 3, code: "AI", name: "แผนกปัญญาประดิษฐ์และวิทยาการข้อมูล" },
  { id: 4, code: "SE", name: "แผนกวิศวกรรมซอฟต์แวร์" },
  { id: 5, code: "CY", name: "แผนกความมั่นคงปลอดภัยไซเบอร์" },
  { id: 6, code: "MM", name: "แผนกมัลติมีเดียและพัฒนาเกม" },
  { id: 7, code: "CE", name: "แผนกวิศวกรรมคอมพิวเตอร์" },
  { id: 8, code: "DB", name: "แผนกธุรกิจดิจิทัล" },
  { id: 9, code: "IO", name: "แผนกนวัตกรรมดิจิทัลและ IoT" }
];

const YEARS = [1, 2, 3, 4, 5];
const ROOMS = [1, 2, 3, 4, 5];

const FIRST_NAMES_M = [
  "ธนกฤต", "ณัฐพงษ์", "ปวริศ", "กิตติภพ", "ศุภกร", "จิรายุ", "ภูมิพัฒน์", "ธีรภัทร",
  "วรเมธ", "พีรพล", "อธิป", "กฤตภาส", "ชนาธิป", "รพีพัฒน์", "อภิวิชญ์", "นพดล",
  "สุรเชษฐ์", "ภาณุพงศ์", "เจษฎา", "ปรเมศวร์", "ก้องภพ", "ธนวัฒน์", "ณภัทร", "คณิน"
];

const FIRST_NAMES_F = [
  "พิมพ์ชนก", "ณัฐธิดา", "กัญญารัตน์", "ปณิดา", "ศศิธร", "วรัญญา", "ชนิกานต์", "พัชราภา",
  "อภิญญา", "สุพิชญา", "ธัญชนก", "นภัสสร", "กมลวรรณ", "ปิยะธิดา", "แพรวา", "มัลลิกา",
  "ลลิตา", "สิริยากร", "เบญจมาศ", "อริสรา", "ณิชาภัทร", "ชุติมา", "พลอยไพลิน", "เมธาวี"
];

const LAST_NAMES = [
  "ใจดี", "สุขสม", "วงศ์สุวรรณ", "เจริญสุข", "รัตนกุล", "ศรีวิไล", "ทองคำ", "บุญมี",
  "จันทร์เพ็ญ", "แก้วมณี", "พงษ์ไพบูลย์", "อินทร์แก้ว", "แสงทอง", "วัฒนากูล", "พิทักษ์ไทย",
  "สวัสดิ์ผล", "เลิศล้ำ", "ประเสริฐศรี", "มั่นคง", "ศรีประเสริฐ", "นรินทร์", "ชัยชนะ",
  "ภูมิใจ", "เดชากุล", "สมบูรณ์ทรัพย์", "กิตติพงศ์", "วิริยะกุล", "ปานทอง", "โชติช่วง", "รุ่งเรือง"
];

let attendanceStore = {};
let currentRoster = [];

document.addEventListener("DOMContentLoaded", () => {
  loadStore();
  initSelectors();
  initControls();
  renderCurrentRoom();
});

function loadStore() {
  try {
    const parsed = JSON.parse(localStorage.getItem(ROLL_STORAGE_KEY) || "{}");
    attendanceStore = parsed && typeof parsed === "object" ? parsed : {};
  } catch (_) {
    attendanceStore = {};
  }
}

function saveStore() {
  localStorage.setItem(ROLL_STORAGE_KEY, JSON.stringify(attendanceStore));
}

function getTodayISO() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function initSelectors() {
  const dateInput = document.getElementById("rollDate");
  const deptSelect = document.getElementById("rollDept");
  const yearSelect = document.getElementById("rollYear");
  const roomSelect = document.getElementById("rollRoom");

  dateInput.value = getTodayISO();

  DEPARTMENTS.forEach((d) => {
    const opt = document.createElement("option");
    opt.value = String(d.id);
    opt.textContent = `${d.id}. ${d.name} (${d.code})`;
    deptSelect.appendChild(opt);
  });

  YEARS.forEach((y) => {
    const opt = document.createElement("option");
    opt.value = String(y);
    opt.textContent = `ชั้นปีที่ ${y}`;
    yearSelect.appendChild(opt);
  });

  ROOMS.forEach((r) => {
    const opt = document.createElement("option");
    opt.value = String(r);
    opt.textContent = `ห้อง ${r}`;
    roomSelect.appendChild(opt);
  });

  [dateInput, deptSelect, yearSelect, roomSelect].forEach((el) => {
    el.addEventListener("change", renderCurrentRoom);
  });
}

function initControls() {
  document.getElementById("rollSearchInput").addEventListener("input", renderTableRows);

  document.getElementById("checkAllBtn").addEventListener("click", () => {
    const key = getCurrentRoomKey();
    const map = {};
    currentRoster.forEach((st) => {
      map[st.studentId] = true;
    });
    attendanceStore[key] = map;
    saveStore();
    renderTableRows();
    updateStats();
    showToast("ติ๊กมาเรียนครบทุกคนในห้องแล้ว ✓");
  });

  document.getElementById("uncheckAllBtn").addEventListener("click", () => {
    const key = getCurrentRoomKey();
    attendanceStore[key] = {};
    saveStore();
    renderTableRows();
    updateStats();
    showToast("ล้างการติ๊กห้องนี้เรียบร้อยแล้ว");
  });

  document.getElementById("exportRoomCsvBtn").addEventListener("click", exportCurrentRoomCsv);
  document.getElementById("saveToSheetBtn").addEventListener("click", syncCurrentRoomToGoogleSheet);
}

function getSelection() {
  const date = document.getElementById("rollDate").value || getTodayISO();
  const deptId = Number(document.getElementById("rollDept").value) || 1;
  const year = Number(document.getElementById("rollYear").value) || 1;
  const room = Number(document.getElementById("rollRoom").value) || 1;
  const dept = DEPARTMENTS.find((d) => d.id === deptId) || DEPARTMENTS[0];
  return { date, deptId, dept, year, room };
}

function getCurrentRoomKey() {
  const { date, deptId, year, room } = getSelection();
  return `${date}|D${deptId}|Y${year}|R${room}`;
}

/* Deterministic realistic Thai student generator for all 225 rooms */
function generateRoster(dept, year, room) {
  const students = [];
  const baseYearPrefix = 69 - year; // e.g., Year 1 -> 68, Year 5 -> 64
  for (let no = 1; no <= STUDENTS_PER_ROOM; no++) {
    const seed = dept.id * 997 + year * 131 + room * 37 + no * 17;
    const isFemale = seed % 2 === 0;
    const prefix = isFemale ? "นางสาว" : "นาย";
    const firstPool = isFemale ? FIRST_NAMES_F : FIRST_NAMES_M;
    const firstName = firstPool[seed % firstPool.length];
    const lastName = LAST_NAMES[(seed * 7 + no * 3) % LAST_NAMES.length];
    const studentId = `${baseYearPrefix}${String(dept.id).padStart(2, "0")}${year}${room}${String(no).padStart(2, "0")}`;

    students.push({
      no,
      studentId,
      fullName: `${prefix}${firstName} ${lastName}`,
      label: `${dept.code} ปี ${year} ห้อง ${room}`
    });
  }
  return students;
}

function renderCurrentRoom() {
  const { date, dept, year, room } = getSelection();
  currentRoster = generateRoster(dept, year, room);

  document.getElementById("roomSubtitle").textContent =
    `${dept.name} • ชั้นปีที่ ${year} • ห้อง ${room} (วันที่ ${date})`;
  document.getElementById("statRoomCode").textContent = `${dept.code} ปี ${year}/${room}`;

  renderTableRows();
  updateStats();
}

function renderTableRows() {
  const tbody = document.getElementById("rollTableBody");
  const query = (document.getElementById("rollSearchInput").value || "").trim().toLowerCase();
  const key = getCurrentRoomKey();
  const roomState = attendanceStore[key] || {};

  tbody.innerHTML = "";

  const visible = currentRoster.filter(
    (st) =>
      !query ||
      st.studentId.toLowerCase().includes(query) ||
      st.fullName.toLowerCase().includes(query)
  );

  if (!visible.length) {
    tbody.innerHTML =
      '<tr><td colspan="6" style="text-align:center;color:var(--text-secondary);padding:1.5rem;">ไม่พบรายชื่อนักเรียนที่ค้นหา</td></tr>';
    return;
  }

  visible.forEach((st) => {
    const isPresent = Boolean(roomState[st.studentId]);
    const tr = document.createElement("tr");
    tr.className = isPresent ? "roll-row is-present" : "roll-row";

    tr.innerHTML = `
      <td style="text-align:center;">
        <input type="checkbox" class="roll-checkbox" data-sid="${escapeHtml(st.studentId)}" ${isPresent ? "checked" : ""} aria-label="เช็คชื่อ ${escapeHtml(st.fullName)}" />
      </td>
      <td>${st.no}</td>
      <td>${escapeHtml(st.studentId)}</td>
      <td style="font-family:'Prompt',sans-serif;">${escapeHtml(st.fullName)}</td>
      <td>${escapeHtml(st.label)}</td>
      <td>
        <span class="status-badge ${isPresent ? "synced" : "local"}">
          ${isPresent ? "มาเรียน ✓" : "ยังไม่มา"}
        </span>
      </td>
    `;

    const cb = tr.querySelector(".roll-checkbox");
    cb.addEventListener("change", () => {
      toggleStudent(st.studentId, cb.checked);
    });

    // Clicking anywhere on the row (except the checkbox itself) toggles attendance smoothly
    tr.addEventListener("click", (e) => {
      if (e.target.tagName === "INPUT") return;
      cb.checked = !cb.checked;
      toggleStudent(st.studentId, cb.checked);
    });

    tbody.appendChild(tr);
  });
}

function toggleStudent(studentId, checked) {
  const key = getCurrentRoomKey();
  if (!attendanceStore[key]) attendanceStore[key] = {};
  if (checked) {
    attendanceStore[key][studentId] = true;
  } else {
    delete attendanceStore[key][studentId];
  }
  saveStore();
  renderTableRows();
  updateStats();
}

function updateStats() {
  const key = getCurrentRoomKey();
  const roomState = attendanceStore[key] || {};
  const total = currentRoster.length;
  const present = currentRoster.filter((st) => Boolean(roomState[st.studentId])).length;
  const absent = total - present;
  const pct = total > 0 ? Math.round((present / total) * 100) : 0;

  document.getElementById("statTotal").textContent = total;
  document.getElementById("statPresent").textContent = present;
  document.getElementById("statAbsent").textContent = absent;
  document.getElementById("statPercent").textContent = `${pct}%`;
  document.getElementById("statProgressFill").style.width = `${pct}%`;
}

function exportCurrentRoomCsv() {
  const { date, dept, year, room } = getSelection();
  const key = getCurrentRoomKey();
  const roomState = attendanceStore[key] || {};

  const header = ["เลขที่", "วันที่", "แผนก", "ชั้นปี", "ห้อง", "รหัสนักเรียน", "ชื่อ-นามสกุล", "สถานะ"];
  const lines = [header.join(",")];

  currentRoster.forEach((st) => {
    const status = roomState[st.studentId] ? "มาเรียน" : "ขาดเรียน";
    const cols = [st.no, date, dept.name, `ปี ${year}`, `ห้อง ${room}`, st.studentId, st.fullName, status].map(
      (v) => `"${String(v).replace(/"/g, '""')}"`
    );
    lines.push(cols.join(","));
  });

  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `rollcall-${dept.code}-Y${year}-R${room}-${date}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("ส่งออกไฟล์ CSV ห้องนี้เรียบร้อยแล้ว!");
}

async function syncCurrentRoomToGoogleSheet() {
  const { date, dept, year, room } = getSelection();
  const key = getCurrentRoomKey();
  const roomState = attendanceStore[key] || {};
  const presentList = currentRoster.filter((st) => Boolean(roomState[st.studentId]));
  const gasUrl = (localStorage.getItem("ai-vibe-gas-url") || ROLL_DEFAULT_GAS_URL).trim();

  if (!gasUrl) {
    showToast("ไม่พบ Google Apps Script URL");
    return;
  }

  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  try {
    await fetch(gasUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        sheetId: ROLL_SHEET_ID,
        date,
        time,
        studentId: `${dept.code}-Y${year}-R${room}`,
        fullName: `${dept.name} ปี ${year} ห้อง ${room}`,
        source: `Roll-Call Summary: มา ${presentList.length}/${currentRoster.length} คน`
      })
    });
    showToast(`ส่งสรุปเช็คชื่อ ${dept.code} ปี ${year} ห้อง ${room} (${presentList.length}/${currentRoster.length} คน) เข้า Google Sheet แล้ว ✓`);
  } catch (_) {
    showToast("เกิดข้อผิดพลาดในการส่งข้อมูล");
  }
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
