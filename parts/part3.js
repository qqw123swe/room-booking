// ส่วนที่ 3 — ตารางการจอง
// เลือกวัน แล้วดูแถบเวลาของทุกห้อง ช่วงที่ถูกจองเป็นแถบสี
(function () {
  const root = document.getElementById("part3");
  if (!root) return;

  const start = App.toMin(App.OPEN);
  const span = App.toMin(App.CLOSE) - start;
  let day = App.today();

  root.innerHTML =
    '<h2 class="p3-title">ตารางการจอง</h2>' +
    '<div class="p3-bar">' +
    '<button class="p3-nav" data-step="-1" aria-label="วันก่อนหน้า">‹</button>' +
    '<input type="date" class="p3-date">' +
    '<button class="p3-nav" data-step="1" aria-label="วันถัดไป">›</button>' +
    '<button class="p3-today">วันนี้</button>' +
    '</div>' +
    '<p class="p3-day"></p>' +
    '<div class="p3-rows"></div>';

  const input = root.querySelector(".p3-date");
  const label = root.querySelector(".p3-day");
  const rows = root.querySelector(".p3-rows");

  function pos(t) { return ((App.toMin(t) - start) / span * 100).toFixed(2) + "%"; }

  function render() {
    input.value = day;
    label.textContent = App.formatDate(day);
    let ticks = "";
    for (let h = start / 60; h <= (start + span) / 60; h++) {
      ticks += '<span class="p3-tick" style="left:' + pos(String(h).padStart(2, "0") + ":00") + '">' + h + '</span>';
    }
    rows.innerHTML = App.ROOMS.map(function (room) {
      const list = App.getBookings().filter(function (b) { return b.room === room.id && b.date === day; });
      const blocks = list.map(function (b) {
        const width = ((App.toMin(b.end) - App.toMin(b.start)) / span * 100).toFixed(2) + "%";
        return '<div class="p3-block" style="left:' + pos(b.start) + ';width:' + width + '" title="' +
          b.start + '–' + b.end + ' ' + App.esc(b.name) + '">' + b.start + ' ' + App.esc(b.name) + '</div>';
      }).join("");
      const text = list.length
        ? list.map(function (b) { return b.start + '–' + b.end + ' ' + App.esc(b.name) + (b.purpose ? ' (' + App.esc(b.purpose) + ')' : ''); }).join(" · ")
        : "ว่างทั้งวัน";
      return '<div class="p3-row" style="--room:' + room.color + '">' +
        '<div class="p3-name">' + App.esc(room.name) + '</div>' +
        '<div class="p3-track">' + ticks + blocks + '</div>' +
        '<div class="p3-list">' + text + '</div>' +
        '</div>';
    }).join("");
  }

  root.querySelectorAll(".p3-nav").forEach(function (btn) {
    btn.addEventListener("click", function () { day = App.addDays(day, Number(btn.dataset.step)); render(); });
  });
  root.querySelector(".p3-today").addEventListener("click", function () { day = App.today(); render(); });
  input.addEventListener("change", function () { if (input.value) { day = input.value; render(); } });

  App.onOpen("part3", function (d) { if (d.date) { day = d.date; } render(); });
  App.onChange(render);
  render();
})();
