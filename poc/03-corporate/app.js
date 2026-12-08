/**
 * DIVENCHY — Varian 03 (Clean Corporate Trust)
 * Interactive controls: mobile drawer, portfolio category filter, live cost estimator.
 */
(function () {
  "use strict";

  const WA_NUMBER = "6281234567890";

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  function initMobileMenu() {
    const toggleBtn = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (!toggleBtn || !mobileNav) return;

    const closeMenu = () => {
      mobileNav.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.setAttribute("aria-label", "Buka menu navigasi");
      document.body.style.overflow = "";
    };

    const openMenu = () => {
      mobileNav.classList.add("is-open");
      toggleBtn.setAttribute("aria-expanded", "true");
      toggleBtn.setAttribute("aria-label", "Tutup menu navigasi");
      document.body.style.overflow = "hidden";
    };

    toggleBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.contains("is-open");
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileNav.classList.contains("is-open")) {
        closeMenu();
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820 && mobileNav.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Portfolio Category Filter (index.html)
     -------------------------------------------------------------------------- */
  function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll("[data-filter]");
    const projectCards = document.querySelectorAll("[data-category]");
    const countLabel = document.getElementById("portfolio-count");

    if (!filterButtons.length || !projectCards.length) return;

    const applyFilter = (category) => {
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        const matches = category === "all" || cardCat === category;
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      filterButtons.forEach((btn) => {
        const isSelected = btn.getAttribute("data-filter") === category;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      if (countLabel) {
        countLabel.textContent =
          category === "all"
            ? `Menampilkan ${visibleCount} proyek pilihan`
            : `Menampilkan ${visibleCount} proyek kategori ${category}`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.getAttribute("data-filter") || "all");
      });
    });
  }

  /* --------------------------------------------------------------------------
     Live Project Cost Calculator (estimasi.html)
     -------------------------------------------------------------------------- */
  function initCalculator() {
    const form = document.getElementById("estimator-form");
    if (!form) return;

    const PROJECT_RATES = {
      Booth: { rate: 1800000, isEvent: true },
      Retail: { rate: 2200000, isEvent: false },
      "Café": { rate: 2500000, isEvent: false },
      Office: { rate: 2400000, isEvent: false },
    };

    const TIER_FACTORS = {
      Standard: 1.0,
      Premium: 1.35,
      Custom: 1.7,
    };

    const CITY_FACTORS = {
      Jakarta: 1.0,
      Bandung: 1.08,
      Surabaya: 1.12,
      "Luar Jawa": 1.2,
    };

    const MIN_SUBTOTAL = 15000000;
    const RANGE_SPREAD = 0.15;
    const ROUND_STEP = 500000;

    const areaInput = document.getElementById("calc-area");
    const areaDisplay = document.getElementById("calc-area-value");
    const citySelect = document.getElementById("calc-city");
    const daysGroup = document.getElementById("calc-days-group");
    const daysSelect = document.getElementById("calc-days");

    const outRange = document.getElementById("out-range");
    const outMinNote = document.getElementById("out-min-note");
    const outRate = document.getElementById("out-rate");
    const outArea = document.getElementById("out-area");
    const outTier = document.getElementById("out-tier");
    const outCity = document.getElementById("out-city");
    const outDaysRow = document.getElementById("out-days-row");
    const outDays = document.getElementById("out-days");
    const outSubtotal = document.getElementById("out-subtotal");
    const outWaBtn = document.getElementById("out-wa-btn");

    const formatIdr = (num) =>
      "Rp " + Math.round(num).toLocaleString("id-ID");

    const formatMillions = (num) =>
      (num / 1000000).toLocaleString("id-ID", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      });

    const formatFactor = (factor) =>
      "×" + factor.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const roundNearest500k = (num) =>
      Math.round(num / ROUND_STEP) * ROUND_STEP;

    const getCheckedValue = (name, fallback) => {
      const checked = form.querySelector(`input[name="${name}"]:checked`);
      return checked ? checked.value : fallback;
    };

    const updateCalculator = () => {
      const projectType = getCheckedValue("projectType", "Booth");
      const tier = getCheckedValue("tier", "Premium");
      const area = Number(areaInput ? areaInput.value : 36);
      const city = citySelect ? citySelect.value : "Jakarta";
      const days = Number(daysSelect ? daysSelect.value : 3);

      const projectMeta = PROJECT_RATES[projectType] || PROJECT_RATES.Booth;
      const tierFactor = TIER_FACTORS[tier] ?? 1.0;
      const cityFactor = CITY_FACTORS[city] ?? 1.0;
      const dayFactor = projectMeta.isEvent ? 1 + 0.05 * (days - 1) : 1.0;

      if (daysGroup) {
        daysGroup.hidden = !projectMeta.isEvent;
      }
      if (outDaysRow) {
        outDaysRow.hidden = !projectMeta.isEvent;
      }

      if (areaDisplay) {
        areaDisplay.textContent = `${area} m²`;
      }

      const rawSubtotal =
        projectMeta.rate * area * tierFactor * cityFactor * dayFactor;
      const effectiveSubtotal = Math.max(MIN_SUBTOTAL, rawSubtotal);
      const lowEstimate = roundNearest500k(effectiveSubtotal * (1 - RANGE_SPREAD));
      const highEstimate = roundNearest500k(effectiveSubtotal * (1 + RANGE_SPREAD));

      const rangeDisplay = `Rp ${formatMillions(lowEstimate)} – ${formatMillions(highEstimate)} jt`;
      const rangeCompact = `Rp ${formatMillions(lowEstimate)}–${formatMillions(highEstimate)} jt`;

      if (outRange) outRange.textContent = rangeDisplay;
      if (outMinNote) {
        outMinNote.hidden = rawSubtotal >= MIN_SUBTOTAL;
      }
      if (outRate) outRate.textContent = `${formatIdr(projectMeta.rate)} / m²`;
      if (outArea) outArea.textContent = `${area} m²`;
      if (outTier) outTier.textContent = `${tier} (${formatFactor(tierFactor)})`;
      if (outCity) outCity.textContent = `${city} (${formatFactor(cityFactor)})`;
      if (outDays && projectMeta.isEvent) {
        outDays.textContent = `${days} hari (${formatFactor(dayFactor)})`;
      }
      if (outSubtotal) outSubtotal.textContent = formatIdr(effectiveSubtotal);

      if (outWaBtn) {
        const waText = projectMeta.isEvent
          ? `Halo DIVENCHY, saya ingin konsultasi ${projectType} ${area} m² tier ${tier} di ${city} (${days} hari). Estimasi dari kalkulator: ${rangeCompact}.`
          : `Halo DIVENCHY, saya ingin konsultasi ${projectType} ${area} m² tier ${tier} di ${city}. Estimasi dari kalkulator: ${rangeCompact}.`;
        outWaBtn.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`;
      }
    };

    form.addEventListener("input", updateCalculator);
    form.addEventListener("change", updateCalculator);
    updateCalculator();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initPortfolioFilter();
    initCalculator();
  });
})();
