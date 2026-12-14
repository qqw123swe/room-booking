// ส่วนที่ 5 — สรุป
// นับการจองแต่ละห้องในเดือนนี้ แสดงเป็นกราฟแท่ง และมีปุ่มใส่ข้อมูลตัวอย่าง/ล้างข้อมูล
(function () {
  const root = document.getElementById("part5");
  if (!root) return;

  function render() {
    const today = App.today();
    const month = today.slice(0, 7); // เช่น 2026-12
    const all = App.getBookings();
    const thisMonth = all.filter(function (b) { return b.date.slice(0, 7) === month; });
    const upcoming = all.filter(function (b) { return b.date >= today; });

    const counts = App.ROOMS.map(function (r) {
      const list = thisMonth.filter(function (b) { return b.room === r.id; });
      const hours = list.reduce(function (s, b) { return s + (App.toMin(b.end) - App.toMin(b.start)) / 60; }, 0);
      return { room: r, n: list.length, hours: hours };
    });
    const max = Math.max(1, Math.max.apply(null, counts.map(function (c) { return c.n; })));
    const top = counts.slice().sort(function (a, b) { return b.n - a.n; })[0];

    root.innerHTML =
      '<h2 class="p5-title">สรุปการจองเดือนนี้</h2>' +
      '<div class="p5-stats">' +
      '<div class="p5-stat"><b>' + thisMonth.length + '</b><span>การจองเดือนนี้</span></div>' +
      '<div class="p5-stat"><b>' + upcoming.length + '</b><span>การจองที่ยังไม่ถึง</span></div>' +
      '<div class="p5-stat"><b>' + (top && top.n ? App.esc(top.room.short) : '-') + '</b><span>ห้องที่จองบ่อยสุด</span></div>' +
      '</div>' +
      '<div class="p5-chart">' + counts.map(function (c) {
        return '<div class="p5-row"><span class="p5-name">' + App.esc(c.room.name) + '</span>' +
          '<div class="p5-track"><div class="p5-fill" style="width:' + (c.n / max * 100) + '%;background:' + c.room.color + '"></div></div>' +
          '<span class="p5-num">' + c.n + ' ครั้ง · ' + c.hours.toFixed(1) + ' ชม.</span></div>';
      }).join("") + '</div>' +
      '<div class="p5-tools">' +
      '<button class="p5-btn p5-sample">ใส่ข้อมูลตัวอย่าง</button>' +
      '<button class="p5-btn p5-clear">ล้างข้อมูลทั้งหมด</button>' +
      '</div>' +
      '<p class="p5-note">ข้อมูลการจองเก็บไว้ในเครื่องนี้เท่านั้น เปิดจากเครื่องอื่นจะไม่เห็น</p>';

    root.querySelector(".p5-sample").addEventListener("click", addSample);
    const clear = root.querySelector(".p5-clear");
    clear.addEventListener("click", function () {
      if (clear.dataset.sure) { App.clearAll(); return; }
      clear.dataset.sure = "1";
      clear.textContent = "กดอีกครั้งเพื่อล้างจริง";
      setTimeout(function () { delete clear.dataset.sure; clear.textContent = "ล้างข้อมูลทั้งหมด"; }, 3000);
    });
  }

  // ข้อมูลตัวอย่างสำหรับทดลอง (ข้ามช่วงที่ชนกับการจองเดิม)
  function addSample() {
    const d0 = App.today(), d1 = App.addDays(d0, 1), d2 = App.addDays(d0, 2);
    [
      { room: "av", date: d0, start: "08:30", end: "10:00", name: "ครูจีรพันธุ์", purpose: "สอนวิทยาการคำนวณ ม.6" },
      { room: "pradu", date: d0, start: "13:00", end: "15:00", name: "ฝ่ายวิชาการ", purpose: "ประชุมกลุ่มสาระ" },
      { room: "dome", date: d0, start: "15:30", end: "17:00", name: "ครูพละ", purpose: "ซ้อมกีฬาสี" },
      { room: "hall", date: d1, start: "08:00", end: "12:00", name: "ฝ่ายกิจการนักเรียน", purpose: "ปฐมนิเทศ" },
      { room: "av", date: d1, start: "13:00", end: "14:30", name: "ชุมนุมคอมพิวเตอร์", purpose: "อบรมทำเว็บ" },
      { room: "pradu", date: d2, start: "09:00", end: "11:00", name: "ครูประจำชั้น ม.6", purpose: "ประชุมผู้ปกครอง" }
    ].forEach(function (b) { App.addBooking(b); });
  }

  App.onChange(render);
  render();
})();
