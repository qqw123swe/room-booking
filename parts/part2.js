// ส่วนที่ 2 — จองห้อง
// ฟอร์มจอง: เลือกห้อง วันที่ เวลา ชื่อผู้จอง กิจกรรม แล้วตรวจว่าเวลาชนกับคนอื่นไหม
(function () {
  const root = document.getElementById("part2");
  if (!root) return;

  const slots = App.timeSlots();
  const roomOptions = App.ROOMS.map(function (r) {
    return '<option value="' + r.id + '">' + App.esc(r.name) + '</option>';
  }).join("");
  const timeOptions = slots.map(function (t) { return '<option>' + t + '</option>'; }).join("");

  root.innerHTML =
    '<h2 class="p2-title">จองห้อง</h2>' +
    '<p class="p2-text">กรอกให้ครบ แล้วกด “จองเลย” ระบบจะเช็กให้ว่าเวลาชนกับคนอื่นไหม</p>' +
    '<form class="p2-form">' +
    '<label class="p2-field">ห้อง<select name="room">' + roomOptions + '</select></label>' +
    '<label class="p2-field">วันที่<input type="date" name="date" required></label>' +
    '<label class="p2-field p2-half">เริ่ม<select name="start">' + timeOptions + '</select></label>' +
    '<label class="p2-field p2-half">เลิก<select name="end">' + timeOptions + '</select></label>' +
    '<label class="p2-field">ชื่อผู้จอง<input name="name" placeholder="เช่น ครูจีรพันธุ์" required></label>' +
    '<label class="p2-field">ใช้ทำอะไร<input name="purpose" placeholder="เช่น ประชุมกลุ่มสาระ"></label>' +
    '<button class="p2-btn" type="submit">จองเลย</button>' +
    '</form>' +
    '<p class="p2-msg" role="status"></p>' +
    '<div class="p2-busy"></div>';

  const form = root.querySelector(".p2-form");
  const msg = root.querySelector(".p2-msg");
  const busy = root.querySelector(".p2-busy");

  // ค่าเริ่มต้น: วันนี้ 08:00–09:00
  form.date.value = App.today();
  form.date.min = App.today();
  form.start.value = "08:00";
  form.end.value = "09:00";

  // แสดงช่วงเวลาที่ห้องนี้ถูกจองแล้วในวันที่เลือก
  function showBusy() {
    const list = App.getBookings().filter(function (b) {
      return b.room === form.room.value && b.date === form.date.value;
    });
    const room = App.room(form.room.value);
    if (!list.length) {
      busy.innerHTML = '<p class="p2-ok">' + App.esc(room.name) + ' ว่างทั้งวัน ' + App.formatDate(form.date.value) + '</p>';
      return;
    }
    busy.innerHTML = '<p class="p2-sub">ช่วงที่ถูกจองแล้ว · ' + App.esc(room.name) + ' · ' + App.formatDate(form.date.value) + '</p>' +
      list.map(function (b) {
        return '<div class="p2-item"><b>' + b.start + '–' + b.end + '</b> ' + App.esc(b.name) +
          (b.purpose ? ' · ' + App.esc(b.purpose) : '') + '</div>';
      }).join("");
  }

  // เลือกเวลาเริ่มแล้ว ขยับเวลาเลิกให้อัตโนมัติ (+1 ชั่วโมง)
  form.start.addEventListener("change", function () {
    if (App.toMin(form.end.value) <= App.toMin(form.start.value)) {
      const i = slots.indexOf(form.start.value);
      form.end.value = slots[Math.min(i + 2, slots.length - 1)];
    }
  });
  form.room.addEventListener("change", showBusy);
  form.date.addEventListener("change", showBusy);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const result = App.addBooking({
      room: form.room.value, date: form.date.value,
      start: form.start.value, end: form.end.value,
      name: form.name.value, purpose: form.purpose.value
    });
    if (result.ok) {
      const b = result.booking;
      msg.className = "p2-msg p2-good";
      msg.textContent = "จองสำเร็จ: " + App.room(b.room).name + " " + App.formatDate(b.date) + " " + b.start + "–" + b.end;
      form.purpose.value = "";
    } else {
      msg.className = "p2-msg p2-bad";
      msg.textContent = "จองไม่ได้: " + result.reason;
    }
    showBusy();
  });

  // มีคนกด "จองห้องนี้" จากส่วนที่ 1
  App.onOpen("part2", function (d) {
    if (d.room) form.room.value = d.room;
    msg.textContent = "";
    showBusy();
    form.name.focus();
  });
  App.onChange(showBusy);
  showBusy();
})();
