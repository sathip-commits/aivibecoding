/* =========================================================
   AI Vibe Code — Interactive Behaviors & TH/EN i18n
   ========================================================= */

let currentLang = localStorage.getItem("ai-vibe-lang") === "en" ? "en" : "th";

const TRANSLATIONS = {
  th: {
    pageTitle: "AI Vibe Code | รายวิชาการพัฒนาซอฟต์แวร์ด้วยพลัง AI",
    pageDesc: "เว็บไซต์รายวิชา AI Vibe Code (CS-204) เรียนรู้แนวคิด เครื่องมือ และเทคนิคการเขียน Prompt เพื่อสร้างซอฟต์แวร์และเว็บแอปพลิเคชันร่วมกับ AI",
    "nav.about": "เกี่ยวกับวิชา",
    "nav.syllabus": "เนื้อหาบทเรียน",
    "nav.playground": "Prompt Lab",
    "nav.tools": "เครื่องมือ",
    "nav.grading": "เกณฑ์คะแนน",
    "nav.instructor": "ผู้สอน",
    "nav.start": "เริ่มเรียนเลย",
    "theme.toLight": "กลางวัน",
    "theme.toDark": "กลางคืน",
    "theme.ariaToLight": "สลับเป็นโหมดกลางวัน",
    "theme.ariaToDark": "สลับเป็นโหมดกลางคืน",
    "lang.nextLabel": "EN",
    "lang.aria": "Switch to English",
    "font.groupAria": "ปรับขนาดตัวอักษร",
    "font.decAria": "ลดขนาดตัวอักษร",
    "font.resetAria": "รีเซ็ตขนาดตัวอักษรปกติ",
    "font.incAria": "เพิ่มขนาดตัวอักษร",
    "font.toastPrefix": "ขนาดตัวอักษร",
    "template.btn": "เทมเพลต",
    "template.aria": "เลือกเทมเพลตเว็บไซต์",
    "template.menuTitle": "เลือก Template เว็บไซต์",
    "template.cyberName": "Cyber Neon",
    "template.cyberDesc": "โมเดิร์นเทค ม่วง-ฟ้าเรืองแสง",
    "template.academicName": "Academic Classic",
    "template.academicDesc": "วิชาการ เรียบหรู น้ำเงิน-ทอง",
    "template.terminalName": "Matrix Terminal",
    "template.terminalDesc": "สาย Dev คมชัด โทนเขียวคอนโซล",
    "template.sunsetName": "Sunset Creative",
    "template.sunsetDesc": "ครีเอทีฟ อบอุ่น ส้ม-ชมพู ขอบมน",
    "template.toastPrefix": "เปลี่ยน Template เป็น",
    "hero.badge": "ภาคการศึกษาที่ 1 / 2569 • รหัสวิชา CS-204",
    "hero.title": 'เปลี่ยนไอเดียให้เป็นซอฟต์แวร์ด้วย <span class="gradient-text">AI Vibe Coding</span>',
    "hero.subtitle":
      "รายวิชาที่ฝึกให้ผู้เรียนก้าวข้ามการพิมพ์โค้ดทีละบรรทัด สู่การเป็น <strong>Software Director</strong> ที่สื่อสาร ออกแบบ ตรวจสอบ และสร้างเว็บแอปพลิเคชันจริงร่วมกับ AI อย่างเป็นระบบและปลอดภัย",
    "hero.ctaPrimary": "ดูแผนการเรียน 8 บท",
    "hero.ctaSecondary": "ทดลองสร้าง Prompt",
    "hero.stat1": "หน่วยกิต (บรรยาย 2 / ปฏิบัติ 2)",
    "hero.stat2": "บทเรียน + เวิร์กชอปจริง",
    "hero.stat3": "Project-Based Learning",
    "hero.terminalPrompt": "สร้างเว็บแอปจัดการตารางเรียน รองรับ Dark Mode และบันทึกข้อมูลอัตโนมัติ...",
    "hero.step1": "วิเคราะห์โครงสร้าง UX/UI และสถาปัตยกรรมไฟล์",
    "hero.step2": 'สร้าง <code class="inline-code">index.html</code>, <code class="inline-code">style.css</code>, <code class="inline-code">script.js</code>',
    "hero.step3": "ตรวจสอบ Responsive & ความปลอดภัยของโค้ด",
    "hero.step4": "พร้อม Deploy ขึ้นใช้งานจริงภายใน 2 นาที",
    "about.title": "เกี่ยวกับรายวิชา & ผลลัพธ์การเรียนรู้",
    "about.desc":
      "AI Vibe Coding ไม่ใช่แค่การคัดลอกโค้ดจาก AI แต่คือทักษะการคิดเชิงระบบ การกำหนดขอบเขตงาน การตรวจสอบความถูกต้อง และการพัฒนาต่อยอดให้ใช้งานได้จริง",
    "about.infoCodeLabel": "รหัสวิชา",
    "about.infoNameLabel": "ชื่อรายวิชา",
    "about.infoCreditLabel": "หน่วยกิต",
    "about.infoPreLabel": "วิชาบังคับก่อน",
    "about.infoPreValue": "ไม่มี (เหมาะสำหรับผู้เริ่มต้น)",
    "about.o1Title": "สื่อสารไอเดียผ่าน Prompt ได้อย่างแม่นยำ",
    "about.o1Desc": "เข้าใจโครงสร้างการเขียน Prompt สำหรับงานพัฒนาซอฟต์แวร์ ทั้งการระบุบริบท เงื่อนไข โครงสร้างข้อมูล และสไตล์การออกแบบ",
    "about.o2Title": "สร้างเว็บแอปจริงร่วมกับ AI IDE",
    "about.o2Desc": "ใช้งานเครื่องมือ AI Coding ยุคใหม่เพื่อออกแบบ UI/UX เขียนโค้ด HTML, CSS, JavaScript และเชื่อมต่อฟีเจอร์โต้ตอบได้ครบวงจร",
    "about.o3Title": "ตรวจสอบ แก้บั๊ก และคุมคุณภาพโค้ด",
    "about.o3Desc": "อ่านทำความเข้าใจโค้ดที่ AI สร้าง วิเคราะห์จุดผิดพลาด ทำการ Debug, Refactor และคำนึงถึงความปลอดภัยพื้นฐานของเว็บ",
    "about.o4Title": "นำผลงานขึ้นออนไลน์และนำเสนอได้จริง",
    "about.o4Desc": "จัดการเวอร์ชันด้วย Git และ Deploy เว็บไซต์ขึ้นใช้งานจริงผ่าน GitHub Pages, Vercel หรือ Netlify พร้อมพอร์ตโฟลิโอ",
    "syllabus.title": "แผนการเรียนและเนื้อหารายวิชา",
    "syllabus.desc": "คลิกที่แต่ละบทเรียนเพื่อดูหัวข้อย่อยและกิจกรรมปฏิบัติการประจำสัปดาห์",
    "syllabus.expandAll": "เปิดดูทั้งหมด",
    "syllabus.collapseAll": "พับเก็บทั้งหมด",
    "syllabus.m1Week": "สัปดาห์ที่ 1–2",
    "syllabus.m1Title": "บทที่ 1: รู้จัก AI Vibe Coding & Mindset ยุคใหม่",
    "syllabus.m1Desc": "ทำความเข้าใจการเปลี่ยนแปลงของวงการพัฒนาซอฟต์แวร์ จาก Traditional Coding สู่ AI-Assisted & Vibe Coding พร้อมกรอบความคิดในการทำงานร่วมกับ AI อย่างมีจริยธรรม",
    "syllabus.m1Topics": `
      <li>AI Vibe Coding คืออะไร และแตกต่างจากการเขียนโค้ดแบบเดิมอย่างไร</li>
      <li>บทบาทใหม่ของผู้เรียน: สถาปนิก นักออกแบบ และผู้ตรวจสอบคุณภาพ</li>
      <li>ข้อจำกัดของ AI (Hallucination, Context Window) และวิธีรับมือ</li>
      <li><strong>Lab 1:</strong> ทดลองสร้างหน้าแนะนำตัว (Personal Bio Page) ด้วยการสั่งงาน AI ครั้งแรก</li>`,
    "syllabus.m2Week": "สัปดาห์ที่ 3–4",
    "syllabus.m2Title": "บทที่ 2: เครื่องมือ AI Coding และสภาพแวดล้อมการพัฒนา",
    "syllabus.m2Desc": "สำรวจเครื่องมือ AI สำหรับนักพัฒนาในปัจจุบัน การเลือกใช้ให้เหมาะกับขนาดโปรเจกต์ และการตั้งค่า Workspace ให้พร้อมทำงาน",
    "syllabus.m2Topics": `
      <li>เปรียบเทียบ AI IDE (Antigravity, Cursor, Windsurf) กับ Web Builder (Bolt, Lovable, v0)</li>
      <li>โครงสร้างพื้นฐานของเว็บ: HTML5, CSS3 และ JavaScript ที่ควรรู้เพื่อสั่ง AI ได้แม่นยำ</li>
      <li>การใช้งาน Browser DevTools เพื่อตรวจสอบหน้าเว็บเบื้องต้น</li>
      <li><strong>Lab 2:</strong> ตั้งค่าโฟลเดอร์โปรเจกต์และเชื่อมต่อเครื่องมือช่วยเขียนโค้ด</li>`,
    "syllabus.m3Week": "สัปดาห์ที่ 5–6",
    "syllabus.m3Title": "บทที่ 3: ศิลปะการเขียน Prompt สำหรับพัฒนาซอฟต์แวร์",
    "syllabus.m3Desc": "ฝึกเทคนิคการสื่อสารความต้องการ (Requirements) ให้ AI เข้าใจตรงกัน ลดการแก้ซ้ำ และได้โค้ดที่มีโครงสร้างสะอาด",
    "syllabus.m3Topics": `
      <li>โครงสร้าง Prompt คุณภาพ: Role + Context + Features + Design System + Constraints</li>
      <li>เทคนิค Iterative Prompting: แบ่งงานใหญ่เป็นขั้นตอนย่อย (Plan Before Code)</li>
      <li>การเขียน Spec สั้นๆ และสร้างไฟล์กติกา (Rules / Context File) ให้ AI ยึดตาม</li>
      <li><strong>Lab 3:</strong> เปรียบเทียบผลลัพธ์ระหว่าง Prompt แบบกว้าง กับ Prompt ที่มีโครงสร้าง</li>`,
    "syllabus.m4Week": "สัปดาห์ที่ 7–8",
    "syllabus.m4Title": "บทที่ 4: การออกแบบ UX/UI และ Responsive Web ร่วมกับ AI",
    "syllabus.m4Desc": "ยกระดับหน้าตาเว็บไซต์ให้สวยงาม น่าเชื่อถือ และใช้งานได้ลื่นไหลทั้งบนมือถือและคอมพิวเตอร์",
    "syllabus.m4Topics": `
      <li>หลักการออกแบบ UI พื้นฐาน: Color Palette, Typography, Spacing และ Visual Hierarchy</li>
      <li>การใช้ภาพตัวอย่าง (Reference) และ Wireframe เพื่อสื่อสารดีไซน์กับ AI</li>
      <li>การสั่งให้ AI ปรับ Layout เป็น Responsive ด้วย Flexbox และ CSS Grid</li>
      <li><strong>Lab 4:</strong> ปรับโฉมหน้าเว็บธรรมดาให้กลายเป็น Landing Page ระดับมืออาชีพ</li>`,
    "syllabus.m5Week": "สัปดาห์ที่ 9–10",
    "syllabus.m5Title": "บทที่ 5: Workshop สร้าง Interactive Web App ตั้งแต่ศูนย์",
    "syllabus.m5Desc": "ลงมือสร้างเว็บแอปพลิเคชันที่มีการโต้ตอบกับผู้ใช้จริง เก็บข้อมูลในเบราว์เซอร์ และจัดการสถานะของหน้าจอ",
    "syllabus.m5Topics": `
      <li>การเพิ่มลูกเล่นด้วย JavaScript (DOM Manipulation, Event Handling, Modal, Filter)</li>
      <li>การบันทึกข้อมูลฝั่งผู้ใช้ด้วย <code class="inline-code">localStorage</code></li>
      <li>การเชื่อมต่อ Public API เบื้องต้นเพื่อดึงข้อมูลจริงมาแสดง</li>
      <li><strong>Lab 5:</strong> สร้างเว็บแอป Smart Study Planner หรือ Expense Tracker</li>`,
    "syllabus.m6Week": "สัปดาห์ที่ 11–12",
    "syllabus.m6Title": "บทที่ 6: การ Debug, Refactor และความปลอดภัยของโค้ด",
    "syllabus.m6Desc": "เมื่อโค้ดที่ AI เขียนไม่ทำงานตามต้องการ ผู้เรียนต้องรู้วิธีตรวจสอบข้อผิดพลาด สั่งแก้ให้ตรงจุด และป้องกันช่องโหว่พื้นฐาน",
    "syllabus.m6Topics": `
      <li>การอ่าน Error Message ใน Browser Console และส่งบริบทให้ AI ช่วยวิเคราะห์</li>
      <li>การ Refactor โค้ดให้เป็นระเบียบ แยกไฟล์ HTML / CSS / JS ชัดเจน</li>
      <li>ความปลอดภัยเบื้องต้น: ระวังการเปิดเผย API Key และการรับค่าจากผู้ใช้ (XSS)</li>
      <li><strong>Lab 6:</strong> ภารกิจ Bug Hunt — ตรวจหาและแก้ไขบั๊กในโปรเจกต์ตัวอย่าง</li>`,
    "syllabus.m7Week": "สัปดาห์ที่ 13",
    "syllabus.m7Title": "บทที่ 7: Git, GitHub และการ Deploy เว็บขึ้นใช้งานจริง",
    "syllabus.m7Desc": "นำโปรเจกต์จากเครื่องคอมพิวเตอร์ขึ้นสู่โลกออนไลน์เพื่อให้เพื่อน อาจารย์ หรือผู้ใช้งานจริงเปิดดูผ่าน URL ได้ทันที",
    "syllabus.m7Topics": `
      <li>พื้นฐาน Version Control ด้วย Git (Commit, Branch, Push) เพื่อกันโค้ดพังเวลา Vibe Coding</li>
      <li>การเผยแพร่เว็บไซต์ฟรีด้วย GitHub Pages, Netlify หรือ Vercel</li>
      <li>การตรวจเช็ก SEO พื้นฐาน, Meta Tags และความเร็วในการโหลดหน้าเว็บ</li>
      <li><strong>Lab 7:</strong> Deploy เว็บไซต์ของตนเองขึ้นออนไลน์พร้อมลิงก์ใช้งานจริง</li>`,
    "syllabus.m8Week": "สัปดาห์ที่ 14–15",
    "syllabus.m8Title": "บทที่ 8: โปรเจกต์จบรายวิชา (Final Vibe Project)",
    "syllabus.m8Desc": "นำความรู้ทั้งหมดมาสร้างเว็บแอปพลิเคชันที่แก้ปัญหาจริงในชีวิตประจำวันหรือในสถานศึกษา พร้อมนำเสนอแนวคิดและกระบวนการทำงาน",
    "syllabus.m8Topics": `
      <li>นำเสนอหัวข้อ โครงสร้างระบบ และ Prompt Log ที่ใช้ในการพัฒนา</li>
      <li>สาธิตการใช้งานจริง (Live Demo) และตอบคำถามเกี่ยวกับโค้ดของตนเอง</li>
      <li>การรับ Feedback เพื่อนำไปปรับปรุงเป็นผลงานใน Portfolio</li>`,
    "playground.title": "ทดลองประกอบ Vibe Prompt",
    "playground.desc": "เลือกประเภทโปรเจกต์ สไตล์ และฟีเจอร์ที่ต้องการ ระบบจะช่วยสร้างโครงสร้าง Prompt ที่พร้อมนำไปสั่ง AI สร้างเว็บได้ทันที",
    "playground.q1": "1. ประเภทเว็บไซต์ที่ต้องการสร้าง",
    "playground.pPortfolio": "เว็บ Portfolio แนะนำตัวและรวมผลงาน",
    "playground.pPlanner": "เว็บแอปจัดการตารางเรียน (Study Planner)",
    "playground.pLanding": "Landing Page ประชาสัมพันธ์กิจกรรม/ชมรม",
    "playground.pQuiz": "เว็บสรุปความรู้และแบบทดสอบ (Quiz App)",
    "playground.q2": "2. โทนสีและสไตล์การออกแบบ",
    "playground.sDarkTech": "Modern Dark Tech (เข้ม เรืองแสง ม่วง-ฟ้า)",
    "playground.sMinimal": "Clean Minimal (ขาว-เทา สะอาดตา)",
    "playground.sPastel": "Warm Pastel (สีพาสเทล อบอุ่น)",
    "playground.sBento": "Bento Grid (การ์ดจัดวางทันสมัย)",
    "playground.q3": "3. ฟีเจอร์เพิ่มเติม",
    "playground.fResponsive": "Responsive มือถือ",
    "playground.fStorage": "บันทึกใน localStorage",
    "playground.fTheme": "สลับ Dark/Light",
    "playground.fAnimation": "Micro-animations",
    "playground.copyBtn": "คัดลอก Prompt",
    "playground.copyMini": "คัดลอก",
    "playground.helper": 'เคล็ดลับ: หลังจาก AI สร้างโครงสร้างแรกเสร็จแล้ว ให้ลองสั่งปรับทีละจุด เช่น "ปรับระยะห่างการ์ดให้โปร่งขึ้น" หรือ "เพิ่มปุ่มค้นหาข้อมูล"',
    "playground.t1Title": "สั่ง AI ช่วยแก้บั๊กแบบไม่พังของเดิม",
    "playground.t1Desc": '"โค้ดส่วนนี้เกิด error ใน Console ดังนี้: [วาง Error] ช่วยอธิบายสาเหตุสั้นๆ และแก้ไขเฉพาะจุดที่เกี่ยวข้อง..."',
    "playground.t2Title": "สั่ง AI ยกระดับความสวยงามของ UI",
    "playground.t2Desc": '"ช่วยปรับปรุงดีไซน์ให้ทันสมัยขึ้น เพิ่ม Visual Hierarchy ปรับระยะห่างให้สมดุล และเช็กการแสดงผลบนมือถือ..."',
    "playground.t3Title": "สั่ง AI รีวิวโค้ดก่อนส่งงาน",
    "playground.t3Desc": '"ช่วยตรวจสอบโค้ดทั้งหมดในฐานะ Senior Developer สรุปจุดที่ควร Refactor และเช็กปัญหาด้านความปลอดภัย..."',
    "tools.title": "เครื่องมือที่ใช้ในรายวิชา",
    "tools.desc": "ผู้เรียนจะได้ฝึกใช้งานเครื่องมือพัฒนาเว็บยุคใหม่ที่ใช้งานจริงในอุตสาหกรรม",
    "tools.t1Desc": "เครื่องมือเขียนโค้ดที่มี AI ช่วยวางแผน สร้างไฟล์ แก้บั๊ก และทำงานร่วมกับโปรเจกต์ได้ทั้งโฟลเดอร์",
    "tools.t2Desc": "พื้นฐานมาตรฐานเว็บที่เปิดดูได้ทันทีในทุกเบราว์เซอร์ และเป็นภาษาที่ AI เขียนได้แม่นยำที่สุด",
    "tools.t3Desc": "จัดเก็บประวัติการแก้ไขโค้ด ย้อนกลับได้เมื่อทดลองไอเดียใหม่ และใช้ส่งงานประจำสัปดาห์",
    "tools.t4Desc": "เผยแพร่เว็บไซต์ขึ้นอินเทอร์เน็ตฟรี ได้ลิงก์ HTTPS พร้อมใช้งานจริงภายในไม่กี่คลิก",
    "grading.title": "เกณฑ์การวัดผลและประเมินผล",
    "grading.desc": "เน้นการลงมือปฏิบัติจริง ความเข้าใจในโค้ดที่สร้าง และการประยุกต์ใช้ AI อย่างมีคุณภาพ",
    "grading.breakdownTitle": "สัดส่วนคะแนนรวม 100%",
    "grading.g1": "1. การเข้าชั้นเรียนและการมีส่วนร่วม",
    "grading.g2": "2. ปฏิบัติการประจำสัปดาห์ (Weekly Labs 1–7)",
    "grading.g3": "3. สอบปฏิบัติกลางภาค (Prompt & Debug Challenge)",
    "grading.g4": "4. โปรเจกต์จบรายวิชา & การนำเสนอ (Final Project)",
    "grading.policyTitle": "ข้อตกลงการใช้ AI ในรายวิชา",
    "grading.policyList": `
      <li><strong>อนุญาตให้ใช้ AI ช่วยสร้างโค้ดได้เต็มที่</strong> แต่ผู้เรียนต้องสามารถอธิบายการทำงานของโค้ดที่ส่งได้</li>
      <li><strong>บันทึก Prompt Log</strong> ในทุกชิ้นงานสำคัญ เพื่อให้เห็นกระบวนการคิดและการแก้ไขปัญหา</li>
      <li><strong>ห้ามคัดลอกผลงานเพื่อน</strong> หรือส่งโค้ดที่ไม่ได้ทดสอบการใช้งานจริง</li>
      <li>เกณฑ์ผ่านรายวิชา: คะแนนรวมไม่ต่ำกว่า <strong>50%</strong> และส่งโปรเจกต์จบครบถ้วน</li>`,
    "instructor.avatar": "อ.",
    "instructor.title": "อาจารย์ผู้สอนรายวิชา AI Vibe Code",
    "instructor.role": "สาขาวิชาวิทยาการคอมพิวเตอร์และเทคโนโลยีดิจิทัล",
    "instructor.bio": "พร้อมให้คำปรึกษาด้านการออกแบบโปรเจกต์ การเลือกเครื่องมือ AI และการแก้ปัญหาโค้ด สามารถติดต่อสอบถามได้ทั้งในชั้นเรียนและช่วงเวลา Office Hours",
    "instructor.c1": "🕒 เวลาเรียน: อังคาร 09:00 – 12:00 น. (ห้อง Lab 302)",
    "instructor.c2": "💬 Office Hours: พฤหัสบดี 13:00 – 16:00 น.",
    "instructor.c3": "✉️ อีเมล: instructor@university.ac.th",
    "footer.copy": "เอกสารประกอบการสอนและแผนการเรียนรู้รายวิชาการพัฒนาซอฟต์แวร์ร่วมกับ AI",
    "footer.backToTop": "กลับขึ้นด้านบน ↑",
    "visual.heroCaption": "ทำงานร่วมกับ AI Assistant เพื่อเปลี่ยนไอเดียให้เป็นหน้าเว็บจริง",
    "visual.promptCaption": "จากข้อความ Prompt สู่หน้าเว็บ Responsive บนทุกอุปกรณ์",
    "visual.toolsCaption": "เวิร์กโฟลว์ครบวงจร: AI IDE → Git Version Control → Cloud Deploy",
    "toast.promptCopied": "คัดลอก Vibe Prompt เรียบร้อยแล้ว!",
    "toast.templateCopied": "คัดลอกแม่แบบ Prompt เรียบร้อยแล้ว!",
    templates: {
      debug: "โค้ดส่วนนี้เกิด error ใน Console ดังนี้: [วางข้อความ Error] ช่วยอธิบายสาเหตุสั้นๆ เป็นภาษาไทย และแก้ไขเฉพาะจุดที่เกี่ยวข้องโดยไม่กระทบฟีเจอร์อื่น",
      polish: "ช่วยปรับปรุงดีไซน์ของหน้าเว็บนี้ให้ดูทันสมัยขึ้น เพิ่มความชัดเจนของลำดับความสำคัญ (Visual Hierarchy) ปรับระยะห่างให้สมดุล และเช็กให้ใช้งานบนหน้าจอมือถือได้ดี",
      review: "ช่วยตรวจสอบโค้ดทั้งหมดในโปรเจกต์นี้ในฐานะ Senior Developer สรุปจุดที่ควร Refactor และเช็กว่ามีปัญหาด้านความปลอดภัยหรือประสิทธิภาพตรงไหนบ้าง"
    },
    promptBuilder: {
      projects: {
        portfolio: "เว็บ Portfolio แนะนำตัวและรวมผลงานนักศึกษา",
        planner: "เว็บแอปจดบันทึกและจัดการตารางเรียน (Study Planner)",
        landing: "หน้า Landing Page ประชาสัมพันธ์กิจกรรมหรือชมรม",
        quiz: "เว็บคลังสรุปความรู้และแบบทดสอบออนไลน์ (Quiz App)"
      },
      styles: {
        darkTech: "Modern Dark Tech โทนสีเข้มตัดด้วยแสงสีม่วง-ฟ้าแบบ Glassmorphism",
        minimal: "Clean Minimal โทนสีขาว-เทาสบายตา เน้นตัวอักษรอ่านง่าย",
        pastel: "Warm Pastel โทนสีอบอุ่นเป็นมิตร เหมาะกับสายครีเอทีฟ",
        bento: "Bento Grid ทันสมัย จัดวางข้อมูลเป็นการ์ดชัดเจน"
      },
      features: {
        responsive: "รองรับการแสดงผลทุกหน้าจอ (Responsive Design)",
        storage: "มีระบบบันทึกข้อมูลในเครื่องด้วย localStorage",
        theme: "มีปุ่มสลับธีม Dark / Light Mode",
        animation: "มีแอนิเมชันลื่นไหลเมื่อเลื่อนหน้าจอและวางเมาส์"
      },
      build(project, style, features) {
        const list = features.length ? features.map((f) => `- ${f}`).join("\n") : "- โครงสร้างโค้ดอ่านง่ายและสะอาด";
        return [
          `ช่วยสร้าง${project} ด้วย HTML5, CSS3 และ Vanilla JavaScript โดยแยกไฟล์เป็น index.html, style.css และ script.js`,
          ``,
          `แนวทางการออกแบบ:`,
          `- ใช้สไตล์ ${style}`,
          `- ใช้ฟอนต์ภาษาไทยที่อ่านง่าย (Prompt) และจัดวางองค์ประกอบให้มีลำดับความสำคัญชัดเจน`,
          ``,
          `ฟีเจอร์และเงื่อนไขที่ต้องการ:`,
          list,
          `- ไม่ต้องติดตั้ง Framework เพิ่ม สามารถเปิดไฟล์ index.html ในเบราว์เซอร์ได้ทันที`,
          ``,
          `ก่อนเริ่มเขียนโค้ด ช่วยสรุปโครงสร้างหน้าเว็บสั้นๆ แล้วจึงสร้างไฟล์ทั้งหมดให้ครบถ้วน`
        ].join("\n");
      }
    }
  },

  en: {
    pageTitle: "AI Vibe Code | Software Development with AI Course",
    pageDesc: "AI Vibe Code (CS-204) course website. Learn concepts, AI tools, and prompting techniques to build real web applications with AI.",
    "nav.about": "Overview",
    "nav.syllabus": "Syllabus",
    "nav.playground": "Prompt Lab",
    "nav.tools": "Tools",
    "nav.grading": "Grading",
    "nav.instructor": "Instructor",
    "nav.start": "Start Learning",
    "theme.toLight": "Light",
    "theme.toDark": "Dark",
    "theme.ariaToLight": "Switch to Light Mode",
    "theme.ariaToDark": "Switch to Dark Mode",
    "lang.nextLabel": "TH",
    "lang.aria": "เปลี่ยนเป็นภาษาไทย",
    "font.groupAria": "Adjust font size",
    "font.decAria": "Decrease font size",
    "font.resetAria": "Reset default font size",
    "font.incAria": "Increase font size",
    "font.toastPrefix": "Font size",
    "template.btn": "Template",
    "template.aria": "Choose website template",
    "template.menuTitle": "Select Website Template",
    "template.cyberName": "Cyber Neon",
    "template.cyberDesc": "Modern tech, purple-cyan glow",
    "template.academicName": "Academic Classic",
    "template.academicDesc": "Clean university blue & gold",
    "template.terminalName": "Matrix Terminal",
    "template.terminalDesc": "Crisp developer console green",
    "template.sunsetName": "Sunset Creative",
    "template.sunsetDesc": "Warm orange-rose rounded cards",
    "template.toastPrefix": "Switched template to",
    "hero.badge": "Semester 1 / 2026 • Course Code CS-204",
    "hero.title": 'Turn Ideas into Real Software with <span class="gradient-text">AI Vibe Coding</span>',
    "hero.subtitle":
      "Move beyond typing every line of code manually and become a <strong>Software Director</strong> who designs, prompts, reviews, and ships real web applications safely with AI.",
    "hero.ctaPrimary": "Explore 8 Modules",
    "hero.ctaSecondary": "Try Prompt Lab",
    "hero.stat1": "Credits (2 Lecture / 2 Lab)",
    "hero.stat2": "Modules + Hands-on Labs",
    "hero.stat3": "Project-Based Learning",
    "hero.terminalPrompt": "Build a study schedule web app with Dark Mode and automatic local saving...",
    "hero.step1": "Analyzed UX/UI structure and file architecture",
    "hero.step2": 'Generated <code class="inline-code">index.html</code>, <code class="inline-code">style.css</code>, <code class="inline-code">script.js</code>',
    "hero.step3": "Verified responsive layout & basic code security",
    "hero.step4": "Ready to deploy live in under 2 minutes",
    "about.title": "Course Overview & Learning Outcomes",
    "about.desc":
      "AI Vibe Coding is not blindly copy-pasting AI output—it is systems thinking, clear specification, verification, and iterative engineering.",
    "about.infoCodeLabel": "Course Code",
    "about.infoNameLabel": "Course Title",
    "about.infoCreditLabel": "Credits",
    "about.infoPreLabel": "Prerequisite",
    "about.infoPreValue": "None (Beginner Friendly)",
    "about.o1Title": "Communicate Ideas with Precise Prompts",
    "about.o1Desc": "Master structured prompting for software development—defining context, constraints, data structure, and visual design clearly.",
    "about.o2Title": "Build Real Web Apps with AI IDEs",
    "about.o2Desc": "Use modern AI coding tools to design responsive UI/UX and implement interactive features with HTML, CSS, and JavaScript.",
    "about.o3Title": "Debug, Refactor & Ensure Quality",
    "about.o3Desc": "Read and understand AI-generated code, diagnose errors, refactor cleanly, and apply foundational web security practices.",
    "about.o4Title": "Deploy & Present Your Portfolio",
    "about.o4Desc": "Manage versions with Git and publish live websites via GitHub Pages, Vercel, or Netlify as portfolio-ready projects.",
    "syllabus.title": "Course Syllabus & Weekly Plan",
    "syllabus.desc": "Click any module to view detailed topics and weekly hands-on lab activities.",
    "syllabus.expandAll": "Expand All",
    "syllabus.collapseAll": "Collapse All",
    "syllabus.m1Week": "Weeks 1–2",
    "syllabus.m1Title": "Module 1: Introduction to AI Vibe Coding & Modern Mindset",
    "syllabus.m1Desc": "Understand how software creation is evolving from traditional coding to AI-assisted and Vibe Coding, along with ethical AI usage.",
    "syllabus.m1Topics": `
      <li>What is AI Vibe Coding and how does it differ from traditional development?</li>
      <li>New developer roles: Architect, Designer, and Quality Reviewer</li>
      <li>AI limitations (Hallucinations, Context Windows) and how to handle them</li>
      <li><strong>Lab 1:</strong> Build your first Personal Bio Page by directing an AI assistant</li>`,
    "syllabus.m2Week": "Weeks 3–4",
    "syllabus.m2Title": "Module 2: AI Coding Tools & Development Environment",
    "syllabus.m2Desc": "Explore modern AI developer tools, choose the right tool for each project scope, and configure your workspace effectively.",
    "syllabus.m2Topics": `
      <li>Comparing AI IDEs (Antigravity, Cursor, Windsurf) vs. Web Builders (Bolt, Lovable, v0)</li>
      <li>Web fundamentals: HTML5, CSS3, and JavaScript concepts needed to prompt accurately</li>
      <li>Using Browser DevTools to inspect layouts and console output</li>
      <li><strong>Lab 2:</strong> Set up a clean project workspace and connect your AI coding tool</li>`,
    "syllabus.m3Week": "Weeks 5–6",
    "syllabus.m3Title": "Module 3: The Art of Prompting for Software Development",
    "syllabus.m3Desc": "Learn how to communicate software requirements clearly to reduce rework and get clean, maintainable code.",
    "syllabus.m3Topics": `
      <li>High-impact prompt anatomy: Role + Context + Features + Design System + Constraints</li>
      <li>Iterative Prompting: breaking large features into small steps (Plan Before Code)</li>
      <li>Writing concise specs and project rule files for consistent AI output</li>
      <li><strong>Lab 3:</strong> Compare results between a vague prompt and a structured spec prompt</li>`,
    "syllabus.m4Week": "Weeks 7–8",
    "syllabus.m4Title": "Module 4: Designing UX/UI & Responsive Web with AI",
    "syllabus.m4Desc": "Elevate web interfaces so they look polished, trustworthy, and work seamlessly across desktop and mobile devices.",
    "syllabus.m4Topics": `
      <li>Core UI principles: Color Palette, Typography, Spacing, and Visual Hierarchy</li>
      <li>Using design references and wireframes to guide AI styling</li>
      <li>Directing AI to build responsive layouts with Flexbox and CSS Grid</li>
      <li><strong>Lab 4:</strong> Transform a plain HTML page into a modern, responsive landing page</li>`,
    "syllabus.m5Week": "Weeks 9–10",
    "syllabus.m5Title": "Module 5: Workshop — Building an Interactive Web App from Scratch",
    "syllabus.m5Desc": "Create a real interactive web application with client-side persistence and dynamic UI state.",
    "syllabus.m5Topics": `
      <li>Adding interactivity with JavaScript (DOM manipulation, events, modals, filtering)</li>
      <li>Persisting user data in the browser using <code class="inline-code">localStorage</code></li>
      <li>Integrating a public API to display live external data</li>
      <li><strong>Lab 5:</strong> Build a Smart Study Planner or Expense Tracker web app</li>`,
    "syllabus.m6Week": "Weeks 11–12",
    "syllabus.m6Title": "Module 6: Debugging, Refactoring & Code Security",
    "syllabus.m6Desc": "Learn how to troubleshoot broken AI code, give precise error context, and avoid common security pitfalls.",
    "syllabus.m6Topics": `
      <li>Reading Browser Console errors and feeding exact context back to AI</li>
      <li>Refactoring code into clean, separated HTML / CSS / JS files</li>
      <li>Security basics: protecting API keys and preventing XSS when handling user input</li>
      <li><strong>Lab 6:</strong> Bug Hunt Challenge — locate and fix bugs in a sample app</li>`,
    "syllabus.m7Week": "Week 13",
    "syllabus.m7Title": "Module 7: Git, GitHub & Deploying Live Websites",
    "syllabus.m7Desc": "Publish your local web project to the internet with a shareable live URL and version history.",
    "syllabus.m7Topics": `
      <li>Git fundamentals (Commit, Branch, Push) to safely experiment while Vibe Coding</li>
      <li>Deploying static web apps for free using GitHub Pages, Netlify, or Vercel</li>
      <li>Checking basic SEO, meta tags, and page load performance</li>
      <li><strong>Lab 7:</strong> Deploy your own website live with a working HTTPS link</li>`,
    "syllabus.m8Week": "Weeks 14–15",
    "syllabus.m8Title": "Module 8: Final Vibe Project & Showcase",
    "syllabus.m8Desc": "Apply everything learned to build a real-world web app solving a campus or everyday problem, and present your workflow.",
    "syllabus.m8Topics": `
      <li>Present your project concept, architecture, and Prompt Log</li>
      <li>Live demonstration and Q&A explaining how your code works</li>
      <li>Incorporate peer and instructor feedback to polish your portfolio piece</li>`,
    "playground.title": "Interactive Vibe Prompt Builder",
    "playground.desc": "Choose a project type, visual style, and features to generate a structured prompt ready to use with any AI coding assistant.",
    "playground.q1": "1. Website / App Type",
    "playground.pPortfolio": "Personal Portfolio & Project Showcase",
    "playground.pPlanner": "Study Schedule & Task Planner App",
    "playground.pLanding": "Event / Student Club Landing Page",
    "playground.pQuiz": "Study Notes & Interactive Quiz App",
    "playground.q2": "2. Color Palette & Visual Style",
    "playground.sDarkTech": "Modern Dark Tech (Dark, Purple-Cyan Glow)",
    "playground.sMinimal": "Clean Minimal (Light, Crisp Typography)",
    "playground.sPastel": "Warm Pastel (Friendly, Creative Palette)",
    "playground.sBento": "Bento Grid (Modern Modular Cards)",
    "playground.q3": "3. Additional Features",
    "playground.fResponsive": "Mobile Responsive",
    "playground.fStorage": "Save with localStorage",
    "playground.fTheme": "Dark/Light Toggle",
    "playground.fAnimation": "Micro-animations",
    "playground.copyBtn": "Copy Prompt",
    "playground.copyMini": "Copy",
    "playground.helper": 'Tip: After the AI builds the first version, iterate one improvement at a time—e.g. "increase card spacing" or "add a search bar."',
    "playground.t1Title": "Fix Bugs Without Breaking Existing Features",
    "playground.t1Desc": '"This section throws the following Console error: [paste error]. Briefly explain the root cause and fix only the affected part..."',
    "playground.t2Title": "Upgrade Visual Design & Mobile Polish",
    "playground.t2Desc": '"Refine the UI to look more modern, improve visual hierarchy, balance spacing, and verify mobile responsiveness..."',
    "playground.t3Title": "Review Code Quality Before Submission",
    "playground.t3Desc": '"Review the entire project as a Senior Developer. Suggest key refactors and flag any security or performance issues..."',
    "tools.title": "Course Tools & Tech Stack",
    "tools.desc": "Students get hands-on experience with modern web development tools used across the industry.",
    "tools.t1Desc": "Agentic coding environments where AI plans, edits files, debugs, and understands the entire workspace.",
    "tools.t2Desc": "Core open web standards that run directly in any browser and produce the most reliable AI-generated code.",
    "tools.t3Desc": "Track code history, roll back safely when experimenting with new ideas, and submit weekly labs.",
    "tools.t4Desc": "Publish websites online for free with automatic HTTPS links in just a few clicks.",
    "grading.title": "Assessment & Grading Criteria",
    "grading.desc": "Focused on hands-on execution, code comprehension, and responsible, high-quality AI collaboration.",
    "grading.breakdownTitle": "Total Score Breakdown (100%)",
    "grading.g1": "1. Attendance & Class Participation",
    "grading.g2": "2. Weekly Hands-on Labs (Labs 1–7)",
    "grading.g3": "3. Midterm Practical (Prompt & Debug Challenge)",
    "grading.g4": "4. Final Vibe Project & Live Presentation",
    "grading.policyTitle": "Course AI Usage Policy",
    "grading.policyList": `
      <li><strong>AI assistance is fully encouraged</strong>, provided you can clearly explain how your submitted code works.</li>
      <li><strong>Maintain a Prompt Log</strong> for major assignments to document your problem-solving process.</li>
      <li><strong>No plagiarism</strong> or submitting untested code copied from classmates.</li>
      <li>Passing requirement: minimum total score of <strong>50%</strong> and completion of the Final Project.</li>`,
    "instructor.avatar": "IN",
    "instructor.title": "Course Instructor — AI Vibe Code",
    "instructor.role": "Department of Computer Science & Digital Technology",
    "instructor.bio": "Available to mentor students on project architecture, AI tool workflows, and debugging during class sessions and weekly office hours.",
    "instructor.c1": "🕒 Schedule: Tuesdays 09:00 – 12:00 (Lab Room 302)",
    "instructor.c2": "💬 Office Hours: Thursdays 13:00 – 16:00",
    "instructor.c3": "✉️ Email: instructor@university.ac.th",
    "footer.copy": "Course materials and syllabus for AI-assisted modern web software development.",
    "footer.backToTop": "Back to Top ↑",
    "visual.heroCaption": "Collaborate with an AI assistant to turn ideas into real web interfaces",
    "visual.promptCaption": "From structured prompts to responsive web apps across every device",
    "visual.toolsCaption": "Complete workflow: AI IDE → Git Version Control → Cloud Deploy",
    "toast.promptCopied": "Vibe Prompt copied to clipboard!",
    "toast.templateCopied": "Prompt template copied to clipboard!",
    templates: {
      debug: "This section throws the following Console error: [paste error message]. Please explain the root cause briefly and fix only the affected part without breaking existing features.",
      polish: "Please refine this page's design to look more modern, strengthen visual hierarchy, balance whitespace, and ensure it works smoothly on mobile screens.",
      review: "Please review all code in this project as a Senior Developer. Summarize what should be refactored and check for any security or performance issues."
    },
    promptBuilder: {
      projects: {
        portfolio: "a student personal portfolio and project showcase website",
        planner: "a study schedule and task planner web app",
        landing: "a promotional landing page for a student event or club",
        quiz: "an interactive study notes and online quiz web app"
      },
      styles: {
        darkTech: "Modern Dark Tech with deep dark backgrounds, glassmorphism, and purple-cyan accents",
        minimal: "Clean Minimal with crisp white/gray surfaces and highly readable typography",
        pastel: "Warm Pastel with friendly, approachable creative colors",
        bento: "Bento Grid with clean, modular card-based layout"
      },
      features: {
        responsive: "Fully responsive design for mobile, tablet, and desktop",
        storage: "Automatic client-side data persistence using localStorage",
        theme: "Dark / Light mode theme switcher",
        animation: "Smooth scroll and hover micro-animations"
      },
      build(project, style, features) {
        const list = features.length ? features.map((f) => `- ${f}`).join("\n") : "- Clean, readable, and well-structured code";
        return [
          `Build ${project} using HTML5, CSS3, and Vanilla JavaScript, separated into index.html, style.css, and script.js.`,
          ``,
          `Design Direction:`,
          `- Use a ${style} aesthetic`,
          `- Use clean modern typography with clear visual hierarchy`,
          ``,
          `Required Features & Constraints:`,
          list,
          `- Zero external frameworks required; opening index.html directly in a browser must work immediately`,
          ``,
          `Before writing code, briefly outline the page structure, then generate all files completely.`
        ].join("\n");
      }
    }
  }
};

function t(key) {
  return TRANSLATIONS[currentLang][key] ?? TRANSLATIONS.th[key] ?? key;
}

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initTemplatePicker();
  initFontSizeControl();
  initLanguageToggle();
  initMobileNav();
  initActiveNavOnScroll();
  initSyllabusAccordion();
  initPromptBuilder();
  initTemplateCopyButtons();
  initScrollReveal();
  applyLanguage(currentLang);
});

/* 0.15 Website Template Picker */
const VALID_TEMPLATES = ["cyber", "academic", "terminal", "sunset"];
let currentTemplate = "cyber";

function initTemplatePicker() {
  const picker = document.getElementById("templatePicker");
  const toggleBtn = document.getElementById("templateToggle");
  const options = document.querySelectorAll(".template-option");
  if (!picker || !toggleBtn || !options.length) return;

  const saved = localStorage.getItem("ai-vibe-template");
  currentTemplate = VALID_TEMPLATES.includes(saved) ? saved : "cyber";
  applyTemplate(currentTemplate, false);

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = picker.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  options.forEach((opt) => {
    opt.addEventListener("click", () => {
      const value = opt.getAttribute("data-template-value");
      if (VALID_TEMPLATES.includes(value)) {
        applyTemplate(value, true);
      }
      picker.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!picker.contains(e.target)) {
      picker.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && picker.classList.contains("open")) {
      picker.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}

function applyTemplate(templateId, notify) {
  currentTemplate = templateId;
  document.documentElement.setAttribute("data-template", templateId);
  localStorage.setItem("ai-vibe-template", templateId);

  document.querySelectorAll(".template-option").forEach((opt) => {
    const isSelected = opt.getAttribute("data-template-value") === templateId;
    opt.classList.toggle("active", isSelected);
    opt.setAttribute("aria-checked", String(isSelected));
  });

  if (notify) {
    const nameKey = `template.${templateId}Name`;
    showToast(`${t("template.toastPrefix")}: ${t(nameKey)}`);
  }
}

function syncTemplatePickerUI() {
  const toggleBtn = document.getElementById("templateToggle");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-label", t("template.aria"));
    toggleBtn.setAttribute("title", t("template.aria"));
  }
}

/* 0.25 Font Size Control (85% - 125%) */
const FONT_SIZE_STEPS = [85, 92, 100, 110, 120, 125];
let currentFontSize = 100;

function initFontSizeControl() {
  const decBtn = document.getElementById("fontDecBtn");
  const resetBtn = document.getElementById("fontResetBtn");
  const incBtn = document.getElementById("fontIncBtn");
  if (!decBtn || !incBtn) return;

  const saved = parseInt(localStorage.getItem("ai-vibe-font-size"), 10);
  currentFontSize = FONT_SIZE_STEPS.includes(saved) ? saved : 100;
  applyFontSize(currentFontSize, false);

  decBtn.addEventListener("click", () => {
    const idx = FONT_SIZE_STEPS.indexOf(currentFontSize);
    if (idx > 0) applyFontSize(FONT_SIZE_STEPS[idx - 1], true);
  });

  incBtn.addEventListener("click", () => {
    const idx = FONT_SIZE_STEPS.indexOf(currentFontSize);
    if (idx < FONT_SIZE_STEPS.length - 1) applyFontSize(FONT_SIZE_STEPS[idx + 1], true);
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      applyFontSize(100, true);
    });
  }
}

function applyFontSize(size, notify) {
  currentFontSize = size;
  document.documentElement.style.fontSize = `${size}%`;
  localStorage.setItem("ai-vibe-font-size", String(size));
  syncFontSizeUI();
  if (notify) {
    showToast(`${t("font.toastPrefix")}: ${size}%`);
  }
}

function syncFontSizeUI() {
  const group = document.querySelector(".font-size-control");
  const decBtn = document.getElementById("fontDecBtn");
  const resetBtn = document.getElementById("fontResetBtn");
  const incBtn = document.getElementById("fontIncBtn");
  if (!decBtn || !incBtn) return;

  const idx = FONT_SIZE_STEPS.indexOf(currentFontSize);
  decBtn.disabled = idx <= 0;
  incBtn.disabled = idx >= FONT_SIZE_STEPS.length - 1;

  if (group) group.setAttribute("aria-label", t("font.groupAria"));
  decBtn.setAttribute("aria-label", t("font.decAria"));
  decBtn.setAttribute("title", t("font.decAria"));
  incBtn.setAttribute("aria-label", t("font.incAria"));
  incBtn.setAttribute("title", t("font.incAria"));
  if (resetBtn) {
    resetBtn.setAttribute("aria-label", t("font.resetAria"));
    resetBtn.setAttribute("title", `${t("font.resetAria")} (${currentFontSize}%)`);
  }
}

/* 0. Day / Night Theme Toggle */
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggle");
  const root = document.documentElement;
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem("ai-vibe-theme") || "dark";
  root.setAttribute("data-theme", savedTheme);
  syncThemeButtonUI();

  toggleBtn.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    localStorage.setItem("ai-vibe-theme", next);
    root.setAttribute("data-theme", next);
    syncThemeButtonUI();
  });
}

function syncThemeButtonUI() {
  const toggleBtn = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  if (!toggleBtn) return;

  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  if (themeIcon) themeIcon.textContent = isLight ? "🌙" : "☀️";
  if (themeLabel) themeLabel.textContent = isLight ? t("theme.toDark") : t("theme.toLight");
  toggleBtn.setAttribute("aria-label", isLight ? t("theme.ariaToDark") : t("theme.ariaToLight"));
}

/* 0.5 Language Switcher (TH / EN) */
function initLanguageToggle() {
  const langBtn = document.getElementById("langToggle");
  if (!langBtn) return;

  langBtn.addEventListener("click", () => {
    currentLang = currentLang === "th" ? "en" : "th";
    localStorage.setItem("ai-vibe-lang", currentLang);
    applyLanguage(currentLang);
  });
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "th";
  document.documentElement.setAttribute("lang", currentLang);
  document.title = t("pageTitle");

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t("pageDesc"));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && TRANSLATIONS[currentLang][key] !== undefined) {
      el.textContent = TRANSLATIONS[currentLang][key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key && TRANSLATIONS[currentLang][key] !== undefined) {
      el.innerHTML = TRANSLATIONS[currentLang][key];
    }
  });

  const langLabel = document.getElementById("langLabel");
  const langBtn = document.getElementById("langToggle");
  if (langLabel) langLabel.textContent = t("lang.nextLabel");
  if (langBtn) langBtn.setAttribute("aria-label", t("lang.aria"));

  syncThemeButtonUI();
  syncTemplatePickerUI();
  syncFontSizeUI();
  syncToggleAllLabel();
  renderPrompt();
}

/* 1. Mobile Navigation */
function initMobileNav() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* 2. Active Section Highlighting in Navbar */
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* 3. Interactive Syllabus Accordion */
function initSyllabusAccordion() {
  const items = document.querySelectorAll(".accordion-item");
  const toggleAllBtn = document.getElementById("toggleAllModules");

  items.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    if (!header) return;

    header.addEventListener("click", () => {
      const isOpen = item.classList.toggle("is-open");
      header.setAttribute("aria-expanded", String(isOpen));
      syncToggleAllLabel();
    });
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener("click", () => {
      const allOpen = Array.from(items).every((el) => el.classList.contains("is-open"));
      items.forEach((item) => {
        item.classList.toggle("is-open", !allOpen);
        const header = item.querySelector(".accordion-header");
        if (header) header.setAttribute("aria-expanded", String(!allOpen));
      });
      syncToggleAllLabel();
    });
  }

  syncToggleAllLabel();
}

function syncToggleAllLabel() {
  const items = document.querySelectorAll(".accordion-item");
  const toggleAllBtn = document.getElementById("toggleAllModules");
  if (!toggleAllBtn || !items.length) return;
  const allOpen = Array.from(items).every((el) => el.classList.contains("is-open"));
  toggleAllBtn.textContent = allOpen ? t("syllabus.collapseAll") : t("syllabus.expandAll");
}

/* 4. Interactive Vibe Prompt Builder */
function initPromptBuilder() {
  const projectType = document.getElementById("projectType");
  const designStyle = document.getElementById("designStyle");
  const checkboxes = document.querySelectorAll(".checkbox-grid input[type='checkbox']");
  const promptOutput = document.getElementById("promptOutput");
  const copyBtn = document.getElementById("copyPromptBtn");

  if (!projectType || !designStyle || !promptOutput) return;

  projectType.addEventListener("change", renderPrompt);
  designStyle.addEventListener("change", renderPrompt);
  checkboxes.forEach((cb) => cb.addEventListener("change", renderPrompt));

  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      copyToClipboard(promptOutput.textContent, t("toast.promptCopied"));
    });
  }

  renderPrompt();
}

function renderPrompt() {
  const projectType = document.getElementById("projectType");
  const designStyle = document.getElementById("designStyle");
  const checkboxes = document.querySelectorAll(".checkbox-grid input[type='checkbox']");
  const promptOutput = document.getElementById("promptOutput");
  if (!projectType || !designStyle || !promptOutput) return;

  const pb = TRANSLATIONS[currentLang].promptBuilder;
  const projectText = pb.projects[projectType.value] || pb.projects.portfolio;
  const styleText = pb.styles[designStyle.value] || pb.styles.darkTech;
  const selectedFeatures = Array.from(checkboxes)
    .filter((cb) => cb.checked)
    .map((cb) => pb.features[cb.value])
    .filter(Boolean);

  promptOutput.textContent = pb.build(projectText, styleText, selectedFeatures);
}

/* 5. Quick Copy Template Cards */
function initTemplateCopyButtons() {
  document.querySelectorAll(".copy-mini").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-template-key");
      const text = key ? TRANSLATIONS[currentLang].templates[key] : null;
      if (text) {
        copyToClipboard(text, t("toast.templateCopied"));
      }
    });
  });
}

/* Clipboard Helper + Toast */
let toastTimer;

function copyToClipboard(text, message) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => showToast(message)).catch(() => fallbackCopy(text, message));
  } else {
    fallbackCopy(text, message);
  }
}

function fallbackCopy(text, message) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand("copy");
    showToast(message);
  } finally {
    document.body.removeChild(textarea);
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

/* 6. Scroll Reveal Animation */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => observer.observe(el));
}
