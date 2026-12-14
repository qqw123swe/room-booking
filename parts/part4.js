// ส่วนที่ 4 — เจ้าของ: ________  ฟีเจอร์: ________
// กติกาของทีม:
//   1) แก้เฉพาะไฟล์ parts/part4.js และ parts/part4.css เท่านั้น
//   2) ทำงานเฉพาะใน <section id="part4"> (ตัวแปร root ด้านล่าง)
//   3) ตั้งชื่อ class ขึ้นต้นด้วย p4- เช่น p4-btn, p4-title
//   4) ใช้ JavaScript ธรรมดา ไม่ใช้ React หรือไลบรารีจากอินเทอร์เน็ต
//   5) เขียนโค้ดทั้งหมดไว้ในฟังก์ชันนี้ ชื่อตัวแปรจะได้ไม่ชนกับเพื่อน
(function () {
  const root = document.getElementById("part4");
  if (!root) return;

  // ===== วางโค้ดฟีเจอร์ของคุณแทนที่ตัวอย่างข้างล่างนี้ =====
  root.innerHTML = `
    <h2 class="p4-title">ส่วนที่ 4</h2>
    <p class="p4-text">ยังไม่ได้ใส่ฟีเจอร์ — กดปุ่มเพื่อทดสอบว่าไฟล์นี้ทำงาน</p>
    <button class="p4-btn">ทดสอบ</button>
    <p class="p4-out"></p>
  `;

  const btn = root.querySelector(".p4-btn");
  const out = root.querySelector(".p4-out");
  let count = 0;
  btn.addEventListener("click", function () {
    count++;
    out.textContent = "ส่วนที่ 4 ทำงานแล้ว " + count + " ครั้ง";
  });
  // ===== จบส่วนตัวอย่าง =====
})();
