/* DIVHENCY — interactions */

(function () {
  "use strict";

  /* ---------- nav ---------- */
  var nav = document.getElementById("nav");
  var toggle = nav && nav.querySelector(".nav-toggle");
  if (nav && toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- hero lens light ---------- */
  var lens = document.querySelector(".hero-lens");
  if (lens && window.matchMedia("(hover: hover)").matches) {
    lens.addEventListener("pointermove", function (e) {
      var r = lens.getBoundingClientRect();
      lens.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
      lens.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
    });
  }

  /* ---------- reveal ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- calculator ---------- */
  var form = document.getElementById("calc");
  if (!form) return;

  var rate = { booth: 1800000, panggung: 2000000, interior: 2400000 };
  var label = { booth: "Booth", panggung: "Panggung & backdrop", interior: "Interior" };
  var tierFactor = { standard: 1, premium: 1.35, custom: 1.7 };
  var tierText = { standard: "Standard", premium: "Premium", custom: "Custom" };
  var cityFactor = { jakarta: 1, bandung: 1.08, surabaya: 1.12, luar: 1.2 };
  var cityText = { jakarta: "Jakarta", bandung: "Bandung", surabaya: "Surabaya", luar: "Luar Jawa" };

  var state = { type: "booth", tier: "standard", city: "jakarta" };

  var area = document.getElementById("area");
  var days = document.getElementById("days");
  var areaOut = document.getElementById("areaOut");
  var daysOut = document.getElementById("daysOut");
  var daysField = document.getElementById("daysField");
  var figure = document.getElementById("resultFigure");
  var note = document.getElementById("resultNote");
  var waBtn = document.getElementById("waBtn");

  var rowBase = document.getElementById("rowBase");
  var rowArea = document.getElementById("rowArea");
  var rowTier = document.getElementById("rowTier");
  var rowCity = document.getElementById("rowCity");
  var rowDays = document.getElementById("rowDays");

  var nf = new Intl.NumberFormat("id-ID");

  function millions(v) {
    var m = v / 1000000;
    return (Math.round(m * 10) / 10).toFixed(1).replace(".", ",");
  }

  function round500(v) {
    return Math.round(v / 500000) * 500000;
  }

  function usesDays() {
    return state.type !== "interior";
  }

  function compute() {
    var a = Number(area.value);
    var d = usesDays() ? Number(days.value) : 1;
    var dayFactor = usesDays() ? 1 + 0.05 * (d - 1) : 1;

    var subtotal = rate[state.type] * a * tierFactor[state.tier] * cityFactor[state.city] * dayFactor;
    subtotal = Math.max(subtotal, 15000000);

    var low = Math.max(round500(subtotal * 0.85), 15000000);
    var high = round500(subtotal * 1.15);

    areaOut.textContent = a + " m²";
    daysOut.textContent = d + " hari";

    figure.innerHTML = "Rp " + millions(low) + " – " + millions(high) + " <small>jt</small>";

    note.textContent =
      label[state.type] + " " + a + " m² · " + tierText[state.tier] + " · " +
      cityText[state.city] + (usesDays() ? " · " + d + " hari" : "");

    rowBase.textContent = "Rp " + nf.format(rate[state.type]) + "/m²";
    rowArea.textContent = a + " m²";
    rowTier.textContent = "×" + tierFactor[state.tier].toFixed(2).replace(".", ",");
    rowCity.textContent = "×" + cityFactor[state.city].toFixed(2).replace(".", ",");
    rowDays.textContent = usesDays() ? "×" + dayFactor.toFixed(2).replace(".", ",") : "—";

    daysField.style.display = usesDays() ? "" : "none";

    var msg = "Halo Divhency, saya ingin konsultasi " + label[state.type] + " " + a +
      " m² tier " + tierText[state.tier] + " di " + cityText[state.city] +
      (usesDays() ? " (" + d + " hari)" : "") +
      ". Estimasi dari kalkulator: Rp " + millions(low) + "–" + millions(high) + " jt.";
    waBtn.href = "https://wa.me/6281311200020?text=" + encodeURIComponent(msg);
  }

  form.querySelectorAll("[data-type]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.type = b.dataset.type;
      form.querySelectorAll("[data-type]").forEach(function (x) {
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      compute();
    });
  });

  form.querySelectorAll("[data-tier]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.tier = b.dataset.tier;
      form.querySelectorAll("[data-tier]").forEach(function (x) {
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      compute();
    });
  });

  document.getElementById("city").addEventListener("change", function (e) {
    state.city = e.target.value;
    compute();
  });

  area.addEventListener("input", compute);
  days.addEventListener("input", compute);
  form.addEventListener("submit", function (e) { e.preventDefault(); });

  compute();
})();
