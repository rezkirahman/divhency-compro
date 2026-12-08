/* ==========================================================================
   DIVENCHY — Varian 01: Editorial / Architectural
   Vanilla JS: Mobile menu, Testimonial stage switcher, Live Calculator
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Mobile Navigation Drawer */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileDrawer = document.getElementById('mobile-nav');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.textContent = isOpen ? 'Tutup' : 'Menu';
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = 'Menu';
      });
    });
  }

  /* 2. Testimonial Editorial Stage (One Large Quote Per Screen) */
  const quoteStage = document.querySelector('[data-testimonial-stage]');
  if (quoteStage) {
    const testimonials = [
      {
        quote: '“Booth kami jadi pusat perhatian selama pameran. Timnya rapi dan tepat waktu.”',
        author: 'Rani',
        role: 'Marketing Lead, NORDIK — JIExpo'
      },
      {
        quote: '“Dari brief sampai instalasi semuanya jelas. Nggak ada drama H-1.”',
        author: 'Bagas',
        role: 'Owner, KOPI RUANG — Kemang'
      },
      {
        quote: '“Hasilnya melebihi render. Klien kami langsung minta repeat order.”',
        author: 'Sinta',
        role: 'Brand Manager, MIRA BEAUTY — Grand Indonesia'
      }
    ];

    let activeIndex = 0;
    const quoteEl = quoteStage.querySelector('[data-quote-text]');
    const authorEl = quoteStage.querySelector('[data-quote-author]');
    const roleEl = quoteStage.querySelector('[data-quote-role]');
    const tabs = Array.from(quoteStage.querySelectorAll('[data-quote-tab]'));
    const prevBtn = quoteStage.querySelector('[data-quote-prev]');
    const nextBtn = quoteStage.querySelector('[data-quote-next]');

    function renderQuote(index) {
      activeIndex = (index + testimonials.length) % testimonials.length;
      const item = testimonials[activeIndex];
      if (quoteEl) quoteEl.textContent = item.quote;
      if (authorEl) authorEl.textContent = item.author;
      if (roleEl) roleEl.textContent = item.role;

      tabs.forEach((tab, idx) => {
        tab.setAttribute('aria-selected', String(idx === activeIndex));
      });
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => renderQuote(idx));
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => renderQuote(activeIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => renderQuote(activeIndex + 1));
    }
  }

  /* 3. Live Cost Calculator (estimasi.html) */
  const calcForm = document.getElementById('estimator-form');
  if (calcForm) {
    const RATES = {
      booth: { label: 'Booth', rate: 1800000, hasDays: true },
      retail: { label: 'Retail', rate: 2200000, hasDays: false },
      cafe: { label: 'Café', rate: 2500000, hasDays: false }
    };

    const TIERS = {
      standard: { label: 'Standard', factor: 1.0 },
      premium: { label: 'Premium', factor: 1.35 },
      custom: { label: 'Custom', factor: 1.7 }
    };

    const CITIES = {
      jakarta: { label: 'Jakarta', factor: 1.0 },
      bandung: { label: 'Bandung', factor: 1.08 },
      surabaya: { label: 'Surabaya', factor: 1.12 },
      luarjawa: { label: 'Luar Jawa', factor: 1.2 }
    };

    const MIN_BUDGET = 15000000;

    const areaInput = document.getElementById('calc-area');
    const areaDisplay = document.getElementById('calc-area-val');
    const daysField = document.getElementById('calc-days-field');
    const daysInput = document.getElementById('calc-days');
    const daysDisplay = document.getElementById('calc-days-val');

    const totalRangeEl = document.getElementById('calc-range-display');
    const rowBaseEl = document.getElementById('row-base');
    const rowAreaEl = document.getElementById('row-area');
    const rowTierEl = document.getElementById('row-tier');
    const rowCityEl = document.getElementById('row-city');
    const rowDaysWrap = document.getElementById('row-days-wrap');
    const rowDaysEl = document.getElementById('row-days');
    const rowSubtotalEl = document.getElementById('row-subtotal');
    const waCtaEl = document.getElementById('calc-wa-cta');

    const nfInt = new Intl.NumberFormat('id-ID');
    const nfDecimal = new Intl.NumberFormat('id-ID', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    });
    const nfFactor = new Intl.NumberFormat('id-ID', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 2
    });

    function roundTo500k(value) {
      return Math.round(value / 500000) * 500000;
    }

    function formatMillions(value) {
      return nfDecimal.format(value / 1000000);
    }

    function formatRupiah(value) {
      return 'Rp ' + nfInt.format(Math.round(value));
    }

    function getSelectedValue(name) {
      const checked = calcForm.querySelector(`input[name="${name}"]:checked`);
      return checked ? checked.value : null;
    }

    function updateCalculator() {
      const projectKey = getSelectedValue('projectType') || 'booth';
      const tierKey = getSelectedValue('tier') || 'premium';
      const cityKey = getSelectedValue('city') || 'jakarta';

      const project = RATES[projectKey];
      const tier = TIERS[tierKey];
      const city = CITIES[cityKey];

      const area = Number(areaInput.value) || 36;
      const days = Number(daysInput.value) || 3;

      if (areaDisplay) areaDisplay.textContent = `${area} m²`;
      if (daysDisplay) daysDisplay.textContent = `${days} hari`;

      if (daysField) {
        daysField.hidden = !project.hasDays;
      }
      if (rowDaysWrap) {
        rowDaysWrap.hidden = !project.hasDays;
      }

      const dayFactor = project.hasDays ? 1 + 0.05 * (days - 1) : 1;
      const rawSubtotal = project.rate * area * tier.factor * city.factor * dayFactor;
      const subtotal = Math.max(MIN_BUDGET, rawSubtotal);

      const low = Math.max(MIN_BUDGET, roundTo500k(subtotal * 0.85));
      const high = Math.max(low, roundTo500k(subtotal * 1.15));

      const rangeText = `Rp ${formatMillions(low)} – ${formatMillions(high)} jt`;
      const rangeCompact = `Rp ${formatMillions(low)}–${formatMillions(high)} jt`;

      if (totalRangeEl) totalRangeEl.textContent = rangeText;
      if (rowBaseEl) rowBaseEl.textContent = `${formatRupiah(project.rate)} / m²`;
      if (rowAreaEl) rowAreaEl.textContent = `${area} m²`;
      if (rowTierEl) rowTierEl.textContent = `${tier.label} (×${nfFactor.format(tier.factor)})`;
      if (rowCityEl) rowCityEl.textContent = `${city.label} (×${nfFactor.format(city.factor)})`;
      if (rowDaysEl) rowDaysEl.textContent = `${days} hari (×${nfFactor.format(dayFactor)})`;
      if (rowSubtotalEl) rowSubtotalEl.textContent = formatRupiah(subtotal);

      if (waCtaEl) {
        const dayClause = project.hasDays ? ` (${days} hari)` : '';
        const msg = `Halo DIVENCHY, saya ingin konsultasi ${project.label} ${area} m² tier ${tier.label} di ${city.label}${dayClause}. Estimasi dari kalkulator: ${rangeCompact}.`;
        waCtaEl.href = `https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`;
      }
    }

    calcForm.addEventListener('input', updateCalculator);
    calcForm.addEventListener('change', updateCalculator);
    updateCalculator();
  }
})();
