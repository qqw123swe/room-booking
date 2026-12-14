// ส่วนที่ 3 — เจ้าของ: ________  ฟีเจอร์: ________
// กติกาของทีม:
//   1) แก้เฉพาะไฟล์ parts/part3.js และ parts/part3.css เท่านั้น
//   2) ทำงานเฉพาะใน <section id="part3"> (ตัวแปร root ด้านล่าง)
//   3) ตั้งชื่อ class ขึ้นต้นด้วย p3- เช่น p3-btn, p3-title
//   4) ใช้ JavaScript ธรรมดา ไม่ใช้ React หรือไลบรารีจากอินเทอร์เน็ต
//   5) เขียนโค้ดทั้งหมดไว้ในฟังก์ชันนี้ ชื่อตัวแปรจะได้ไม่ชนกับเพื่อน
(function () {
  const root = document.getElementById("part3");
  if (!root) return;

  // ===== วางโค้ดฟีเจอร์ของคุณแทนที่ตัวอย่างข้างล่างนี้ =====
  root.innerHTML = `
    <h2 class="p3-title">ส่วนที่ 3</h2>
    <p class="p3-text">ยังไม่ได้ใส่ฟีเจอร์ — กดปุ่มเพื่อทดสอบว่าไฟล์นี้ทำงาน</p>
    <button class="p3-btn">ทดสอบ</button>
    <p class="p3-out"></p>
  `;

  const btn = root.querySelector(".p3-btn");
  const out = root.querySelector(".p3-out");
  let count = 0;
  btn.addEventListener("click", function () {
    count++;
    out.textContent = "ส่วนที่ 3 ทำงานแล้ว " + count + " ครั้ง";
  });
  // ===== จบส่วนตัวอย่าง =====
})();
