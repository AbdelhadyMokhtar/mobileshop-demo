(function () {
  "use strict";

  var WA_NUMBER = "201159722749";
  var WARRANTY = "3 شهور";

  function money(n) { return Math.round(n).toLocaleString("en-US"); }
  function waLink(text) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  }

  var form = document.getElementById("estForm");
  var selModel = document.getElementById("fModel");
  var selFault = document.getElementById("fFault");
  var inName = document.getElementById("fName");
  var inPhone = document.getElementById("fPhone");
  var outPrice = document.getElementById("fPrice");
  var outTime = document.getElementById("fTime");
  var outLine = document.getElementById("fLine");

  function selected() {
    var m = selModel.options[selModel.selectedIndex];
    var f = selFault.options[selFault.selectedIndex];
    var tier = Number(m.value);
    var factor = Number(f.value);
    var raw = tier * factor * 100;
    var price = Math.max(150, Math.round(raw / 50) * 50);
    return {
      model: m.getAttribute("data-name"),
      fault: f.getAttribute("data-name"),
      time: f.getAttribute("data-time"),
      price: price
    };
  }

  function update() {
    var s = selected();
    outPrice.textContent = money(s.price) + " ج.م";
    outTime.textContent = "وقت الإصلاح: " + s.time;
    outLine.textContent = s.model + " · " + s.fault + " · الفحص مجاني والسعر بيتأكد قبل الشغل.";
  }

  [selModel, selFault].forEach(function (el) { el.addEventListener("change", update); });
  update();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var s = selected();
    var name = (inName.value || "").trim();
    var phone = (inPhone.value || "").trim();
    if (!name) { inName.focus(); return; }
    var lines = [
      "مرحبًا فيكس،",
      "عايز أحجز ميعاد صيانة.",
      "",
      "الموديل: " + s.model,
      "العطل: " + s.fault,
      "السعر التقديري: " + money(s.price) + " ج.م",
      "وقت الإصلاح المتوقع: " + s.time,
      "الضمان: " + WARRANTY,
      "",
      "الاسم: " + name,
      "الموبايل: " + (phone || "—")
    ];
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-wa]"), function (el) {
    el.setAttribute("href", waLink("مرحبًا فيكس، عايز أعرف سعر إصلاح وحالة القطع المتاحة."));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    Array.prototype.forEach.call(document.querySelectorAll(".sec, .trust, .shot, .steps li, .row"), function (t) {
      t.classList.add("reveal"); io.observe(t);
    });
  }
})();
