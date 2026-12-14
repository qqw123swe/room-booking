// เจ้าของไฟล์นี้: หัวหน้าทีม
// หน้าที่: 1) สลับแท็บ  2) เก็บ "ข้อมูลกลาง" ของแอป ให้ทุกส่วนเรียกใช้ผ่าน App
// ทุกส่วนอ่าน/เขียนการจองผ่าน App เท่านั้น จะได้ใช้ข้อมูลชุดเดียวกัน
(function () {
  // ===== รายชื่อห้อง (แก้คำอธิบายได้ แต่อย่าเปลี่ยน id) =====
  const ROOMS = [
    { id: "av", name: "ห้องโสตทัศนูปกรณ์", short: "โสต", use: "ฉายสื่อ อบรม ประชุมกลุ่มย่อย", color: "#3B5BDB" },
    { id: "pradu", name: "ห้องประชุมประดู่ทอง", short: "ประดู่", use: "ประชุมครู ประชุมผู้ปกครอง", color: "#E8590C" },
    { id: "dome", name: "โดม", short: "โดม", use: "กิจกรรมกลุ่มใหญ่ กีฬา", color: "#2F9E44" },
    { id: "hall", name: "หอประชุม", short: "หอ", use: "พิธีการ การแสดง กิจกรรมทั้งโรงเรียน", color: "#9C36B5" }
  ];
  const OPEN = "07:00";   // เวลาเปิดให้จอง
  const CLOSE = "18:00";  // เวลาปิด
  const KEY = "nkw-room-booking-v1"; // ชื่อที่ใช้เก็บข้อมูลในเครื่อง

  // ===== อ่าน/บันทึกการจอง (เก็บในเครื่องนี้) =====
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  let bookings = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(bookings)); } catch (e) { /* เครื่องไม่ให้บันทึก */ }
    document.dispatchEvent(new CustomEvent("bookings:changed"));
  }

  // ===== เครื่องมือช่วย =====
  function toMin(t) { const p = t.split(":"); return Number(p[0]) * 60 + Number(p[1]); }
  function pad(n) { return String(n).padStart(2, "0"); }
  function dateKey(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function overlaps(a, b) {
    return a.room === b.room && a.date === b.date &&
      toMin(a.start) < toMin(b.end) && toMin(b.start) < toMin(a.end);
  }

  const App = {
    ROOMS: ROOMS,
    OPEN: OPEN,
    CLOSE: CLOSE,
    toMin: toMin,

    // หาห้องจาก id
    room: function (id) { return ROOMS.find(function (r) { return r.id === id; }); },

    // วันนี้ในรูปแบบ 2026-12-14
    today: function () { return dateKey(new Date()); },
    addDays: function (key, n) { const d = new Date(key + "T00:00:00"); d.setDate(d.getDate() + n); return dateKey(d); },

    // แสดงวันที่แบบไทย เช่น จ. 14 ธ.ค. 69
    formatDate: function (key) {
      return new Date(key + "T00:00:00").toLocaleDateString("th-TH", { weekday: "short", day: "numeric", month: "short", year: "2-digit" });
    },

    // รายการเวลาให้เลือก ทุก 30 นาที
    timeSlots: function () {
      const out = [];
      for (let m = toMin(OPEN); m <= toMin(CLOSE); m += 30) out.push(pad(Math.floor(m / 60)) + ":" + pad(m % 60));
      return out;
    },

    // การจองทั้งหมด เรียงตามวันและเวลา
    getBookings: function () {
      return bookings.slice().sort(function (a, b) {
        return a.date === b.date ? toMin(a.start) - toMin(b.start) : (a.date < b.date ? -1 : 1);
      });
    },

    // หาการจองที่เวลาชนกัน (ไม่มี = null)
    findConflict: function (b) {
      return bookings.find(function (x) { return overlaps(x, b); }) || null;
    },

    // เพิ่มการจอง: คืนค่า { ok: true } หรือ { ok: false, reason: "..." }
    addBooking: function (b) {
      if (!App.room(b.room)) return { ok: false, reason: "กรุณาเลือกห้อง" };
      if (!b.date) return { ok: false, reason: "กรุณาเลือกวันที่" };
      if (!b.name || !b.name.trim()) return { ok: false, reason: "กรุณาใส่ชื่อผู้จอง" };
      if (toMin(b.end) <= toMin(b.start)) return { ok: false, reason: "เวลาเลิกต้องหลังเวลาเริ่ม" };
      const clash = App.findConflict(b);
      if (clash) {
        return { ok: false, reason: "เวลาชนกับการจองของ " + clash.name + " (" + clash.start + "–" + clash.end + ")", conflict: clash };
      }
      const item = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        room: b.room, date: b.date, start: b.start, end: b.end,
        name: b.name.trim(), purpose: (b.purpose || "").trim()
      };
      bookings.push(item);
      save();
      return { ok: true, booking: item };
    },

    cancelBooking: function (id) {
      bookings = bookings.filter(function (x) { return x.id !== id; });
      save();
    },

    clearAll: function () { bookings = []; save(); },

    // ให้ส่วนอื่นรู้เมื่อข้อมูลเปลี่ยน
    onChange: function (fn) { document.addEventListener("bookings:changed", fn); },

    // เปิดแท็บของส่วนอื่น พร้อมส่งข้อมูลไปด้วย เช่น App.openTab("part2", { room: "dome" })
    openTab: function (partId, data) {
      const tab = document.querySelector('.tab[data-part="' + partId + '"]');
      if (tab) tab.click();
      document.dispatchEvent(new CustomEvent("app:open", { detail: Object.assign({ part: partId }, data || {}) }));
      window.scrollTo(0, 0);
    },
    onOpen: function (partId, fn) {
      document.addEventListener("app:open", function (e) { if (e.detail.part === partId) fn(e.detail); });
    },

    // กันข้อความแปลก ๆ ก่อนใส่ใน HTML
    esc: function (s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }
  };
  window.App = App;

  // ===== สลับแท็บ =====
  const tabs = document.querySelectorAll(".tab");
  const parts = document.querySelectorAll(".part");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); });
      parts.forEach(function (p) { p.classList.remove("active"); });
      tab.classList.add("active");
      const target = document.getElementById(tab.dataset.part);
      if (target) target.classList.add("active");
    });
  });
})();
