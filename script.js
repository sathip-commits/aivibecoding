/* =========================================================
   AI Vibe Code — Interactive Behaviors & TH/EN i18n
   ========================================================= */

let currentLang = localStorage.getItem("ai-vibe-lang") === "en" ? "en" : "th";

const TRANSLATIONS = {
  th: {
    pageTitle: "AI Vibe Code | รายวิชาการพัฒนาซอฟต์แวร์ด้วยพลัง AI",
    pageDesc: "เว็บไซต์รายวิชา AI Vibe Code (CS-204) เรียนรู้แนวคิด เครื่องมือ และเทคนิคการเขียน Prompt เพื่อสร้างซอฟต์แวร์และเว็บแอปพลิเคชันร่วมกับ AI",
    "nav.about": "เกี่ยวกับวิชา",
    "nav.syllabus": "บทเรียน",
    "nav.playground": "Prompt Lab",
    "nav.tuter": "Tutor",
    "nav.tools": "เครื่องมือ",
    "nav.showcase": "โปรเจกต์",
    "nav.grading": "เกณฑ์คะแนน",
    "nav.quiz": "แบบทดสอบ",
    "nav.checkin": "เช็กชื่อ",
    "nav.faq": "FAQ",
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
    "template.cyberName": "Cyber Aurora",
    "template.cyberDesc": "อินดิโก้-ฟ้ามินต์ โมเดิร์นพรีเมียม",
    "template.oceanName": "Royal Ocean",
    "template.oceanDesc": "น้ำเงินทะเลลึก-เทอร์ควอยซ์ สบายตา",
    "template.sakuraName": "Sakura Lavender",
    "template.sakuraDesc": "ชมพูซากุระ-ลาเวนเดอร์ ละมุนทันสมัย",
    "template.academicName": "Academic Classic",
    "template.academicDesc": "วิชาการ เรียบหรู น้ำเงิน-ทอง",
    "template.terminalName": "Matrix Terminal",
    "template.terminalDesc": "สาย Dev คมชัด โทนเขียวคอนโซล",
    "template.sunsetName": "Sunset Creative",
    "template.sunsetDesc": "ครีเอทีฟ อบอุ่น ส้ม-ชมพู ขอบมน",
    "template.candyName": "🍬 Candy Pop",
    "template.candyDesc": "ลูกกวาด ชมพู-ฟ้า-เหลือง ขอบมนสดใส",
    "template.spaceName": "🚀 Deep Space",
    "template.spaceDesc": "อวกาศ เนบิวลาม่วง-ดาวทอง พื้นหลังหมู่ดาว",
    "template.pixelName": "👾 Retro Pixel",
    "template.pixelDesc": "พิกเซลอาร์เคด 8-Bit ขอบเหลี่ยม เงาแข็ง",
    "template.forestName": "🌲 Adventure Forest",
    "template.forestDesc": "ป่าผจญภัย เขียวมรกต-ทองกองไฟ",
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
    "showcase.title": "ไอเดียและตัวอย่างโปรเจกต์นักศึกษา",
    "showcase.desc": "ตัวอย่างผลงานที่สร้างได้จริงในรายวิชา พร้อมปุ่มคัดลอก Starter Prompt เพื่อนำไปต่อยอด",
    "showcase.fAll": "ทั้งหมด",
    "showcase.fStudy": "การเรียน",
    "showcase.fCampus": "ชีวิตมหาลัย",
    "showcase.fProd": "Productivity",
    "showcase.levelEasy": "ระดับเริ่มต้น",
    "showcase.levelMid": "ระดับกลาง",
    "showcase.copyStarter": "คัดลอก Prompt",
    "showcase.p1Title": "Flashcard & Smart Quiz Helper",
    "showcase.p1Desc": "เว็บสร้างบัตรคำศัพท์และแบบทดสอบจำลองข้อสอบ พร้อมระบบนับคะแนนและบันทึกสถิติการทบทวนในเครื่อง",
    "showcase.p2Title": "Campus Event & Club Hub",
    "showcase.p2Desc": "เว็บศูนย์รวมกิจกรรมชมรม ค้นหาตามหมวดหมู่ บุ๊กมาร์กกิจกรรมที่สนใจ และแชร์ลิงก์ผ่าน QR Code ได้",
    "showcase.p3Title": "Pomodoro Focus & Task Board",
    "showcase.p3Desc": "ตัวจับเวลาโฟกัสอ่านหนังสือแบบ Pomodoro คู่กับรายการงานที่ต้องทำ พร้อมเสียงแจ้งเตือนและธีมสบายตา",
    "showcase.p4Title": "Student Budget & Expense Tracker",
    "showcase.p4Desc": "บันทึกรายรับ-รายจ่ายประจำเดือนของนักศึกษา สรุปยอดแยกหมวดหมู่ด้วยกราฟและส่งออกข้อมูลเป็น CSV",
    "faq.title": "คำถามที่พบบ่อย",
    "faq.desc": "คำตอบสำหรับข้อสงสัยยอดฮิตก่อนลงทะเบียนและระหว่างเรียนรายวิชา AI Vibe Code",
    "faq.q1": "ไม่มีพื้นฐานการเขียนโปรแกรมเลย สามารถเรียนวิชานี้ได้ไหม?",
    "faq.a1": "เรียนได้แน่นอนครับ วิชานี้ออกแบบมาสำหรับผู้เริ่มต้นโดยเฉพาะ ไม่มีวิชาบังคับก่อน โดยจะปูพื้นฐานแนวคิดเว็บ (HTML/CSS/JS) ควบคู่กับการสื่อสารสั่งงาน AI ทีละขั้นตอน",
    "faq.q2": "จำเป็นต้องเสียเงินสมัครเครื่องมือ AI แบบ Pro หรือไม่?",
    "faq.a2": "ไม่จำเป็นครับ เครื่องมือ AI Coding ยุคใหม่และบริการ Deploy (เช่น GitHub Pages, Vercel, Netlify) มีแพ็กเกจฟรีและสิทธิ์สำหรับนักศึกษาที่เพียงพอต่อการทำ Lab และโปรเจกต์จบทั้งหมด",
    "faq.q3": "คอมพิวเตอร์หรือโน้ตบุ๊กสเปกธรรมดาใช้เรียนได้หรือเปล่า?",
    "faq.a3": "ใช้ได้สบายครับ เพราะโมเดล AI ประมวลผลบนคลาวด์ และโปรเจกต์ในรายวิชาเป็นเว็บมาตรฐาน HTML/CSS/JS ที่รันบนเบราว์เซอร์ได้ทันที ไม่ต้องใช้การ์ดจอแรงๆ นอกจากนี้ในห้อง Lab 302 ยังมีเครื่องคอมพิวเตอร์เตรียมไว้ให้ด้วย",
    "faq.q4": "ถ้าให้ AI เขียนโค้ดให้ทั้งหมด อาจารย์จะให้คะแนนจากอะไร?",
    "faq.a4": "ประเมินจากคุณภาพของผลลัพธ์ การใช้งานได้จริงโดยไม่มีบั๊ก ความชัดเจนของ Prompt Log ที่แสดงกระบวนการคิด และการที่ผู้เรียนสามารถอธิบายโครงสร้างและการทำงานของโค้ดที่ส่งได้อย่างเข้าใจครับ",
    showcasePrompts: {
      flashcard: "ช่วยสร้างเว็บแอป Flashcard & Smart Quiz Helper ด้วย HTML/CSS/JS ที่ให้ผู้ใช้เพิ่มชุดคำศัพท์ พลิกการ์ดทบทวน ทดสอบแบบปรนัยพร้อมนับคะแนน และบันทึกข้อมูลใน localStorage",
      campus: "ช่วยสร้างเว็บ Campus Event & Club Hub ด้วย HTML/CSS/JS แสดงรายการกิจกรรมชมรม มีช่องค้นหา ตัวกรองหมวดหมู่ ปุ่มบุ๊กมาร์กกิจกรรมที่สนใจ และรองรับหน้าจอมือถือ",
      pomodoro: "ช่วยสร้างเว็บ Pomodoro Focus & Task Board ด้วย HTML/CSS/JS ที่มีนาฬิกานับถอยหลัง 25/5 นาที รายการ To-Do ที่ติ๊กเสร็จได้ และปุ่มสลับโหมดกลางวัน/กลางคืน",
      budget: "ช่วยสร้างเว็บ Student Budget & Expense Tracker ด้วย HTML/CSS/JS สำหรับบันทึกรายรับ-รายจ่าย แยกหมวดหมู่ แสดงสรุปยอดและกราฟแท่ง พร้อมปุ่มส่งออกเป็นไฟล์ CSV"
    },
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
    "qr.title": "สแกนเข้าสู่เว็บไซต์",
    "qr.enlarge": "ขยายเต็มจอ",
    "qr.copyUrl": "คัดลอกลิงก์",
    "qr.download": "ดาวน์โหลด QR",
    "qr.modalTitle": "สแกน QR Code เพื่อเข้าสู่เว็บไซต์รายวิชา",
    "qr.copiedToast": "คัดลอกลิงก์เว็บไซต์เรียบร้อยแล้ว!",
    "progress.label": "ความคืบหน้าการเรียนของคุณ",
    "progress.markDone": "ทำเครื่องหมายว่าเรียนบทนี้แล้ว",
    "progress.allDoneToast": "ยินดีด้วย! คุณติ๊กเรียนครบทั้ง 8 บทเรียนแล้ว 🎉",
    "backToTop.aria": "กลับขึ้นด้านบน",
    "checkin.title": "บันทึกการเข้าเรียนอัตโนมัติ",
    "checkin.desc": "กรอกรหัสนักศึกษาและชื่อ-นามสกุล เพื่อบันทึก วันที่ เวลา และข้อมูลลงใน Google Sheet รายวิชาโดยอัตโนมัติ",
    "checkin.dateLabel": "วันที่",
    "checkin.timeLabel": "เวลาปัจจุบัน",
    "checkin.studentIdLabel": "รหัสนักศึกษา",
    "checkin.studentIdPlaceholder": "เช่น 6712345678",
    "checkin.fullNameLabel": "ชื่อ-นามสกุล",
    "checkin.fullNamePlaceholder": "เช่น สมชาย ใจดี",
    "checkin.submitBtn": "บันทึกเข้าเรียนอัตโนมัติ",
    "checkin.openSheet": "เปิด Google Sheet ↗",
    "checkin.adminReport": "🔐 Admin รายงานผล",
    "checkin.rollCall": "📋 เช็คชื่อรายห้อง (225 ห้อง)",
    "checkin.configSummary": "ตั้งค่า Google Apps Script Web App URL (สำหรับผู้สอน)",
    "checkin.saveUrl": "บันทึก URL",
    "checkin.configHint": "นำโค้ดในไฟล์ google-apps-script.gs ไป Deploy เป็น Web App (Anyone) ใน Google Sheet แล้ววาง URL ที่นี่",
    "checkin.logTitle": "ประวัติการบันทึกล่าสุด",
    "checkin.clearLog": "ล้างรายการ",
    "checkin.colDate": "วันที่",
    "checkin.colTime": "เวลา",
    "checkin.colId": "รหัสนักศึกษา",
    "checkin.colName": "ชื่อ-นามสกุล",
    "checkin.colStatus": "สถานะ",
    "checkin.empty": "ยังไม่มีรายการบันทึก",
    "checkin.statusSynced": "ส่งเข้า Sheet แล้ว",
    "checkin.statusLocal": "บันทึกในเครื่อง",
    "checkin.sending": "กำลังส่งข้อมูลไปยัง Google Sheet...",
    "checkin.msgSynced": "✓ บันทึกข้อมูลเข้า Google Sheet เรียบร้อยแล้ว!",
    "checkin.msgLocal": "✓ บันทึกในเครื่องแล้ว (กรุณาตั้งค่า Apps Script Web App URL เพื่อส่งเข้า Google Sheet อัตโนมัติ)",
    "checkin.urlSaved": "บันทึก Google Apps Script URL เรียบร้อยแล้ว!",
    "quiz.title": "แบบทดสอบวัดความเข้าใจ (10 ข้อ)",
    "quiz.desc": "ทดสอบความรู้รายวิชา AI Vibe Code ครบทั้ง 8 บทเรียน พร้อมตรวจคะแนนทันที เฉลยละเอียด และบันทึกผลคะแนนเข้า Google Sheet",
    "quiz.bestScoreLabel": "คะแนนสูงสุดของคุณ",
    "quiz.prev": "← ข้อก่อนหน้า",
    "quiz.next": "ข้อถัดไป →",
    "quiz.submit": "ส่งคำตอบและตรวจคะแนน",
    "quiz.retry": "ทำแบบทดสอบใหม่",
    "quiz.toggleReview": "ดูเฉลยทั้ง 10 ข้อ",
    "quiz.hideReview": "ซ่อนเฉลย",
    "quiz.counter": "ข้อที่ {cur} / {total}",
    "quiz.answered": "ตอบแล้ว {done} / {total} ข้อ",
    "quiz.incompleteToast": "กรุณาตอบให้ครบทั้ง 10 ข้อก่อนส่งคำตอบ (ตอบแล้ว {done}/10)",
    "quiz.gradeExcellent": "ยอดเยี่ยม (ระดับ A)",
    "quiz.gradeGood": "ผ่านเกณฑ์ดี (ระดับ B)",
    "quiz.gradePass": "ผ่านเกณฑ์ (ระดับ C)",
    "quiz.gradeReview": "ควรทบทวนเนื้อหาเพิ่ม",
    "quiz.headlinePass": "เก่งมาก! คุณเข้าใจแนวคิด AI Vibe Coding เป็นอย่างดี",
    "quiz.headlineReview": "ลองทบทวนเฉลยด้านล่างแล้วกลับมาทำใหม่อีกครั้งนะครับ",
    "quiz.syncedSheet": "✓ บันทึกผลคะแนนของคุณ ({score}/10) เข้า Google Sheet เรียบร้อยแล้ว",
    "quiz.notSyncedNoInfo": "หากต้องการบันทึกคะแนนเข้า Google Sheet กรุณากรอกรหัสนักศึกษาและชื่อ-นามสกุลด้านบนก่อนส่งคำตอบ",
    "quiz.yourAnswer": "คำตอบของคุณ:",
    "quiz.correctAnswer": "เฉลยที่ถูกต้อง:",
    "tuter.title": "Tutor — ผู้ช่วยติวเตอร์ AI ถาม-ตอบได้ทุกเรื่อง",
    "tuter.desc": "ถาม-ตอบได้ทุกเนื้อหา ทุกวิชา ตั้งแต่การเขียนโค้ด อธิบายบทเรียน สรุปความรู้ ไปจนถึงคำถามทั่วไป ขับเคลื่อนด้วย Google Gemini รุ่นล่าสุด",
    "tuter.modelLabel": "เลือกโมเดล Google Gemini",
    "tuter.keyLabel": "Google API Key (บันทึกเฉพาะในเครื่องของคุณ)",
    "tuter.keyOptionalSummary": "ใช้ API Key ส่วนตัว (ไม่บังคับ — ทุกคนใช้ผ่านเซิร์ฟเวอร์กลางได้ทันที)",
    "tuter.keyPlaceholder": "วาง Google API Key (AQ... หรือ AIza...)",
    "tuter.saveKey": "บันทึก Key",
    "tuter.inputPlaceholder": "พิมพ์คำถามที่อยากให้ Tutor ช่วยอธิบายได้ทุกเรื่อง...",
    "tuter.send": "ถาม Tutor",
    "tuter.clear": "ล้างแชท",
    "tuter.securityNote": "หมายเหตุความปลอดภัย: API Key จะถูกเก็บไว้เฉพาะในเบราว์เซอร์ของคุณ (localStorage) หรือเรียกผ่าน Google Apps Script โดยไม่เปิดเผยคีย์ในโค้ดสาธารณะ",
    "tuter.welcome": "สวัสดีครับ! ผมคือ Tutor (ขับเคลื่อนด้วย Google Gemini) พร้อมช่วยอธิบายเนื้อหา ตอบคำถาม สรุปบทเรียน หรือช่วยเขียนโค้ดได้ทุกเรื่องครับ พิมพ์คำถามด้านล่างได้เลย!",
    "tuter.keySaved": "บันทึก Google API Key ในเครื่องเรียบร้อยแล้ว!",
    "tuter.needKey": "กรุณาวาง Google API Key ในช่องด้านบนแล้วกด 'บันทึก Key' ก่อนเริ่มถาม Tutor ครับ",
    "tuter.thinking": "Tutor กำลังคิดคำตอบด้วย Gemini...",
    heroTypingSamples: [
      "สร้างเว็บแอปจัดการตารางเรียน รองรับ Dark Mode และบันทึกข้อมูลอัตโนมัติ...",
      "ออกแบบ Portfolio นักศึกษาแบบ Modern Tech พร้อมปุ่มสลับภาษา ไทย/อังกฤษ...",
      "เพิ่มระบบกรองหมวดหมู่และสร้าง QR Code สำหรับแชร์หน้าเว็บในห้องเรียน..."
    ],
    "footer.copy": "เอกสารประกอบการสอนและแผนการเรียนรู้รายวิชาการพัฒนาซอฟต์แวร์ร่วมกับ AI",
    "footer.admin": "🔐 ระบบ Admin",
    "footer.rollCall": "📋 เช็คชื่อรายห้อง",
    "footer.backToTop": "กลับขึ้นด้านบน ↑",
    "visual.heroCaption": "ทำงานร่วมกับ AI Assistant เพื่อเปลี่ยนไอเดียให้เป็นหน้าเว็บจริง",
    "visual.promptCaption": "จากข้อความ Prompt สู่หน้าเว็บ Responsive บนทุกอุปกรณ์",
    "visual.toolsCaption": "เวิร์กโฟลว์ครบวงจร: AI IDE → Git Version Control → Cloud Deploy",
    "chat.fab": "ถามข้อมูลวิชา",
    "chat.title": "ผู้ช่วยรายวิชา CS-204",
    "chat.subtitle": "ตอบเฉพาะข้อมูลในเว็บไซต์นี้",
    "chat.placeholder": "ถามเกี่ยวกับรายวิชา เช่น เกณฑ์คะแนน, บทที่ 3...",
    "chat.send": "ส่ง",
    "chat.welcome": "สวัสดีครับ! ผมเป็นผู้ช่วยรายวิชา AI Vibe Code (CS-204)\nสามารถสอบถามได้เฉพาะข้อมูลที่มีในเว็บไซต์นี้ เช่น รหัสวิชา บทเรียนทั้ง 8 บท เครื่องมือ เกณฑ์คะแนน ข้อตกลงการใช้ AI หรือเวลาเรียนและข้อมูลผู้สอนครับ",
    "chat.outOfScope": "ขออภัยครับ ผมสามารถตอบได้เฉพาะข้อมูลที่มีอยู่ในเว็บไซต์รายวิชา AI Vibe Code (CS-204) เท่านั้น\n\nลองถามเกี่ยวกับหัวข้อเหล่านี้ได้ครับ:\n• รหัสวิชา หน่วยกิต และวิชาบังคับก่อน\n• เนื้อหาบทเรียน (บทที่ 1–8)\n• เกณฑ์คะแนนและข้อตกลงการใช้ AI\n• เครื่องมือที่ใช้ในรายวิชา / Prompt Lab\n• เวลาเรียน ห้องเรียน และช่องทางติดต่อผู้สอน",
    "chat.greeting": "สวัสดีครับ! ยินดีช่วยตอบข้อมูลรายวิชา AI Vibe Code (CS-204) ครับ ต้องการทราบเรื่องใดในเว็บไซต์นี้ถามมาได้เลยครับ",
    "chat.thanks": "ยินดีครับ! หากมีคำถามเพิ่มเติมเกี่ยวกับรายวิชา AI Vibe Code (CS-204) สอบถามได้ตลอดครับ",
    "chat.exportedToast": "ส่งออกประวัติการสนทนา Chatbot เรียบร้อยแล้ว!",
    "chat.emptyExportToast": "ยังไม่มีประวัติการสนทนาสำหรับส่งออก",
    "chat.quickReplies": [
      "รหัสวิชาและหน่วยกิต",
      "เรียนทั้งหมดกี่บท?",
      "เกณฑ์การให้คะแนน",
      "ข้อตกลงการใช้ AI",
      "เวลาเรียนและติดต่อผู้สอน"
    ],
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
    "nav.tuter": "Tutor",
    "nav.tools": "Tools",
    "nav.showcase": "Projects",
    "nav.grading": "Grading",
    "nav.quiz": "Quiz",
    "nav.checkin": "Check-In",
    "nav.faq": "FAQ",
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
    "template.cyberName": "Cyber Aurora",
    "template.cyberDesc": "Premium indigo & aqua-mint glow",
    "template.oceanName": "Royal Ocean",
    "template.oceanDesc": "Deep sea blue & refreshing teal",
    "template.sakuraName": "Sakura Lavender",
    "template.sakuraDesc": "Soft sakura pink & lavender plum",
    "template.academicName": "Academic Classic",
    "template.academicDesc": "Clean university blue & gold",
    "template.terminalName": "Matrix Terminal",
    "template.terminalDesc": "Crisp developer console green",
    "template.sunsetName": "Sunset Creative",
    "template.sunsetDesc": "Warm orange-rose rounded cards",
    "template.candyName": "🍬 Candy Pop",
    "template.candyDesc": "Sweet bubblegum pink, sky & lemon",
    "template.spaceName": "🚀 Deep Space",
    "template.spaceDesc": "Cosmic nebula purple, gold & starfield",
    "template.pixelName": "👾 Retro Pixel",
    "template.pixelDesc": "8-Bit arcade edges & hard pixel shadows",
    "template.forestName": "🌲 Adventure Forest",
    "template.forestDesc": "Emerald moss & campfire amber gold",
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
    "showcase.title": "Student Project Ideas & Showcase",
    "showcase.desc": "Real-world web apps you can build in this course—complete with one-click starter prompts.",
    "showcase.fAll": "All",
    "showcase.fStudy": "Study",
    "showcase.fCampus": "Campus Life",
    "showcase.fProd": "Productivity",
    "showcase.levelEasy": "Beginner",
    "showcase.levelMid": "Intermediate",
    "showcase.copyStarter": "Copy Prompt",
    "showcase.p1Title": "Flashcard & Smart Quiz Helper",
    "showcase.p1Desc": "Create custom study flashcards and practice quizzes with score tracking and local progress saving.",
    "showcase.p2Title": "Campus Event & Club Hub",
    "showcase.p2Desc": "Discover student club activities with live search, category filtering, bookmarks, and QR sharing.",
    "showcase.p3Title": "Pomodoro Focus & Task Board",
    "showcase.p3Desc": "Stay focused with a 25/5 Pomodoro timer paired with a clean task checklist and Dark/Light themes.",
    "showcase.p4Title": "Student Budget & Expense Tracker",
    "showcase.p4Desc": "Log monthly student income and expenses, view category summaries, and export records to CSV.",
    "faq.title": "Frequently Asked Questions",
    "faq.desc": "Quick answers to common questions before enrolling and throughout AI Vibe Code.",
    "faq.q1": "Can I take this course with zero programming experience?",
    "faq.a1": "Absolutely! There are no prerequisites. We teach core web concepts (HTML/CSS/JS) step by step alongside effective AI prompting.",
    "faq.q2": "Do I need to pay for Pro AI subscriptions?",
    "faq.a2": "No paid plans are required. Free tiers and student benefits for modern AI coding tools and hosting (GitHub Pages, Vercel, Netlify) cover all labs and the final project.",
    "faq.q3": "Will a standard laptop be enough for this course?",
    "faq.a3": "Yes! AI models run in the cloud and all course web apps run directly in a standard web browser—no powerful GPU needed. Computers are also provided in Lab Room 302.",
    "faq.q4": "If AI helps write the code, how are assignments graded?",
    "faq.a4": "Grading focuses on working quality without bugs, the clarity of your Prompt Log showing your design process, and your ability to explain how your submitted code works.",
    showcasePrompts: {
      flashcard: "Build a Flashcard & Smart Quiz Helper web app using HTML/CSS/JS where users can add cards, flip to study, take multiple-choice quizzes with scoring, and persist data in localStorage.",
      campus: "Build a Campus Event & Club Hub web app using HTML/CSS/JS featuring event cards, search bar, category filters, bookmarking, and full mobile responsiveness.",
      pomodoro: "Build a Pomodoro Focus & Task Board web app using HTML/CSS/JS with a 25/5 countdown timer, interactive task checklist, and Dark/Light theme support.",
      budget: "Build a Student Budget & Expense Tracker web app using HTML/CSS/JS to log income/expenses by category, display visual summaries, and export data to CSV."
    },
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
    "qr.title": "Scan to Open Website",
    "qr.enlarge": "Enlarge",
    "qr.copyUrl": "Copy URL",
    "qr.download": "Download QR",
    "qr.modalTitle": "Scan QR Code to Visit Course Website",
    "qr.copiedToast": "Website URL copied to clipboard!",
    "progress.label": "Your Study Progress",
    "progress.markDone": "Mark this module as completed",
    "progress.allDoneToast": "Congrats! You completed all 8 modules 🎉",
    "backToTop.aria": "Back to top",
    "checkin.title": "Automatic Attendance Check-In",
    "checkin.desc": "Enter your Student ID and Full Name to automatically log Date, Time, and your info into the course Google Sheet.",
    "checkin.dateLabel": "Date",
    "checkin.timeLabel": "Current Time",
    "checkin.studentIdLabel": "Student ID",
    "checkin.studentIdPlaceholder": "e.g. 6712345678",
    "checkin.fullNameLabel": "Full Name",
    "checkin.fullNamePlaceholder": "e.g. Somchai Jaidee",
    "checkin.submitBtn": "Auto Check-In Now",
    "checkin.openSheet": "Open Google Sheet ↗",
    "checkin.adminReport": "🔐 Admin Report",
    "checkin.rollCall": "📋 Roll-Call (225 Rooms)",
    "checkin.configSummary": "Configure Google Apps Script Web App URL (Instructor)",
    "checkin.saveUrl": "Save URL",
    "checkin.configHint": "Deploy google-apps-script.gs as a Web App (Anyone) in your Google Sheet and paste the URL here.",
    "checkin.logTitle": "Recent Check-In Log",
    "checkin.clearLog": "Clear",
    "checkin.colDate": "Date",
    "checkin.colTime": "Time",
    "checkin.colId": "Student ID",
    "checkin.colName": "Full Name",
    "checkin.colStatus": "Status",
    "checkin.empty": "No check-in records yet",
    "checkin.statusSynced": "Synced to Sheet",
    "checkin.statusLocal": "Saved Locally",
    "checkin.sending": "Sending record to Google Sheet...",
    "checkin.msgSynced": "✓ Attendance synced to Google Sheet successfully!",
    "checkin.msgLocal": "✓ Saved locally (set your Apps Script Web App URL below to sync directly to Google Sheet)",
    "checkin.urlSaved": "Google Apps Script URL saved!",
    "quiz.title": "Knowledge Assessment Quiz (10 Questions)",
    "quiz.desc": "Test your understanding across all 8 AI Vibe Code modules with instant scoring, detailed explanations, and Google Sheet logging.",
    "quiz.bestScoreLabel": "Your Best Score",
    "quiz.prev": "← Previous",
    "quiz.next": "Next →",
    "quiz.submit": "Submit & Grade Quiz",
    "quiz.retry": "Retake Quiz",
    "quiz.toggleReview": "Review All 10 Answers",
    "quiz.hideReview": "Hide Review",
    "quiz.counter": "Question {cur} / {total}",
    "quiz.answered": "Answered {done} / {total}",
    "quiz.incompleteToast": "Please answer all 10 questions before submitting ({done}/10 answered)",
    "quiz.gradeExcellent": "Excellent (Grade A)",
    "quiz.gradeGood": "Good Pass (Grade B)",
    "quiz.gradePass": "Passed (Grade C)",
    "quiz.gradeReview": "Needs Review",
    "quiz.headlinePass": "Great job! You have a strong grasp of AI Vibe Coding.",
    "quiz.headlineReview": "Check the explanations below and try again anytime!",
    "quiz.syncedSheet": "✓ Your quiz score ({score}/10) was logged to Google Sheet!",
    "quiz.notSyncedNoInfo": "Tip: Fill in your Student ID and Full Name above before submitting to log your score to Google Sheet.",
    "quiz.yourAnswer": "Your answer:",
    "quiz.correctAnswer": "Correct answer:",
    "tuter.title": "Tutor — AI Tutor for Any Subject & Question",
    "tuter.desc": "Ask about any topic—coding, course concepts, summaries, or general knowledge—powered by the latest Google Gemini models.",
    "tuter.modelLabel": "Google Gemini Model",
    "tuter.keyLabel": "Google API Key (stored locally in your browser)",
    "tuter.keyOptionalSummary": "Use personal API Key (optional — shared proxy works for everyone)",
    "tuter.keyPlaceholder": "Paste Google API Key (AQ... or AIza...)",
    "tuter.saveKey": "Save Key",
    "tuter.inputPlaceholder": "Ask Tutor anything you want to learn...",
    "tuter.send": "Ask Tutor",
    "tuter.clear": "Clear",
    "tuter.securityNote": "Security note: Your API key is stored only in your browser (localStorage) or proxied via Google Apps Script—never exposed in public source code.",
    "tuter.welcome": "Hello! I'm Tutor (powered by Google Gemini). Ask me anything about coding, study topics, summaries, or general knowledge!",
    "tuter.keySaved": "Google API Key saved locally!",
    "tuter.needKey": "Please paste your Google API Key above and click 'Save Key' before asking Tutor.",
    "tuter.thinking": "Tutor is thinking with Gemini...",
    heroTypingSamples: [
      "Build a study schedule web app with Dark Mode and automatic local saving...",
      "Design a modern student portfolio with a Thai / English language switcher...",
      "Add category filtering and a scannable QR code to share the site in class..."
    ],
    "footer.copy": "Course materials and syllabus for AI-assisted modern web software development.",
    "footer.admin": "🔐 Admin Report",
    "footer.rollCall": "📋 Classroom Roll-Call",
    "footer.backToTop": "Back to Top ↑",
    "visual.heroCaption": "Collaborate with an AI assistant to turn ideas into real web interfaces",
    "visual.promptCaption": "From structured prompts to responsive web apps across every device",
    "visual.toolsCaption": "Complete workflow: AI IDE → Git Version Control → Cloud Deploy",
    "chat.fab": "Course Bot",
    "chat.title": "CS-204 Course Assistant",
    "chat.subtitle": "Answers strictly from this website",
    "chat.placeholder": "Ask about CS-204, e.g. grading, Module 3...",
    "chat.send": "Send",
    "chat.welcome": "Hello! I am the AI Vibe Code (CS-204) course assistant.\nI answer strictly based on the information on this website—such as course info, all 8 modules, tools, grading breakdown, AI policy, schedule, and instructor contact.",
    "chat.outOfScope": "Sorry, I can only answer questions based on the information available on this AI Vibe Code (CS-204) website.\n\nTry asking about:\n• Course code, credits & prerequisites\n• Syllabus & Modules 1–8\n• Grading criteria & AI usage policy\n• Course tools & Prompt Lab\n• Class schedule, room & instructor contact",
    "chat.greeting": "Hello! I'm here to help with information from the AI Vibe Code (CS-204) course website. What would you like to know?",
    "chat.thanks": "You're welcome! Feel free to ask if you have more questions about AI Vibe Code (CS-204).",
    "chat.exportedToast": "Chatbot conversation history exported!",
    "chat.emptyExportToast": "No chat history to export yet",
    "chat.quickReplies": [
      "Course code & credits",
      "How many modules?",
      "Grading breakdown",
      "AI usage policy",
      "Schedule & instructor"
    ],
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
  initShowcaseFilter();
  initFaqAccordion();
  initPromptBuilder();
  initTemplateCopyButtons();
  initScrollReveal();
  initCourseChatbot();
  initQrShare();
  initScrollProgressAndTopBtn();
  initHeroTypingEffect();
  initStudyProgressTracker();
  initGoogleSheetCheckIn();
  initCourseQuiz();
  initAiTuter();
  applyLanguage(currentLang);
});

/* 0.15 Website Template Picker */
const VALID_TEMPLATES = ["cyber", "ocean", "sakura", "academic", "terminal", "sunset", "candy", "space", "pixel", "forest"];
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

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key && TRANSLATIONS[currentLang][key] !== undefined) {
      el.setAttribute("placeholder", TRANSLATIONS[currentLang][key]);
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
  syncChatbotLanguage();
  syncStudyProgressLanguage();
  renderCheckinLog();
  renderQuizUI();
  resetHeroTypingForLanguage();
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

/* 3.5 Student Project Showcase Filter & Copy */
function initShowcaseFilter() {
  const tabs = document.querySelectorAll(".filter-tab");
  const cards = document.querySelectorAll(".showcase-card");
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      tabs.forEach((el) => el.classList.toggle("active", el === tab));
      cards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  document.querySelectorAll(".showcase-copy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-showcase-key");
      const text = key ? TRANSLATIONS[currentLang].showcasePrompts[key] : null;
      if (text) {
        copyToClipboard(text, t("toast.promptCopied"));
      }
    });
  });
}

/* 3.6 FAQ Accordion */
function initFaqAccordion() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const header = item.querySelector(".faq-header");
    if (!header) return;
    header.addEventListener("click", () => {
      const isOpen = item.classList.toggle("is-open");
      header.setAttribute("aria-expanded", String(isOpen));
    });
  });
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

/* 7. Bottom-Left Course Chatbot (Website-Only Knowledge) */
const COURSE_KB = {
  th: {
    overview:
      "ข้อมูลรายวิชา:\n• รหัสวิชา: CS-204\n• ชื่อรายวิชา: AI Vibe Coding & Modern Web\n• ภาคการศึกษา: 1 / 2569\n• หน่วยกิต: 3 (2-2-5) — บรรยาย 2 ชม. / ปฏิบัติ 2 ชม.\n• วิชาบังคับก่อน: ไม่มี (เหมาะสำหรับผู้เริ่มต้น)\n• รูปแบบการเรียน: Project-Based Learning 100%",
    outcomes:
      "ผลลัพธ์การเรียนรู้ของรายวิชา CS-204 มี 4 ด้าน:\n1. สื่อสารไอเดียผ่าน Prompt สำหรับงานพัฒนาซอฟต์แวร์ได้อย่างแม่นยำ\n2. สร้างเว็บแอปจริงร่วมกับ AI IDE ด้วย HTML, CSS และ JavaScript\n3. ตรวจสอบ แก้บั๊ก (Debug), Refactor และคุมคุณภาพ/ความปลอดภัยของโค้ด\n4. จัดการเวอร์ชันด้วย Git และ Deploy เว็บไซต์ขึ้นออนไลน์พร้อมพอร์ตโฟลิโอ",
    syllabusSummary:
      "รายวิชามีทั้งหมด 8 บทเรียน (15 สัปดาห์):\n• บทที่ 1 (สัปดาห์ 1–2): รู้จัก AI Vibe Coding & Mindset ยุคใหม่\n• บทที่ 2 (สัปดาห์ 3–4): เครื่องมือ AI Coding และสภาพแวดล้อมการพัฒนา\n• บทที่ 3 (สัปดาห์ 5–6): ศิลปะการเขียน Prompt สำหรับพัฒนาซอฟต์แวร์\n• บทที่ 4 (สัปดาห์ 7–8): การออกแบบ UX/UI และ Responsive Web ร่วมกับ AI\n• บทที่ 5 (สัปดาห์ 9–10): Workshop สร้าง Interactive Web App ตั้งแต่ศูนย์\n• บทที่ 6 (สัปดาห์ 11–12): การ Debug, Refactor และความปลอดภัยของโค้ด\n• บทที่ 7 (สัปดาห์ 13): Git, GitHub และการ Deploy เว็บขึ้นใช้งานจริง\n• บทที่ 8 (สัปดาห์ 14–15): โปรเจกต์จบรายวิชา (Final Vibe Project)\n\nพิมพ์ถามเจาะจงได้ เช่น \"บทที่ 3\" หรือ \"บทที่ 7\" ครับ",
    modules: {
      1: "บทที่ 1 (สัปดาห์ที่ 1–2): รู้จัก AI Vibe Coding & Mindset ยุคใหม่\n• ความต่างระหว่าง Traditional Coding กับ AI Vibe Coding\n• บทบาทใหม่: สถาปนิก นักออกแบบ และผู้ตรวจสอบคุณภาพ\n• ข้อจำกัดของ AI (Hallucination, Context Window)\n• Lab 1: สร้างหน้าแนะนำตัว (Personal Bio Page) ด้วยการสั่งงาน AI ครั้งแรก",
      2: "บทที่ 2 (สัปดาห์ที่ 3–4): เครื่องมือ AI Coding และสภาพแวดล้อมการพัฒนา\n• เปรียบเทียบ AI IDE (Antigravity, Cursor, Windsurf) กับ Web Builder (Bolt, Lovable, v0)\n• พื้นฐานเว็บ HTML5, CSS3, JavaScript และ Browser DevTools\n• Lab 2: ตั้งค่าโฟลเดอร์โปรเจกต์และเชื่อมต่อเครื่องมือช่วยเขียนโค้ด",
      3: "บทที่ 3 (สัปดาห์ที่ 5–6): ศิลปะการเขียน Prompt สำหรับพัฒนาซอฟต์แวร์\n• โครงสร้าง Prompt: Role + Context + Features + Design System + Constraints\n• Iterative Prompting (Plan Before Code) และไฟล์กติกา (Rules / Context File)\n• Lab 3: เปรียบเทียบ Prompt แบบกว้างกับ Prompt ที่มีโครงสร้าง",
      4: "บทที่ 4 (สัปดาห์ที่ 7–8): การออกแบบ UX/UI และ Responsive Web ร่วมกับ AI\n• หลัก UI พื้นฐาน: Color Palette, Typography, Spacing, Visual Hierarchy\n• การใช้ Reference/Wireframe และการทำ Responsive ด้วย Flexbox และ CSS Grid\n• Lab 4: ปรับโฉมหน้าเว็บธรรมดาให้เป็น Landing Page ระดับมืออาชีพ",
      5: "บทที่ 5 (สัปดาห์ที่ 9–10): Workshop สร้าง Interactive Web App ตั้งแต่ศูนย์\n• JavaScript (DOM Manipulation, Event Handling, Modal, Filter)\n• บันทึกข้อมูลด้วย localStorage และเชื่อมต่อ Public API เบื้องต้น\n• Lab 5: สร้างเว็บแอป Smart Study Planner หรือ Expense Tracker",
      6: "บทที่ 6 (สัปดาห์ที่ 11–12): การ Debug, Refactor และความปลอดภัยของโค้ด\n• อ่าน Error ใน Browser Console และส่งบริบทให้ AI วิเคราะห์\n• Refactor แยกไฟล์ HTML/CSS/JS และความปลอดภัยพื้นฐาน (API Key, XSS)\n• Lab 6: ภารกิจ Bug Hunt ตรวจหาและแก้ไขบั๊กในโปรเจกต์ตัวอย่าง",
      7: "บทที่ 7 (สัปดาห์ที่ 13): Git, GitHub และการ Deploy เว็บขึ้นใช้งานจริง\n• พื้นฐาน Git (Commit, Branch, Push)\n• เผยแพร่เว็บฟรีด้วย GitHub Pages, Netlify หรือ Vercel + เช็ก SEO/Meta Tags\n• Lab 7: Deploy เว็บไซต์ของตนเองขึ้นออนไลน์พร้อมลิงก์ใช้งานจริง",
      8: "บทที่ 8 (สัปดาห์ที่ 14–15): โปรเจกต์จบรายวิชา (Final Vibe Project)\n• สร้างเว็บแอปที่แก้ปัญหาจริง พร้อมนำเสนอโครงสร้างและ Prompt Log\n• สาธิตการใช้งานจริง (Live Demo) และตอบคำถามเกี่ยวกับโค้ดของตนเอง"
    },
    promptLab:
      "ในส่วน Interactive Prompt Lab ของเว็บไซต์นี้ คุณสามารถ:\n• เลือกประเภทเว็บไซต์ (Portfolio, Study Planner, Landing Page, Quiz App)\n• เลือกโทนสีและฟีเจอร์ เพื่อสร้าง Vibe Prompt อัตโนมัติและกดคัดลอกได้ทันที\n• มีแม่แบบ Prompt สำเร็จรูป 3 แบบ: Debug Prompt, UI Polish และ Code Review",
    tools:
      "เครื่องมือที่ใช้ในรายวิชา CS-204:\n1. AI Agentic IDE: Antigravity / Cursor / Windsurf\n2. Core Web Tech: HTML5, CSS3 & JavaScript\n3. Version Control: Git & GitHub\n4. Hosting & Deploy: GitHub Pages / Vercel (รวมถึง Netlify)",
    grading:
      "เกณฑ์การวัดผลและสัดส่วนคะแนนรวม 100%:\n• การเข้าชั้นเรียนและการมีส่วนร่วม: 10%\n• ปฏิบัติการประจำสัปดาห์ (Weekly Labs 1–7): 35%\n• สอบปฏิบัติกลางภาค (Prompt & Debug Challenge): 20%\n• โปรเจกต์จบรายวิชา & การนำเสนอ (Final Project): 35%\n• เกณฑ์ผ่านรายวิชา: คะแนนรวมไม่ต่ำกว่า 50% และส่งโปรเจกต์จบครบถ้วน",
    policy:
      "ข้อตกลงการใช้ AI ในรายวิชา:\n• อนุญาตให้ใช้ AI ช่วยสร้างโค้ดได้เต็มที่ แต่ผู้เรียนต้องอธิบายการทำงานของโค้ดที่ส่งได้\n• ต้องบันทึก Prompt Log ในทุกชิ้นงานสำคัญ\n• ห้ามคัดลอกผลงานเพื่อน หรือส่งโค้ดที่ไม่ได้ทดสอบการใช้งานจริง",
    instructor:
      "ข้อมูลผู้สอนและตารางเรียน:\n• ผู้สอน: อาจารย์ผู้สอนรายวิชา AI Vibe Code (สาขาวิชาวิทยาการคอมพิวเตอร์และเทคโนโลยีดิจิทัล)\n• เวลาเรียน: วันอังคาร 09:00 – 12:00 น. (ห้อง Lab 302)\n• Office Hours: วันพฤหัสบดี 13:00 – 16:00 น.\n• อีเมลติดต่อ: instructor@university.ac.th",
    siteFeatures:
      "ฟีเจอร์บนเว็บไซต์นี้:\n• เลือก Template ได้ 10 แบบ (Cyber Aurora, Royal Ocean, Sakura Lavender, Academic Classic, Matrix Terminal, Sunset Creative, Candy Pop ลูกกวาด, Deep Space อวกาศ, Retro Pixel พิกเซล, Adventure Forest ป่าผจญภัย)\n• ปรับขนาดตัวอักษรได้ 85%–125% (ปุ่ม A- / A / A+)\n• สลับภาษา ไทย / English (ปุ่ม 🌐)\n• สลับโหมดกลางวัน / กลางคืน (ปุ่ม ☀️ / 🌙)\n• มี QR Code สำหรับสแกนเข้าเว็บและขยายเต็มจอในส่วนติดต่อผู้สอน",
    showcase:
      "ไอเดียและตัวอย่างโปรเจกต์นักศึกษาในเว็บไซต์นี้มี 4 ตัวอย่าง:\n1. Flashcard & Smart Quiz Helper (การเรียน)\n2. Campus Event & Club Hub (ชีวิตมหาลัย)\n3. Pomodoro Focus & Task Board (Productivity)\n4. Student Budget & Expense Tracker (Productivity)\nสามารถกดคัดลอก Starter Prompt ได้ในเมนู \"โปรเจกต์\" ครับ",
    faq:
      "สรุปคำถามที่พบบ่อย (FAQ):\n• ไม่มีพื้นฐานโค้ดก็เรียนได้ (ไม่มีวิชาบังคับก่อน)\n• ไม่ต้องเสียเงินสมัคร AI แบบ Pro (ใช้แพ็กเกจฟรี/สิทธิ์นักศึกษาได้)\n• โน้ตบุ๊กสเปกธรรมดาใช้เรียนได้ และมีคอมพิวเตอร์ในห้อง Lab 302\n• ให้คะแนนจากคุณภาพงานที่ใช้งานได้จริง, Prompt Log และการอธิบายโค้ดได้"
  },
  en: {
    overview:
      "Course Information:\n• Course Code: CS-204\n• Title: AI Vibe Coding & Modern Web\n• Semester: 1 / 2026\n• Credits: 3 (2-2-5) — 2 Lecture / 2 Lab\n• Prerequisite: None (Beginner Friendly)\n• Format: 100% Project-Based Learning",
    outcomes:
      "CS-204 has 4 Learning Outcomes:\n1. Communicate software ideas accurately via structured prompts\n2. Build real interactive web apps with AI IDEs (HTML, CSS, JavaScript)\n3. Debug, refactor, and verify code quality and basic web security\n4. Manage versions with Git and deploy live portfolio websites",
    syllabusSummary:
      "The course has 8 Modules across 15 weeks:\n• Module 1 (Weeks 1–2): Intro to AI Vibe Coding & Modern Mindset\n• Module 2 (Weeks 3–4): AI Coding Tools & Dev Environment\n• Module 3 (Weeks 5–6): The Art of Prompting for Software Dev\n• Module 4 (Weeks 7–8): UX/UI & Responsive Web with AI\n• Module 5 (Weeks 9–10): Workshop — Interactive Web App from Scratch\n• Module 6 (Weeks 11–12): Debugging, Refactoring & Code Security\n• Module 7 (Week 13): Git, GitHub & Deploying Live Websites\n• Module 8 (Weeks 14–15): Final Vibe Project & Showcase\n\nAsk about any specific module, e.g., \"Module 3\" or \"Module 7\".",
    modules: {
      1: "Module 1 (Weeks 1–2): Intro to AI Vibe Coding & Modern Mindset\n• Traditional Coding vs. AI Vibe Coding, new developer roles, AI limitations\n• Lab 1: Build your first Personal Bio Page by directing an AI assistant",
      2: "Module 2 (Weeks 3–4): AI Coding Tools & Development Environment\n• AI IDEs (Antigravity, Cursor, Windsurf) vs. Web Builders (Bolt, Lovable, v0)\n• HTML5, CSS3, JavaScript fundamentals & Browser DevTools\n• Lab 2: Configure your project workspace and AI coding tool",
      3: "Module 3 (Weeks 5–6): The Art of Prompting for Software Development\n• Prompt anatomy (Role + Context + Features + Design System + Constraints)\n• Iterative Prompting (Plan Before Code) & rules/context files\n• Lab 3: Compare vague prompts vs. structured spec prompts",
      4: "Module 4 (Weeks 7–8): Designing UX/UI & Responsive Web with AI\n• Color Palette, Typography, Spacing, Visual Hierarchy, Flexbox & CSS Grid\n• Lab 4: Transform a plain page into a modern responsive landing page",
      5: "Module 5 (Weeks 9–10): Workshop — Building an Interactive Web App\n• JavaScript DOM manipulation, events, localStorage persistence & public APIs\n• Lab 5: Build a Smart Study Planner or Expense Tracker web app",
      6: "Module 6 (Weeks 11–12): Debugging, Refactoring & Code Security\n• Browser Console error debugging, clean file separation, API key & XSS basics\n• Lab 6: Bug Hunt Challenge — locate and fix bugs in a sample app",
      7: "Module 7 (Week 13): Git, GitHub & Deploying Live Websites\n• Git basics (Commit, Branch, Push), GitHub Pages / Netlify / Vercel & basic SEO\n• Lab 7: Deploy your own live website with HTTPS",
      8: "Module 8 (Weeks 14–15): Final Vibe Project & Showcase\n• Build a real-world web app, submit a Prompt Log, give a Live Demo & Q&A"
    },
    promptLab:
      "In this website's Interactive Prompt Lab, you can:\n• Select project type (Portfolio, Study Planner, Landing Page, Quiz App), design style, and features to auto-generate and copy a Vibe Prompt\n• Copy 3 ready-made templates: Debug Prompt, UI Polish, and Code Review",
    tools:
      "Tools used in CS-204:\n1. AI Agentic IDE: Antigravity / Cursor / Windsurf\n2. Core Web Tech: HTML5, CSS3 & JavaScript\n3. Version Control: Git & GitHub\n4. Hosting & Deploy: GitHub Pages / Vercel (and Netlify)",
    grading:
      "Grading Breakdown (100% total):\n• Attendance & Participation: 10%\n• Weekly Hands-on Labs (Labs 1–7): 35%\n• Midterm Practical (Prompt & Debug Challenge): 20%\n• Final Vibe Project & Live Presentation: 35%\n• Passing requirement: at least 50% total score and completed Final Project",
    policy:
      "Course AI Usage Policy:\n• AI coding assistance is fully encouraged, but you must be able to explain your submitted code\n• Keep a Prompt Log for major assignments\n• No plagiarism or submitting untested code copied from classmates",
    instructor:
      "Instructor & Schedule:\n• Instructor: AI Vibe Code Lecturer (Department of Computer Science & Digital Technology)\n• Class Schedule: Tuesdays 09:00 – 12:00 (Lab Room 302)\n• Office Hours: Thursdays 13:00 – 16:00\n• Email: instructor@university.ac.th",
    siteFeatures:
      "Features on this website:\n• 10 Website Templates (Cyber Aurora, Royal Ocean, Sakura Lavender, Academic Classic, Matrix Terminal, Sunset Creative, Candy Pop, Deep Space, Retro Pixel, Adventure Forest)\n• Font Size Control from 85% to 125% (A- / A / A+)\n• Thai / English language switcher (🌐)\n• Day / Night theme toggle (☀️ / 🌙)\n• Scannable Website QR Code with fullscreen modal in the Instructor section",
    showcase:
      "Student Project Showcase includes 4 starter ideas:\n1. Flashcard & Smart Quiz Helper (Study)\n2. Campus Event & Club Hub (Campus Life)\n3. Pomodoro Focus & Task Board (Productivity)\n4. Student Budget & Expense Tracker (Productivity)\nCheck the Projects menu to filter and copy Starter Prompts!",
    faq:
      "FAQ Highlights:\n• Zero coding background required (no prerequisites)\n• No paid Pro AI subscription needed (free/student tiers are enough)\n• Standard laptops work great, plus Lab Room 302 has PCs\n• Graded on working quality, Prompt Log, and ability to explain your code"
  }
};

const CHAT_HISTORY_STORAGE_KEY = "ai-vibe-chat-history";
const CHAT_QA_STORAGE_KEY = "ai-vibe-chat-qa-log";

function initCourseChatbot() {
  const widget = document.getElementById("chatbotWidget");
  const toggleBtn = document.getElementById("chatbotToggle");
  const closeBtn = document.getElementById("chatCloseBtn");
  const resetBtn = document.getElementById("chatResetBtn");
  const exportBtn = document.getElementById("chatExportBtn");
  const panel = document.getElementById("chatbotPanel");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  if (!widget || !toggleBtn || !panel || !form || !input) return;

  function setOpen(isOpen) {
    widget.classList.toggle("open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    panel.setAttribute("aria-hidden", String(!isOpen));
    if (isOpen) {
      setTimeout(() => input.focus(), 50);
    }
  }

  toggleBtn.addEventListener("click", () => {
    setOpen(!widget.classList.contains("open"));
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => setOpen(false));
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      localStorage.removeItem(CHAT_HISTORY_STORAGE_KEY);
      localStorage.removeItem(CHAT_QA_STORAGE_KEY);
      resetChatMessages();
    });
  }

  if (exportBtn) {
    exportBtn.addEventListener("click", exportChatHistoryCsv);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    handleUserChatMessage(text);
    input.value = "";
  });

  restoreOrInitChatMessages();
  renderQuickReplies();
}

function loadChatHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CHAT_HISTORY_STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveChatEntry(sender, text) {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const history = loadChatHistory();
  history.push({ date, time, sender, text });
  localStorage.setItem(CHAT_HISTORY_STORAGE_KEY, JSON.stringify(history.slice(-100)));
}

function restoreOrInitChatMessages() {
  const container = document.getElementById("chatMessages");
  if (!container) return;
  container.innerHTML = "";
  appendChatMessage(t("chat.welcome"), "bot", true);
  const history = loadChatHistory();
  history.forEach((entry) => {
    appendChatMessage(entry.text, entry.sender, false);
  });
}

function resetChatMessages() {
  const container = document.getElementById("chatMessages");
  if (!container) return;
  container.innerHTML = "";
  appendChatMessage(t("chat.welcome"), "bot", true);
}

function saveChatQaPair(question, answer) {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const studentId = (localStorage.getItem(LAST_STUDENT_ID_KEY) || "GUEST-CHAT").trim();
  const fullName = (localStorage.getItem(LAST_FULL_NAME_KEY) || "Chatbot Visitor").trim();

  let pairs = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(CHAT_QA_STORAGE_KEY) || "[]");
    if (Array.isArray(parsed)) pairs = parsed;
  } catch (_) {
    pairs = [];
  }
  pairs.unshift({ date, time, studentId, fullName, question, answer });
  localStorage.setItem(CHAT_QA_STORAGE_KEY, JSON.stringify(pairs.slice(0, 100)));
}

function exportChatHistoryCsv() {
  let pairs = [];
  try {
    const parsed = JSON.parse(localStorage.getItem(CHAT_QA_STORAGE_KEY) || "[]");
    if (Array.isArray(parsed)) pairs = parsed;
  } catch (_) {
    pairs = [];
  }

  if (!pairs.length) {
    showToast(t("chat.emptyExportToast"));
    return;
  }
  const header = ["วันที่", "เวลา", "รหัสนักศึกษา", "ชื่อ-นามสกุล", "คำถาม", "คำตอบ"];
  const lines = [header.join(",")];
  pairs.forEach((item) => {
    const cols = [item.date, item.time, item.studentId, item.fullName, item.question, item.answer].map(
      (v) => `"${String(v ?? "").replace(/"/g, '""')}"`
    );
    lines.push(cols.join(","));
  });
  const blob = new Blob(["\uFEFF" + lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ai-vibe-code-chatbot-qa-log.csv";
  a.click();
  URL.revokeObjectURL(url);
  showToast(t("chat.exportedToast"));
}

function logChatbotToGoogleSheet(userQuestion, botReply) {
  const gasUrl = getGasWebAppUrl();
  if (!gasUrl) return;
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const studentId = (localStorage.getItem(LAST_STUDENT_ID_KEY) || "GUEST-CHAT").trim();
  const fullName = (localStorage.getItem(LAST_FULL_NAME_KEY) || "Chatbot Visitor").trim();

  fetch(gasUrl, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action: "chatbot_log",
      sheetId: GOOGLE_SHEET_ID,
      date,
      time,
      studentId,
      fullName,
      question: String(userQuestion),
      answer: String(botReply),
      source: `Chatbot Q: ${String(userQuestion)} | A: ${String(botReply)}`
    })
  }).catch(() => {});
}

function syncChatbotLanguage() {
  const container = document.getElementById("chatMessages");
  if (container) {
    const welcomeEl = container.querySelector('[data-welcome="true"]');
    if (welcomeEl && container.children.length === 1) {
      welcomeEl.textContent = t("chat.welcome");
    }
  }
  renderQuickReplies();
}

function renderQuickReplies() {
  const wrap = document.getElementById("chatQuickReplies");
  if (!wrap) return;
  wrap.innerHTML = "";
  const chips = TRANSLATIONS[currentLang]["chat.quickReplies"] || [];
  chips.forEach((label) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quick-chip";
    btn.textContent = label;
    btn.addEventListener("click", () => handleUserChatMessage(label));
    wrap.appendChild(btn);
  });
}

function appendChatMessage(text, sender, isWelcome = false) {
  const container = document.getElementById("chatMessages");
  if (!container) return;
  const div = document.createElement("div");
  div.className = `chat-msg ${sender}`;
  if (isWelcome) div.setAttribute("data-welcome", "true");
  div.textContent = text;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function handleUserChatMessage(userText) {
  appendChatMessage(userText, "user");
  saveChatEntry("user", userText);
  const reply = getWebsiteOnlyReply(userText);
  setTimeout(() => {
    appendChatMessage(reply, "bot");
    saveChatEntry("bot", reply);
    saveChatQaPair(userText, reply);
    logChatbotToGoogleSheet(userText, reply);
  }, 180);
}

function getWebsiteOnlyReply(rawQuery) {
  const q = rawQuery.toLowerCase().trim();
  const kb = COURSE_KB[currentLang];

  // Specific module lookup (e.g. บทที่ 1..8, module 1..8, lab 1..7)
  const modMatch = q.match(/(?:บทที่|บท|module|mod|lab)\s*([1-8])/i);
  if (modMatch) {
    const num = Number(modMatch[1]);
    if (kb.modules[num]) return kb.modules[num];
  }

  // Final project
  if (/(final|โปรเจกต์จบ|โปรเจคจบ|โครงงานจบ|นำเสนอ|live demo)/.test(q)) {
    return kb.modules[8];
  }

  // Grading & assessment
  if (/(คะแนน|เกณฑ์|ประเมิน|สอบ|ผ่าน|กลางภาค|สัดส่วน|grade|grading|score|assessment|midterm|pass|exam)/.test(q)) {
    return kb.grading;
  }

  // AI Policy
  if (/(ข้อตกลง|กฎ|กติกา|นโยบาย|คัดลอก|ลอก|prompt log|อนุญาต|policy|plagiarism|rule|allowed)/.test(q)) {
    return kb.policy;
  }

  // Instructor, schedule, room, email, office hours
  if (/(ผู้สอน|อาจารย์|ครู|ติดต่อ|อีเมล|email|mail|เวลาเรียน|ตารางเรียน|ห้องเรียน|lab 302|302|office hour|วันไหน|กี่โมง|instructor|teacher|lecturer|schedule|contact|room|tuesday|thursday)/.test(q)) {
    return kb.instructor;
  }

  // Prompt Lab
  if (/(prompt lab|playground|ประกอบ prompt|แม่แบบ|debug prompt|ui polish|code review|ตัวอย่าง prompt)/.test(q)) {
    return kb.promptLab;
  }

  // Tools & Tech stack
  if (/(เครื่องมือ|โปรแกรม|stack|antigravity|cursor|windsurf|bolt|lovable|github|git|vercel|netlify|deploy|html|css|javascript|tool|ide)/.test(q)) {
    return kb.tools;
  }

  // Syllabus / all modules
  if (/(กี่บท|บทเรียน|เนื้อหา|แผนการเรียน|สัปดาห์|เรียนอะไร|syllabus|module|week|curriculum|topic)/.test(q)) {
    return kb.syllabusSummary;
  }

  // Learning outcomes
  if (/(ผลลัพธ์|เรียนจบ|ได้อะไร|ทักษะ|outcome|learn|skill|objective)/.test(q)) {
    return kb.outcomes;
  }

  // Course overview, code, credits, prerequisites
  if (/(รหัสวิชา|cs-204|cs204|หน่วยกิต|บังคับก่อน|พื้นฐาน|เริ่มต้น|ภาคการศึกษา|เกี่ยวกับวิชา|vibe cod|คืออะไร|course|credit|prerequisite|beginner|overview|semester|about)/.test(q)) {
    return kb.overview;
  }

  // Showcase / student projects
  if (/(ตัวอย่างโปรเจกต์|ไอเดียโปรเจกต์|showcase|flashcard|pomodoro|budget|expense|ผลงานนักศึกษา|starter prompt)/.test(q)) {
    return kb.showcase;
  }

  // FAQ (cost, laptop specs, no coding background)
  if (/(faq|คำถามที่พบบ่อย|เสียเงิน|ฟรีไหม|จ่ายเงิน|โน้ตบุ๊ก|คอม|สเปก|laptop|spec|paid|free|pro|ไม่มีพื้นฐาน)/.test(q)) {
    return kb.faq;
  }

  // Website UI features (template, font size, dark/light, language, qr)
  if (/(เทมเพลต|template|ขนาดตัวอักษร|ฟอนต์|font|กลางวัน|กลางคืน|โหมด|ภาษา|dark|light|theme|language|qr|สแกน)/.test(q)) {
    return kb.siteFeatures;
  }

  // Polite greetings / thanks
  if (/^(สวัสดี|หวัดดี|ดีครับ|ดีค่ะ|hi|hello|hey|yo)\b/.test(q)) {
    return t("chat.greeting");
  }
  if (/(ขอบคุณ|ขอบใจ|thank|thx)/.test(q)) {
    return t("chat.thanks");
  }

  // Strictly refuse out-of-scope queries
  return t("chat.outOfScope");
}

/* 8. QR Code Share & Lightbox Modal */
const WEBSITE_LIVE_URL = "https://sathip-commits.github.io/aivibecoding/";

function initQrShare() {
  const modal = document.getElementById("qrModal");
  const expandBox = document.getElementById("qrExpandBox");
  const openBtn = document.getElementById("qrOpenModalBtn");
  const closeBtn = document.getElementById("qrModalClose");
  const copyBtn = document.getElementById("qrCopyUrlBtn");
  const modalCopyBtn = document.getElementById("qrModalCopyBtn");

  function setModalOpen(isOpen) {
    if (!modal) return;
    modal.classList.toggle("open", isOpen);
    modal.setAttribute("aria-hidden", String(!isOpen));
  }

  if (expandBox) expandBox.addEventListener("click", () => setModalOpen(true));
  if (openBtn) openBtn.addEventListener("click", () => setModalOpen(true));
  if (closeBtn) closeBtn.addEventListener("click", () => setModalOpen(false));

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) setModalOpen(false);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("open")) {
      setModalOpen(false);
    }
  });

  const handleCopyUrl = () => copyToClipboard(WEBSITE_LIVE_URL, t("qr.copiedToast"));
  if (copyBtn) copyBtn.addEventListener("click", handleCopyUrl);
  if (modalCopyBtn) modalCopyBtn.addEventListener("click", handleCopyUrl);
}

/* 9. Top Reading Progress Bar & Floating Back-to-Top Button */
function initScrollProgressAndTopBtn() {
  const bar = document.getElementById("scrollProgress");
  const topBtn = document.getElementById("backToTopBtn");

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (bar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      bar.style.width = `${pct}%`;
    }
    if (topBtn) {
      topBtn.classList.toggle("visible", scrollTop > 420);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (topBtn) {
    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* 10. Hero Live Prompt Typing Loop */
let typingTimeoutId = null;
let typingSampleIndex = 0;
let typingCharIndex = 0;
let typingDeleting = false;

function initHeroTypingEffect() {
  const el = document.getElementById("heroTyping");
  if (!el) return;
  typingSampleIndex = 0;
  typingCharIndex = 0;
  typingDeleting = false;
  stepHeroTyping();
}

function resetHeroTypingForLanguage() {
  const el = document.getElementById("heroTyping");
  if (!el) return;
  clearTimeout(typingTimeoutId);
  typingSampleIndex = 0;
  typingCharIndex = 0;
  typingDeleting = false;
  stepHeroTyping();
}

function stepHeroTyping() {
  const el = document.getElementById("heroTyping");
  if (!el) return;
  const samples = TRANSLATIONS[currentLang].heroTypingSamples || [];
  if (!samples.length) return;

  const fullText = samples[typingSampleIndex % samples.length];

  if (!typingDeleting) {
    typingCharIndex++;
    el.textContent = fullText.slice(0, typingCharIndex);
    if (typingCharIndex >= fullText.length) {
      typingDeleting = true;
      typingTimeoutId = setTimeout(stepHeroTyping, 2400);
      return;
    }
    typingTimeoutId = setTimeout(stepHeroTyping, 36);
  } else {
    typingCharIndex--;
    el.textContent = fullText.slice(0, typingCharIndex);
    if (typingCharIndex <= 0) {
      typingDeleting = false;
      typingSampleIndex = (typingSampleIndex + 1) % samples.length;
      typingTimeoutId = setTimeout(stepHeroTyping, 350);
      return;
    }
    typingTimeoutId = setTimeout(stepHeroTyping, 18);
  }
}

/* 11. Interactive Syllabus Study Progress Tracker */
const PROGRESS_STORAGE_KEY = "ai-vibe-completed-modules";
let completedModules = new Set();

function initStudyProgressTracker() {
  const items = document.querySelectorAll("#syllabusList .accordion-item");
  if (!items.length) return;

  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) completedModules = new Set(saved);
  } catch (_) {
    completedModules = new Set();
  }

  items.forEach((item, index) => {
    const modId = index + 1;
    const content = item.querySelector(".accordion-content");
    if (!content) return;

    const label = document.createElement("label");
    label.className = "module-check-wrap";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completedModules.has(modId);
    const span = document.createElement("span");
    span.className = "module-check-label";
    span.textContent = t("progress.markDone");

    label.appendChild(checkbox);
    label.appendChild(span);
    content.appendChild(label);

    item.classList.toggle("is-completed", checkbox.checked);

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        completedModules.add(modId);
      } else {
        completedModules.delete(modId);
      }
      item.classList.toggle("is-completed", checkbox.checked);
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(Array.from(completedModules)));
      updateStudyProgressUI(items.length, checkbox.checked);
    });
  });

  updateStudyProgressUI(items.length, false);
}

function updateStudyProgressUI(total, justChecked) {
  const count = completedModules.size;
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  const textEl = document.getElementById("studyProgressText");
  const fillEl = document.getElementById("studyProgressFill");
  if (textEl) textEl.textContent = `${count} / ${total} (${pct}%)`;
  if (fillEl) fillEl.style.width = `${pct}%`;

  if (justChecked && count === total && total > 0) {
    showToast(t("progress.allDoneToast"));
  }
}

function syncStudyProgressLanguage() {
  document.querySelectorAll(".module-check-label").forEach((el) => {
    el.textContent = t("progress.markDone");
  });
  const topBtn = document.getElementById("backToTopBtn");
  if (topBtn) {
    topBtn.setAttribute("aria-label", t("backToTop.aria"));
    topBtn.setAttribute("title", t("backToTop.aria"));
  }
}

/* 12. Automatic Date/Time/Student ID Logger (Google Sheets) */
const GOOGLE_SHEET_ID = "1c3O2mdt1PPdMo-ZJVdp8jqEhEkh22YyQ18wtar_mxSs";
// Google Apps Script Web App URL ถาวรสำหรับบันทึกเข้า Google Sheet:
const DEFAULT_GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbweM59bOKrlV0RPZK_ecreCTC3GoKwfkbA2lFcYn1lxSrK1LkvBIjU4YD3OkAnSl5dcPQ/exec";
const GAS_URL_STORAGE_KEY = "ai-vibe-gas-url";
const CHECKIN_LOG_KEY = "ai-vibe-checkin-log";
const LAST_STUDENT_ID_KEY = "ai-vibe-last-student-id";
const LAST_FULL_NAME_KEY = "ai-vibe-last-full-name";

function getGasWebAppUrl() {
  return (localStorage.getItem(GAS_URL_STORAGE_KEY) || DEFAULT_GAS_WEB_APP_URL || "").trim();
}

function initGoogleSheetCheckIn() {
  const dateEl = document.getElementById("liveDate");
  const timeEl = document.getElementById("liveTime");
  const form = document.getElementById("checkinForm");
  const studentInput = document.getElementById("studentIdInput");
  const fullNameInput = document.getElementById("fullNameInput");
  const statusEl = document.getElementById("checkinStatus");
  const gasInput = document.getElementById("gasUrlInput");
  const saveGasBtn = document.getElementById("saveGasUrlBtn");
  const clearBtn = document.getElementById("clearCheckinLogBtn");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function getNowParts() {
    const now = new Date();
    const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    return { date, time };
  }

  function updateClock() {
    const { date, time } = getNowParts();
    if (dateEl) dateEl.textContent = date;
    if (timeEl) timeEl.textContent = time;
  }

  updateClock();
  setInterval(updateClock, 1000);

  if (studentInput) {
    const lastId = localStorage.getItem(LAST_STUDENT_ID_KEY);
    if (lastId) studentInput.value = lastId;
  }

  if (fullNameInput) {
    const lastName = localStorage.getItem(LAST_FULL_NAME_KEY);
    if (lastName) fullNameInput.value = lastName;
  }

  if (gasInput) {
    gasInput.value = getGasWebAppUrl();
  }

  if (saveGasBtn && gasInput) {
    saveGasBtn.addEventListener("click", () => {
      const val = gasInput.value.trim();
      if (val) {
        localStorage.setItem(GAS_URL_STORAGE_KEY, val);
      } else {
        localStorage.removeItem(GAS_URL_STORAGE_KEY);
      }
      showToast(t("checkin.urlSaved"));
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      localStorage.removeItem(CHECKIN_LOG_KEY);
      renderCheckinLog();
    });
  }

  if (form && studentInput && fullNameInput) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const studentId = studentInput.value.trim();
      const fullName = fullNameInput.value.trim();
      if (!studentId || !fullName) return;

      localStorage.setItem(LAST_STUDENT_ID_KEY, studentId);
      localStorage.setItem(LAST_FULL_NAME_KEY, fullName);
      const { date, time } = getNowParts();
      const gasUrl = getGasWebAppUrl();
      let synced = false;

      if (gasUrl) {
        if (statusEl) statusEl.textContent = t("checkin.sending");
        try {
          await fetch(gasUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              sheetId: GOOGLE_SHEET_ID,
              date,
              time,
              studentId,
              fullName,
              source: "AI Vibe Code Website"
            })
          });
          synced = true;
        } catch (_) {
          synced = false;
        }
      }

      const logs = loadCheckinLogs();
      logs.unshift({ date, time, studentId, fullName, synced });
      localStorage.setItem(CHECKIN_LOG_KEY, JSON.stringify(logs.slice(0, 30)));
      renderCheckinLog();

      if (statusEl) {
        statusEl.textContent = synced ? t("checkin.msgSynced") : t("checkin.msgLocal");
      }
      showToast(synced ? t("checkin.msgSynced") : t("checkin.statusLocal"));
    });
  }

  renderCheckinLog();
}

function loadCheckinLogs() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CHECKIN_LOG_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function renderCheckinLog() {
  const tbody = document.getElementById("checkinLogBody");
  if (!tbody) return;
  const logs = loadCheckinLogs();
  tbody.innerHTML = "";

  if (!logs.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.style.color = "var(--text-secondary)";
    td.style.textAlign = "center";
    td.textContent = t("checkin.empty");
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  logs.forEach((row) => {
    const tr = document.createElement("tr");
    const badgeClass = row.synced ? "synced" : "local";
    const badgeText = row.synced ? t("checkin.statusSynced") : t("checkin.statusLocal");
    tr.innerHTML = `
      <td>${escapeHtml(row.date)}</td>
      <td>${escapeHtml(row.time)}</td>
      <td>${escapeHtml(row.studentId)}</td>
      <td>${escapeHtml(row.fullName || "-")}</td>
      <td><span class="status-badge ${badgeClass}">${escapeHtml(badgeText)}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* 13. Interactive 10-Question Quiz & Scoring System */
const QUIZ_QUESTIONS = {
  th: [
    {
      q: "1. หัวใจสำคัญของแนวคิด AI Vibe Coding ในรายวิชา CS-204 คือข้อใด?",
      options: [
        "คัดลอกโค้ดจาก AI โดยไม่ต้องอ่านหรือทดสอบ",
        "ทำหน้าที่เป็น Software Director สื่อสาร ออกแบบ ตรวจสอบ และพัฒนาซอฟต์แวร์ร่วมกับ AI อย่างเป็นระบบ",
        "ห้ามใช้เครื่องมือ AI ในการเขียนโค้ดโดยเด็ดขาด",
        "เขียนโค้ดภาษา Assembly ด้วยมือทุกบรรทัด"
      ],
      answer: 1,
      exp: "AI Vibe Coding เน้นบทบาทผู้เรียนในการสื่อสารความต้องการ ออกแบบ ตรวจสอบคุณภาพ และแก้ปัญหาโค้ดร่วมกับ AI"
    },
    {
      q: "2. ข้อใดคือโครงสร้างการเขียน Prompt สำหรับพัฒนาซอฟต์แวร์ที่มีประสิทธิภาพ?",
      options: [
        "พิมพ์แค่คำว่า 'สร้างเว็บสวยๆ' สั้นๆ คำเดียว",
        "Role + Context + Features + Design System + Constraints",
        "ส่งเฉพาะชื่อไฟล์โดยไม่ระบุรายละเอียด",
        "วางเฉพาะข้อความ Error โดยไม่บอกเป้าหมาย"
      ],
      answer: 1,
      exp: "การระบุ Role, Context, Features, Design System และ Constraints ช่วยให้ AI เข้าใจตรงกันและลดการแก้ซ้ำ"
    },
    {
      q: "3. เทคนิค 'Plan Before Code' (Iterative Prompting) ช่วยเรื่องใดมากที่สุด?",
      options: [
        "ทำให้ไฟล์โค้ดมีขนาดใหญ่ขึ้นโดยไม่จำเป็น",
        "แบ่งงานใหญ่เป็นขั้นตอนย่อย วางแผนโครงสร้างก่อนลงมือเขียนโค้ดจริง",
        "ข้ามขั้นตอนการทดสอบหน้าเว็บไปเลย",
        "ทำให้ไม่ต้องใช้ไฟล์ CSS"
      ],
      answer: 1,
      exp: "การวางแผนและแบ่งงานทีละขั้นช่วยให้โค้ดเป็นระเบียบ ควบคุมคุณภาพง่าย และเกิดบั๊กน้อยลง"
    },
    {
      q: "4. เครื่องมือกลุ่มใดจัดเป็น AI Agentic IDE ที่ใช้ช่วยสร้างและแก้ไขโปรเจกต์ได้ทั้งโฟลเดอร์?",
      options: [
        "Antigravity, Cursor, Windsurf",
        "Microsoft Paint, Notepad, Calculator",
        "WinRAR, 7-Zip, VLC Media Player",
        "PowerPoint, Keynote, Acrobat Reader"
      ],
      answer: 0,
      exp: "Antigravity, Cursor และ Windsurf เป็น AI IDE ที่เข้าใจโครงสร้างทั้งโปรเจกต์และช่วยแก้ไฟล์หลายไฟล์พร้อมกันได้"
    },
    {
      q: "5. ในการทำ Responsive Web Design เพื่อให้เว็บแสดงผลสวยทั้งมือถือและคอมพิวเตอร์ นิยมใช้ CSS เทคนิคใด?",
      options: [
        "CSS Flexbox, CSS Grid และ Media Queries",
        "ใช้แท็ก <marquee> และ <blink>",
        "กำหนดความกว้างคงที่ 2000px ทุกองค์ประกอบ",
        "ลบไฟล์ style.css ออกทั้งหมด"
      ],
      answer: 0,
      exp: "Flexbox, CSS Grid และ Media Queries ช่วยจัด Layout ให้ปรับขนาดตามหน้าจอทุกอุปกรณ์ได้อย่างลื่นไหล"
    },
    {
      q: "6. หากต้องการบันทึกข้อมูลฝั่งผู้ใช้งาน (เช่น ประวัติการเช็กชื่อ หรือธีมที่เลือก) ไว้ในเบราว์เซอร์โดยไม่ต้องมีฐานข้อมูลหลังบ้าน ควรใช้ API ใด?",
      options: [
        "localStorage",
        "window.alert()",
        "console.clear()",
        "Math.random()"
      ],
      answer: 0,
      exp: "localStorage ช่วยจัดเก็บข้อมูลแบบ Key-Value ไว้ในเว็บเบราว์เซอร์ของผู้ใช้และยังคงอยู่แม้รีเฟรชหน้าเว็บ"
    },
    {
      q: "7. เมื่อโค้ด JavaScript ที่ AI สร้างไม่ทำงาน ขั้นตอนการ Debug ที่ถูกต้องที่สุดคือข้อใด?",
      options: [
        "ลบโปรเจกต์ทิ้งทั้งหมดแล้วเริ่มใหม่ทันที",
        "เปิด Browser DevTools (Console) อ่านข้อความ Error แล้วส่งบริบทให้ AI ช่วยวิเคราะห์และแก้เฉพาะจุด",
        "เปลี่ยนพื้นหลังหน้าเว็บเป็นสีดำ",
        "รีสตาร์ทเครื่องคอมพิวเตอร์ 5 ครั้ง"
      ],
      answer: 1,
      exp: "การอ่าน Error Message ใน Browser Console แล้วส่งรายละเอียดให้ AI ช่วยแก้ปัญหาได้ตรงจุดและไม่กระทบฟีเจอร์อื่น"
    },
    {
      q: "8. ข้อใดคือแนวทางความปลอดภัยพื้นฐาน (Web Security) ที่ควรระวังในการพัฒนาเว็บ?",
      options: [
        "นำรหัสผ่านและ Secret API Key ไปเขียนเปิดเผยไว้ในไฟล์ script.js สาธารณะ",
        "ระวังไม่เปิดเผย API Key ลับในโค้ดฝั่ง Frontend และป้องกัน XSS เมื่อนำค่าจากผู้ใช้มาแสดงผล",
        "ปิด HTTPS บนเว็บไซต์ทุกหน้า",
        "ใช้รหัสผ่านเดียวกันทุกบัญชีว่า 1234"
      ],
      answer: 1,
      exp: "ไม่ควรฝัง Secret API Key ในโค้ดฝั่ง Frontend และควร Escape ข้อมูลผู้ใช้ก่อนแสดงผลเพื่อป้องกันช่องโหว่ XSS"
    },
    {
      q: "9. การใช้ Git (Commit, Branch, Push) มีประโยชน์อย่างไรระหว่างทำ Vibe Coding?",
      options: [
        "เก็บประวัติการแก้ไขโค้ด ย้อนกลับได้ทันทีเมื่อทดลองฟีเจอร์ใหม่แล้วโค้ดพัง และใช้ Deploy ขึ้น GitHub Pages",
        "ช่วยเพิ่มความเร็วอินเทอร์เน็ต Wi-Fi",
        "ใช้แทนโปรแกรมตกแต่งรูปภาพ",
        "ทำให้เว็บไซต์ไม่ต้องมีไฟล์ index.html"
      ],
      answer: 0,
      exp: "Git ช่วยเก็บเวอร์ชันโค้ดอย่างปลอดภัย ทำให้กล้าทดลองไอเดียใหม่และย้อนกลับเวอร์ชันที่ทำงานได้เสมอ"
    },
    {
      q: "10. ตามเกณฑ์การวัดผลรายวิชา AI Vibe Code (CS-204) ข้อใดกล่าวถูกต้อง?",
      options: [
        "ห้ามใช้ AI ช่วยเขียนโค้ดในทุกกรณี",
        "สัดส่วนคะแนนโปรเจกต์จบ (Final Project) คือ 35% และเกณฑ์ผ่านรายวิชาไม่ต่ำกว่า 50%",
        "ไม่ต้องส่งโปรเจกต์จบก็สามารถผ่านรายวิชาได้",
        "คะแนนทั้งหมดมาจากการเข้าชั้นเรียน 100%"
      ],
      answer: 1,
      exp: "เกณฑ์คะแนน CS-204: เข้าเรียน 10%, Labs 35%, กลางภาค 20%, Final Project 35% และต้องได้รวมอย่างน้อย 50%"
    }
  ],
  en: [
    {
      q: "1. What is the core mindset of AI Vibe Coding in CS-204?",
      options: [
        "Blindly copying AI code without reading or testing",
        "Acting as a Software Director who designs, prompts, reviews, and ships apps systematically with AI",
        "Never using AI tools for coding",
        "Writing every line in Assembly by hand"
      ],
      answer: 1,
      exp: "AI Vibe Coding emphasizes clear specification, architecture, verification, and iterative problem-solving with AI."
    },
    {
      q: "2. Which structure produces the most reliable software development prompts?",
      options: [
        "Typing only 'make a cool website'",
        "Role + Context + Features + Design System + Constraints",
        "Sending only filenames with no requirements",
        "Pasting random logs with no goal"
      ],
      answer: 1,
      exp: "Providing Role, Context, Features, Design System, and Constraints aligns the AI and minimizes rework."
    },
    {
      q: "3. What is the main benefit of 'Plan Before Code' (Iterative Prompting)?",
      options: [
        "Making files unnecessarily huge",
        "Breaking large tasks into clear smaller steps and agreeing on architecture before coding",
        "Skipping testing altogether",
        "Removing the need for CSS"
      ],
      answer: 1,
      exp: "Planning first keeps code clean, modular, and much easier to debug."
    },
    {
      q: "4. Which group consists of modern AI Agentic IDEs that work across an entire workspace?",
      options: [
        "Antigravity, Cursor, Windsurf",
        "Paint, Notepad, Calculator",
        "WinRAR, 7-Zip, VLC",
        "PowerPoint, Keynote, Acrobat"
      ],
      answer: 0,
      exp: "Antigravity, Cursor, and Windsurf understand full project folders and edit multiple files safely."
    },
    {
      q: "5. Which CSS techniques are standard for building Responsive Web Layouts?",
      options: [
        "CSS Flexbox, CSS Grid, and Media Queries",
        "HTML <marquee> and <blink> tags",
        "Hardcoding width: 2000px everywhere",
        "Deleting style.css"
      ],
      answer: 0,
      exp: "Flexbox, Grid, and Media Queries adapt layouts cleanly across mobile, tablet, and desktop screens."
    },
    {
      q: "6. Which browser API persists simple client-side data (such as theme or check-in logs) without a backend database?",
      options: [
        "localStorage",
        "window.alert()",
        "console.clear()",
        "Math.random()"
      ],
      answer: 0,
      exp: "localStorage stores key-value data locally in the browser across page reloads."
    },
    {
      q: "7. When AI-generated JavaScript fails to work, what is the best debugging workflow?",
      options: [
        "Delete the entire project immediately",
        "Inspect Browser DevTools Console errors and share exact context with AI to fix only the root cause",
        "Change the page background to black",
        "Restart the computer 5 times"
      ],
      answer: 1,
      exp: "Reading exact Console error messages gives AI the precise context needed to fix bugs cleanly."
    },
    {
      q: "8. Which statement reflects good foundational web security practice?",
      options: [
        "Hardcoding secret API keys inside public frontend script.js files",
        "Keeping secret API keys out of public frontend code and escaping user input to prevent XSS",
        "Disabling HTTPS on all pages",
        "Using '1234' as every password"
      ],
      answer: 1,
      exp: "Never expose private API keys in frontend JS and always sanitize/escape untrusted user input against XSS."
    },
    {
      q: "9. Why is Git (Commit, Branch, Push) essential while Vibe Coding?",
      options: [
        "It tracks history, lets you roll back safely if an experiment breaks, and deploys to GitHub Pages",
        "It speeds up Wi-Fi routers",
        "It replaces image editors",
        "It removes the need for index.html"
      ],
      answer: 0,
      exp: "Git gives you a safety net of versioned checkpoints and enables one-push deployment."
    },
    {
      q: "10. According to CS-204 grading criteria, which statement is true?",
      options: [
        "AI tools are strictly banned",
        "Final Project is worth 35% and the minimum passing total score is 50%",
        "The Final Project is optional",
        "Attendance counts for 100% of the grade"
      ],
      answer: 1,
      exp: "CS-204 breakdown: Attendance 10%, Weekly Labs 35%, Midterm 20%, Final Project 35%, passing >= 50%."
    }
  ]
};

const QUIZ_BEST_KEY = "ai-vibe-quiz-best";
let quizCurrentIdx = 0;
let quizAnswers = new Array(10).fill(null);
let quizSubmitted = false;

function initCourseQuiz() {
  const prevBtn = document.getElementById("quizPrevBtn");
  const nextBtn = document.getElementById("quizNextBtn");
  const submitBtn = document.getElementById("quizSubmitBtn");
  const retryBtn = document.getElementById("quizRetryBtn");
  const reviewToggleBtn = document.getElementById("quizToggleReviewBtn");
  const qIdInput = document.getElementById("quizStudentId");
  const qNameInput = document.getElementById("quizFullName");

  if (!prevBtn || !nextBtn || !submitBtn) return;

  if (qIdInput) qIdInput.value = localStorage.getItem(LAST_STUDENT_ID_KEY) || "";
  if (qNameInput) qNameInput.value = localStorage.getItem(LAST_FULL_NAME_KEY) || "";

  prevBtn.addEventListener("click", () => {
    if (quizCurrentIdx > 0) {
      quizCurrentIdx--;
      renderQuizUI();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (quizCurrentIdx < 9) {
      quizCurrentIdx++;
      renderQuizUI();
    }
  });

  submitBtn.addEventListener("click", handleQuizSubmit);

  if (retryBtn) {
    retryBtn.addEventListener("click", () => {
      quizAnswers = new Array(10).fill(null);
      quizCurrentIdx = 0;
      quizSubmitted = false;
      document.getElementById("quizPlayArea").style.display = "block";
      document.getElementById("quizResultArea").style.display = "none";
      document.getElementById("quizReviewList").style.display = "none";
      renderQuizUI();
    });
  }

  if (reviewToggleBtn) {
    reviewToggleBtn.addEventListener("click", () => {
      const list = document.getElementById("quizReviewList");
      const isHidden = list.style.display === "none";
      list.style.display = isHidden ? "flex" : "none";
      reviewToggleBtn.textContent = isHidden ? t("quiz.hideReview") : t("quiz.toggleReview");
    });
  }

  updateQuizBestBadge();
  renderQuizUI();
}

function updateQuizBestBadge() {
  const el = document.getElementById("quizBestScore");
  if (!el) return;
  const best = localStorage.getItem(QUIZ_BEST_KEY);
  el.textContent = best !== null ? `${best} / 10` : `- / 10`;
}

function renderQuizUI() {
  const questions = QUIZ_QUESTIONS[currentLang] || QUIZ_QUESTIONS.th;
  const qObj = questions[quizCurrentIdx];
  if (!qObj) return;

  const counterEl = document.getElementById("quizCounterText");
  const answeredEl = document.getElementById("quizAnsweredText");
  const fillEl = document.getElementById("quizProgressFill");
  const dotsWrap = document.getElementById("quizDots");
  const qTextEl = document.getElementById("quizQuestionText");
  const optsWrap = document.getElementById("quizOptions");
  const prevBtn = document.getElementById("quizPrevBtn");
  const nextBtn = document.getElementById("quizNextBtn");

  const doneCount = quizAnswers.filter((a) => a !== null).length;
  if (counterEl) {
    counterEl.textContent = t("quiz.counter")
      .replace("{cur}", quizCurrentIdx + 1)
      .replace("{total}", questions.length);
  }
  if (answeredEl) {
    answeredEl.textContent = t("quiz.answered")
      .replace("{done}", doneCount)
      .replace("{total}", questions.length);
  }
  if (fillEl) {
    fillEl.style.width = `${((quizCurrentIdx + 1) / questions.length) * 100}%`;
  }

  if (dotsWrap) {
    dotsWrap.innerHTML = "";
    questions.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-dot";
      if (quizAnswers[idx] !== null) btn.classList.add("answered");
      if (idx === quizCurrentIdx) btn.classList.add("current");
      btn.textContent = String(idx + 1);
      btn.addEventListener("click", () => {
        quizCurrentIdx = idx;
        renderQuizUI();
      });
      dotsWrap.appendChild(btn);
    });
  }

  if (qTextEl) qTextEl.textContent = qObj.q;

  if (optsWrap) {
    optsWrap.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    qObj.options.forEach((optText, optIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      if (quizAnswers[quizCurrentIdx] === optIdx) btn.classList.add("selected");
      btn.innerHTML = `<span class="quiz-opt-letter">${letters[optIdx]}</span><span>${escapeHtml(optText)}</span>`;
      btn.addEventListener("click", () => {
        quizAnswers[quizCurrentIdx] = optIdx;
        renderQuizUI();
      });
      optsWrap.appendChild(btn);
    });
  }

  if (prevBtn) prevBtn.disabled = quizCurrentIdx === 0;
  if (nextBtn) nextBtn.style.display = quizCurrentIdx === questions.length - 1 ? "none" : "inline-flex";

  if (quizSubmitted) {
    renderQuizReviewList();
  }
}

async function handleQuizSubmit() {
  const questions = QUIZ_QUESTIONS[currentLang] || QUIZ_QUESTIONS.th;
  const doneCount = quizAnswers.filter((a) => a !== null).length;
  if (doneCount < questions.length) {
    showToast(t("quiz.incompleteToast").replace("{done}", doneCount));
    const firstUnanswered = quizAnswers.findIndex((a) => a === null);
    if (firstUnanswered !== -1) {
      quizCurrentIdx = firstUnanswered;
      renderQuizUI();
    }
    return;
  }

  let score = 0;
  questions.forEach((q, idx) => {
    if (quizAnswers[idx] === q.answer) score++;
  });

  const pct = Math.round((score / questions.length) * 100);
  quizSubmitted = true;

  const prevBest = parseInt(localStorage.getItem(QUIZ_BEST_KEY) || "-1", 10);
  if (score > prevBest) {
    localStorage.setItem(QUIZ_BEST_KEY, String(score));
  }
  updateQuizBestBadge();

  document.getElementById("quizPlayArea").style.display = "none";
  document.getElementById("quizResultArea").style.display = "block";
  document.getElementById("quizFinalScore").textContent = `${score}/${questions.length}`;
  document.getElementById("quizFinalPercent").textContent = `${pct}%`;

  let badgeText = t("quiz.gradeReview");
  if (score >= 8) badgeText = t("quiz.gradeExcellent");
  else if (score >= 7) badgeText = t("quiz.gradeGood");
  else if (score >= 5) badgeText = t("quiz.gradePass");

  document.getElementById("quizGradeBadge").textContent = badgeText;
  document.getElementById("quizResultHeadline").textContent =
    score >= 5 ? t("quiz.headlinePass") : t("quiz.headlineReview");

  renderQuizReviewList();

  // Log quiz score to Google Sheet if student info is provided
  const studentId = (document.getElementById("quizStudentId").value || "").trim();
  const fullName = (document.getElementById("quizFullName").value || "").trim();
  const syncEl = document.getElementById("quizSyncStatus");
  const gasUrl = getGasWebAppUrl();

  if (studentId && fullName && gasUrl) {
    localStorage.setItem(LAST_STUDENT_ID_KEY, studentId);
    localStorage.setItem(LAST_FULL_NAME_KEY, fullName);
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    try {
      await fetch(gasUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          sheetId: GOOGLE_SHEET_ID,
          date,
          time,
          studentId,
          fullName,
          source: `Quiz Score: ${score}/10 (${pct}%)`
        })
      });
      if (syncEl) syncEl.textContent = t("quiz.syncedSheet").replace("{score}", score);
    } catch (_) {
      if (syncEl) syncEl.textContent = t("quiz.notSyncedNoInfo");
    }
  } else if (syncEl) {
    syncEl.textContent = t("quiz.notSyncedNoInfo");
  }
}

function renderQuizReviewList() {
  const list = document.getElementById("quizReviewList");
  if (!list) return;
  const questions = QUIZ_QUESTIONS[currentLang] || QUIZ_QUESTIONS.th;
  list.innerHTML = "";

  questions.forEach((q, idx) => {
    const userIdx = quizAnswers[idx];
    const isCorrect = userIdx === q.answer;
    const item = document.createElement("div");
    item.className = `quiz-review-item ${isCorrect ? "correct" : "wrong"}`;
    const userText = userIdx !== null ? q.options[userIdx] : "-";
    const correctText = q.options[q.answer];
    item.innerHTML = `
      <div class="quiz-review-q">${isCorrect ? "✓" : "✗"} ${escapeHtml(q.q)}</div>
      <div class="quiz-review-ans">
        <div><strong>${escapeHtml(t("quiz.yourAnswer"))}</strong> ${escapeHtml(userText)}</div>
        ${!isCorrect ? `<div><strong>${escapeHtml(t("quiz.correctAnswer"))}</strong> ${escapeHtml(correctText)}</div>` : ""}
        <div style="margin-top:0.25rem;">💡 ${escapeHtml(q.exp)}</div>
      </div>
    `;
    list.appendChild(item);
  });
}

/* 14. AI Tuter (Google Gemini — Any Topic Q&A) */
const TUTER_KEY_STORAGE = "ai-vibe-tuter-api-key";
const TUTER_MODEL_STORAGE = "ai-vibe-tuter-model";
let tuterHistory = [];

function initAiTuter() {
  const keyInput = document.getElementById("tuterApiKeyInput");
  const saveKeyBtn = document.getElementById("saveTuterKeyBtn");
  const modelSelect = document.getElementById("tuterModelSelect");
  const form = document.getElementById("tuterForm");
  const input = document.getElementById("tuterInput");
  const clearBtn = document.getElementById("tuterClearBtn");
  const messagesEl = document.getElementById("tuterMessages");

  if (!form || !input || !messagesEl) return;

  if (keyInput) keyInput.value = localStorage.getItem(TUTER_KEY_STORAGE) || "";
  if (modelSelect) {
    const validModels = ["gemini-flash-latest", "gemini-flash-lite-latest", "gemini-3-flash-preview", "gemini-pro-latest"];
    const savedModel = localStorage.getItem(TUTER_MODEL_STORAGE);
    if (validModels.includes(savedModel)) {
      modelSelect.value = savedModel;
    } else {
      modelSelect.value = "gemini-flash-latest";
      localStorage.setItem(TUTER_MODEL_STORAGE, "gemini-flash-latest");
    }
    modelSelect.addEventListener("change", () => {
      localStorage.setItem(TUTER_MODEL_STORAGE, modelSelect.value);
    });
  }

  if (saveKeyBtn && keyInput) {
    saveKeyBtn.addEventListener("click", () => {
      const k = keyInput.value.trim();
      if (k) localStorage.setItem(TUTER_KEY_STORAGE, k);
      else localStorage.removeItem(TUTER_KEY_STORAGE);
      showToast(t("tuter.keySaved"));
    });
  }

  document.querySelectorAll(".tuter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.getAttribute("data-tuter-q");
      if (q) {
        input.value = q;
        form.dispatchEvent(new Event("submit", { cancelable: true }));
      }
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      tuterHistory = [];
      resetTuterMessages();
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const prompt = input.value.trim();
    if (!prompt) return;

    const apiKey = (keyInput?.value || localStorage.getItem(TUTER_KEY_STORAGE) || "").trim();
    const model = modelSelect?.value || "gemini-flash-latest";
    const gasUrl = getGasWebAppUrl();

    if (!apiKey && !gasUrl) {
      appendTuterMessage(t("tuter.needKey"), "bot error");
      return;
    }

    if (apiKey) localStorage.setItem(TUTER_KEY_STORAGE, apiKey);
    appendTuterMessage(prompt, "user");
    input.value = "";

    const thinkingEl = appendTuterMessage(t("tuter.thinking"), "bot");
    tuterHistory.push({ role: "user", parts: [{ text: prompt }] });

    try {
      const reply = apiKey
        ? await callGoogleGeminiTuter(apiKey, model, tuterHistory)
        : await callAppsScriptTutorProxy(gasUrl, model, tuterHistory);
      thinkingEl.textContent = reply;
      tuterHistory.push({ role: "model", parts: [{ text: reply }] });
      if (tuterHistory.length > 20) tuterHistory = tuterHistory.slice(-20);
    } catch (err) {
      tuterHistory.pop();
      thinkingEl.classList.add("error");
      thinkingEl.textContent = `เกิดข้อผิดพลาดจาก Tutor API: ${err.message}`;
    }
  });

  resetTuterMessages();
}

function resetTuterMessages() {
  const el = document.getElementById("tuterMessages");
  if (!el) return;
  el.innerHTML = "";
  appendTuterMessage(t("tuter.welcome"), "bot");
}

function appendTuterMessage(text, roleClass) {
  const el = document.getElementById("tuterMessages");
  if (!el) return null;
  const div = document.createElement("div");
  div.className = `tuter-msg ${roleClass}`;
  div.textContent = text;
  el.appendChild(div);
  el.scrollTop = el.scrollHeight;
  return div;
}

async function callGoogleGeminiTuter(apiKey, model, contents) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const payload = {
    systemInstruction: {
      parts: [
        {
          text:
            "You are 'Tutor', a friendly, knowledgeable AI tutor for university students. Answer clearly, accurately, and concisely in the same language the user writes (Thai or English). You can answer questions on any topic, including programming, AI Vibe Coding, science, study tips, and general knowledge."
        }
      ]
    },
    contents
  };

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }

  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "";
  if (!text) throw new Error("Empty response from Gemini");
  return text.trim();
}

async function callAppsScriptTutorProxy(gasUrl, model, contents) {
  const res = await fetch(gasUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action: "tutor_ask",
      model,
      contents
    })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) {
    throw new Error(data.error || `Proxy HTTP ${res.status}`);
  }
  return String(data.reply || "").trim();
}
