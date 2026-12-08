/* ==========================================================================
   DIVENCHY — Varian 02: Bold Exhibition
   Vanilla JS: mobile navigation, portfolio filter, and live estimator
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Mobile Menu Toggle
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuToggle && mobileMenu) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
    };

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });

    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Portfolio Category Filter (index.html)
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll("[data-category]");
  const emptyNotice = document.getElementById("portfolio-empty");

  if (filterButtons.length && projectCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach((item) => {
          const active = item === btn;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });

        let visibleCount = 0;
        projectCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const show = selected === "all" || category === selected;
          card.hidden = !show;
          if (show) {
            visibleCount += 1;
          }
        });

        if (emptyNotice) {
          emptyNotice.hidden = visibleCount > 0;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Live Cost Estimator (estimasi.html)
     ------------------------------------------------------------------------ */
  const calcForm = document.getElementById("calc-form");
  if (!calcForm) {
    return;
  }

  const PROJECT_TYPES = {
    Booth: { rate: 1800000, hasDays: true, label: "Booth" },
    Retail: { rate: 2200000, hasDays: false, label: "Retail" },
    Cafe: { rate: 2500000, hasDays: false, label: "Café" },
    Office: { rate: 2300000, hasDays: false, label: "Office" }
  };

  const TIER_FACTORS = {
    Standard: 1.0,
    Premium: 1.35,
    Custom: 1.7
  };

  const CITY_FACTORS = {
    Jakarta: 1.0,
    Bandung: 1.08,
    Surabaya: 1.12,
    "Luar Jawa": 1.2
  };

  const MIN_PROJECT = 15000000;
  const WA_NUMBER = "6281234567890";

  const areaInput = document.getElementById("calc-area");
  const areaValue = document.getElementById("calc-area-value");
  const citySelect = document.getElementById("calc-city");
  const daysGroup = document.getElementById("calc-days-group");
  const daysInput = document.getElementById("calc-days");
  const daysValue = document.getElementById("calc-days-value");

  const resultRange = document.getElementById("calc-result-range");
  const waButton = document.getElementById("calc-wa-btn");

  const outBase = document.getElementById("out-base");
  const outArea = document.getElementById("out-area");
  const outTier = document.getElementById("out-tier");
  const outCity = document.getElementById("out-city");
  const outDaysRow = document.getElementById("out-days-row");
  const outDays = document.getElementById("out-days");
  const outSubtotal = document.getElementById("out-subtotal");
  const outMinNote = document.getElementById("out-min-note");

  function roundTo500k(amount) {
    return Math.round(amount / 500000) * 500000;
  }

  function formatRupiahFull(amount) {
    const rounded = Math.round(amount);
    return "Rp " + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  function formatJuta(amount) {
    return (amount / 1000000).toFixed(1).replace(".", ",");
  }

  function getCheckedValue(name, fallback) {
    const checked = calcForm.querySelector(`input[name="${name}"]:checked`);
    return checked ? checked.value : fallback;
  }

  function updateCalculator() {
    const typeKey = getCheckedValue("projectType", "Booth");
    const typeInfo = PROJECT_TYPES[typeKey] || PROJECT_TYPES.Booth;

    const luas = Number(areaInput.value) || 36;
    const tierKey = getCheckedValue("tier", "Premium");
    const tierFactor = TIER_FACTORS[tierKey] || 1.0;

    const cityKey = citySelect.value || "Jakarta";
    const cityFactor = CITY_FACTORS[cityKey] || 1.0;

    const hari = Number(daysInput.value) || 1;
    const dayFactor = typeInfo.hasDays ? 1 + 0.05 * (hari - 1) : 1;

    // Toggle event-day group visibility for Retail/Café/Office
    if (daysGroup) {
      daysGroup.hidden = !typeInfo.hasDays;
    }
    if (outDaysRow) {
      outDaysRow.hidden = !typeInfo.hasDays;
    }

    if (areaValue) {
      areaValue.textContent = `${luas} m²`;
    }
    if (daysValue) {
      daysValue.textContent = `${hari} hari`;
    }

    const rawSubtotal = typeInfo.rate * luas * tierFactor * cityFactor * dayFactor;
    const effectiveBase = Math.max(rawSubtotal, MIN_PROJECT);
    const low = Math.max(MIN_PROJECT, roundTo500k(effectiveBase * 0.85));
    const high = Math.max(low + 500000, roundTo500k(effectiveBase * 1.15));

    const rangeTextSpace = `Rp ${formatJuta(low)} – ${formatJuta(high)} jt`;
    const rangeTextTight = `Rp ${formatJuta(low)}–${formatJuta(high)} jt`;

    if (resultRange) {
      resultRange.textContent = rangeTextSpace;
    }
    if (outBase) {
      outBase.textContent = `${formatRupiahFull(typeInfo.rate)}/m²`;
    }
    if (outArea) {
      outArea.textContent = `${luas} m²`;
    }
    if (outTier) {
      outTier.textContent = `${tierKey} (×${tierFactor.toFixed(2).replace(".", ",")})`;
    }
    if (outCity) {
      outCity.textContent = `${cityKey} (×${cityFactor.toFixed(2).replace(".", ",")})`;
    }
    if (outDays && typeInfo.hasDays) {
      outDays.textContent = `${hari} hari (×${dayFactor.toFixed(2).replace(".", ",")})`;
    }
    if (outSubtotal) {
      outSubtotal.textContent = formatRupiahFull(rawSubtotal);
    }
    if (outMinNote) {
      outMinNote.hidden = rawSubtotal >= MIN_PROJECT;
    }

    const dayClause = typeInfo.hasDays ? ` (${hari} hari)` : "";
    const message =
      `Halo DIVENCHY, saya ingin konsultasi ${typeInfo.label} ${luas} m² tier ${tierKey} di ${cityKey}${dayClause}. ` +
      `Estimasi dari kalkulator: ${rangeTextTight}.`;

    if (waButton) {
      waButton.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    }
  }

  calcForm.addEventListener("input", updateCalculator);
  calcForm.addEventListener("change", updateCalculator);
  updateCalculator();
})();
