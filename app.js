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

  /* ---------- motion: stagger reveal, count-up, price pulse ---------- */
  (function () {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    Array.prototype.forEach.call(
      document.querySelectorAll(".cards,.trust-in,.gallery,.steps,.svc-grid,.grid-products,.rows,.chips,.faq"),
      function (g) {
        Array.prototype.forEach.call(g.children, function (c, i) {
          c.style.setProperty("--d", Math.min(i * 80, 480) + "ms");
        });
      }
    );

    function animate(el) {
      var box = el.querySelector("bdi") || el;
      var m = (box.textContent || "").trim().match(/^([0-9,]{1,12})(\s*\+)?$/);
      if (!m) return;
      var target = Number(m[1].replace(/,/g, ""));
      if (!isFinite(target) || target <= 0) return;
      var suffix = m[2] ? "+" : "";
      if (reduce) { box.textContent = target.toLocaleString("en-US") + suffix; return; }
      var t0 = null;
      function step(ts) {
        if (t0 === null) t0 = ts;
        var p = Math.min(1, (ts - t0) / 1000);
        var e = 1 - Math.pow(1 - p, 3);
        box.textContent = Math.round(target * e).toLocaleString("en-US") + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    var counters = document.querySelectorAll(".trust-item b,.price span,.svc-price b");
    if ("IntersectionObserver" in window && counters.length) {
      var cio = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (en.isIntersecting) { animate(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.4 });
      Array.prototype.forEach.call(counters, function (c) { cio.observe(c); });
    }

    function pulse(el) {
      if (!el || reduce) return;
      el.classList.remove("bump");
      void el.offsetWidth;
      el.classList.add("bump");
    }
    var total = document.getElementById("fTotal") || document.getElementById("fPrice");
    if (total && !reduce && window.MutationObserver) {
      new MutationObserver(function () { pulse(total); })
        .observe(total, { childList: true, characterData: true, subtree: true });
    }
  })();

  /* before / after compare slider */
  (function () {
    var ba = document.getElementById("ba"), r = document.getElementById("baRange");
    if (!ba || !r) return;
    var set = function () { ba.style.setProperty("--p", r.value + "%"); };
    r.addEventListener("input", set);
    set();
  })();
})();
