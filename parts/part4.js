// ส่วนที่ 4 — ค้นหา/ยกเลิก
// ค้นหาการจองจากชื่อหรือกิจกรรม และยกเลิกการจอง (กด 2 ครั้งเพื่อยืนยัน)
(function () {
  const root = document.getElementById("part4");
  if (!root) return;

  root.innerHTML =
    '<h2 class="p4-title">ค้นหา / ยกเลิกการจอง</h2>' +
    '<input class="p4-search" type="search" placeholder="พิมพ์ชื่อผู้จอง หรือกิจกรรม เช่น ครูจีรพันธุ์">' +
    '<label class="p4-check"><input type="checkbox" class="p4-old"> แสดงการจองที่ผ่านไปแล้วด้วย</label>' +
    '<div class="p4-list"></div>';

  const search = root.querySelector(".p4-search");
  const showOld = root.querySelector(".p4-old");
  const listBox = root.querySelector(".p4-list");

  function render() {
    const q = search.value.trim().toLowerCase();
    const today = App.today();
    const list = App.getBookings().filter(function (b) {
      if (!showOld.checked && b.date < today) return false;
      return !q || (b.name + " " + b.purpose).toLowerCase().indexOf(q) !== -1;
    });
    if (!list.length) {
      listBox.innerHTML = '<p class="p4-empty">ไม่พบการจอง</p>';
      return;
    }
    listBox.innerHTML = list.map(function (b) {
      const room = App.room(b.room);
      return '<div class="p4-item" style="--room:' + room.color + '">' +
        '<div class="p4-info"><b>' + App.esc(room.name) + '</b>' +
        '<span>' + App.formatDate(b.date) + ' · ' + b.start + '–' + b.end + '</span>' +
        '<span>' + App.esc(b.name) + (b.purpose ? ' · ' + App.esc(b.purpose) : '') + '</span></div>' +
        '<button class="p4-cancel" data-id="' + b.id + '">ยกเลิก</button>' +
        '</div>';
    }).join("");

    listBox.querySelectorAll(".p4-cancel").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.classList.contains("p4-sure")) {
          App.cancelBooking(btn.dataset.id);   // กดครั้งที่ 2 = ยกเลิกจริง
        } else {
          btn.classList.add("p4-sure");         // กดครั้งแรก = ถามยืนยัน
          btn.textContent = "กดอีกครั้งเพื่อยืนยัน";
          setTimeout(function () { btn.classList.remove("p4-sure"); btn.textContent = "ยกเลิก"; }, 3000);
        }
      });
    });
  }

  search.addEventListener("input", render);
  showOld.addEventListener("change", render);
  App.onChange(render);
  render();
})();
