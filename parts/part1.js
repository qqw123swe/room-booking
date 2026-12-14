// ส่วนที่ 1 — ห้องทั้งหมด
// แสดงการ์ดห้อง 4 ห้อง บอกว่าตอนนี้ว่างไหม การจองถัดไป และปุ่ม "จองห้องนี้"
(function () {
  const root = document.getElementById("part1");
  if (!root) return;

  function nowMin() { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); }

  function render() {
    const today = App.today();
    const now = nowMin();
    let html = '<h2 class="p1-title">ห้องทั้งหมด</h2>' +
      '<p class="p1-text">สถานะของวันนี้ ' + App.formatDate(today) + ' · กดปุ่มเพื่อจองห้องที่ต้องการ</p>' +
      '<div class="p1-grid">';

    App.ROOMS.forEach(function (room) {
      const list = App.getBookings().filter(function (b) { return b.room === room.id && b.date === today; });
      const using = list.find(function (b) { return App.toMin(b.start) <= now && now < App.toMin(b.end); });
      const next = list.find(function (b) { return App.toMin(b.start) > now; });

      const status = using
        ? '<span class="p1-chip p1-busy">มีคนใช้ ถึง ' + using.end + '</span>'
        : '<span class="p1-chip p1-free">ว่างตอนนี้</span>';
      const nextText = next
        ? 'จองถัดไป ' + next.start + '–' + next.end + ' · ' + App.esc(next.name)
        : 'วันนี้ไม่มีการจองต่อจากนี้';

      html += '<div class="p1-card" style="--room:' + room.color + '">' +
        '<div class="p1-top"><span class="p1-badge">' + App.esc(room.short) + '</span>' + status + '</div>' +
        '<h3 class="p1-name">' + App.esc(room.name) + '</h3>' +
        '<p class="p1-use">' + App.esc(room.use) + '</p>' +
        '<p class="p1-next">' + nextText + '</p>' +
        '<p class="p1-count">วันนี้จองแล้ว ' + list.length + ' ครั้ง</p>' +
        '<button class="p1-btn" data-room="' + room.id + '">จองห้องนี้</button>' +
        '</div>';
    });
    html += '</div>';
    root.innerHTML = html;

    root.querySelectorAll(".p1-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { App.openTab("part2", { room: btn.dataset.room }); });
    });
  }

  render();
  App.onChange(render);
  setInterval(render, 60000); // อัปเดตสถานะทุก 1 นาที
})();
