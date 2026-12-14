// ส่วนที่ 5 — เจ้าของ: ________  ฟีเจอร์: ________
// กติกาของทีม:
//   1) แก้เฉพาะไฟล์ parts/part5.js และ parts/part5.css เท่านั้น
//   2) ทำงานเฉพาะใน <section id="part5"> (ตัวแปร root ด้านล่าง)
//   3) ตั้งชื่อ class ขึ้นต้นด้วย p5- เช่น p5-btn, p5-title
//   4) ใช้ JavaScript ธรรมดา ไม่ใช้ React หรือไลบรารีจากอินเทอร์เน็ต
//   5) เขียนโค้ดทั้งหมดไว้ในฟังก์ชันนี้ ชื่อตัวแปรจะได้ไม่ชนกับเพื่อน
(function () {
  const root = document.getElementById("part5");
  if (!root) return;

  // ===== วางโค้ดฟีเจอร์ของคุณแทนที่ตัวอย่างข้างล่างนี้ =====
  root.innerHTML = `
    <h2 class="p5-title">ส่วนที่ 5</h2>
    <p class="p5-text">ยังไม่ได้ใส่ฟีเจอร์ — กดปุ่มเพื่อทดสอบว่าไฟล์นี้ทำงาน</p>
    <button class="p5-btn">ทดสอบ</button>
    <p class="p5-out"></p>
  `;

  const btn = root.querySelector(".p5-btn");
  const out = root.querySelector(".p5-out");
  let count = 0;
  btn.addEventListener("click", function () {
    count++;
    out.textContent = "ส่วนที่ 5 ทำงานแล้ว " + count + " ครั้ง";
  });
  // ===== จบส่วนตัวอย่าง =====
})();
