// เจ้าของไฟล์นี้: หัวหน้าทีม
// หน้าที่: สลับแท็บ ให้แสดงทีละส่วน (ปกติไม่ต้องแก้)
(function () {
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
