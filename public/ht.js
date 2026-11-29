(function () {
  var calc = document.getElementById('ht-calc');
  if (!calc) return;

  var RATES = { EUR: 1, USD: 1.1, GBP: 0.85 };
  var SYMS = { EUR: '\u20AC', USD: '$', GBP: '\u00A3' };
  var activeCurr = 'EUR';

  function fmt(num, sym) {
    return sym + Math.round(num).toLocaleString('en-US');
  }

  var stSel = calc.querySelector('[name="hair_loss_stage"]');
  var mtSel = calc.querySelector('[name="preferred_tech"]');
  var pkSel = calc.querySelector('[name="pkg_tier"]');
  var htSel = calc.querySelector('[name="hair_type"]');
  var zoneBtns = calc.querySelectorAll('.ht-zone-btn[data-stage-val]');

  function syncZoneButtons() {
    if (!stSel || !zoneBtns.length) return;
    var cur = stSel.value;
    zoneBtns.forEach(function (btn) {
      var on = btn.dataset.stageVal === cur;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function updateEstimate() {
    if (!stSel || !mtSel || !pkSel) return;
    var s = stSel.selectedOptions[0];
    var m = mtSel.selectedOptions[0];
    var p = pkSel.selectedOptions[0];
    var gMin = +s.dataset.gmin || 2200;
    var gMax = +s.dataset.gmax || 3200;
    var pkgAdd = +p.dataset.add || 0;
    var eurMin = (+m.dataset.emin || 1800) + pkgAdd;
    var eurMax = (+m.dataset.emax || 3000) + pkgAdd;
    var usBase = +m.dataset.us || 10500;
    var ukBase = Math.round(usBase * 0.65);

    var rate = RATES[activeCurr] || 1;
    var sym = SYMS[activeCurr] || '\u20AC';
    var primRange = fmt(eurMin * rate, sym) + ' \u2013 ' + fmt(eurMax * rate, sym);
    var secCurr = activeCurr === 'EUR' ? 'USD' : 'EUR';
    var secRate = RATES[secCurr];
    var secSym = SYMS[secCurr];
    var secRange = fmt(eurMin * secRate, secSym) + ' \u2013 ' + fmt(eurMax * secRate, secSym);

    var eurMid = (eurMin + eurMax) / 2;
    var usdMid = eurMid * RATES.USD;
    var savePct = Math.max(40, Math.min(82, Math.round((1 - usdMid / usBase) * 100)));
    var graftsLabel = gMin.toLocaleString('en-US') + '\u2013' + gMax.toLocaleString('en-US') + ' grafts';

    var elGrafts = document.getElementById('ht-out-grafts');
    var elPgraft = document.getElementById('ht-out-pgraft');
    var elPrice = document.getElementById('ht-out-price');
    var elAlt = document.getElementById('ht-out-alt');
    var elSave = document.getElementById('ht-out-save');
    var elOut = document.getElementById('ht-out');
    var elStep2Sum = document.getElementById('ht-step2-sum');

    var avgGrafts = Math.max(1, (gMin + gMax) / 2);
    var perGraft = ((eurMid * rate) / avgGrafts).toFixed(2);
    var methShort = m.textContent.split('(')[0].trim();

    if (elGrafts) elGrafts.textContent = graftsLabel;
    if (elPgraft) elPgraft.textContent = '\u2248 ' + sym + perGraft + ' / graft';
    if (elPrice) elPrice.textContent = primRange + ' ' + activeCurr;
    if (elAlt) elAlt.textContent = '\u2248 ' + secRange + ' ' + secCurr;
    if (elSave) elSave.textContent = 'Save ~' + savePct + '% vs. US/UK';
    if (elStep2Sum) {
      elStep2Sum.textContent = 'Selected Estimate: ';
      var sStrong = document.createElement('strong');
      sStrong.textContent = graftsLabel + ' \u00B7 ' + primRange + ' ' + activeCurr;
      elStep2Sum.appendChild(sStrong);
      elStep2Sum.appendChild(document.createTextNode(' (' + methShort + ')'));
    }

    var hairNote = htSel && htSel.value.indexOf('Afro') !== -1
      ? ' \u00B7 Includes curved C/S punch allowance'
      : '';
    if (elOut) {
      elOut.textContent = 'Includes ' + m.textContent.split('(')[0].trim() +
        ' + ' + p.textContent.trim() + hairNote + '. Round-trip flights excluded.';
    }

    // Update comparative Turkey / UK / US bars
    var barTr = document.getElementById('ht-bar-tr');
    var barUk = document.getElementById('ht-bar-uk');
    var barTrVal = document.getElementById('ht-bar-tr-val');
    var barUkVal = document.getElementById('ht-bar-uk-val');
    var barUsVal = document.getElementById('ht-bar-us-val');
    if (barTr) barTr.style.width = Math.max(12, Math.min(92, Math.round((usdMid / usBase) * 100))) + '%';
    if (barUk) barUk.style.width = Math.max(30, Math.min(90, Math.round((ukBase / usBase) * 100))) + '%';
    if (barTrVal) barTrVal.textContent = fmt(eurMid * rate, sym);
    if (barUkVal) barUkVal.textContent = fmt(ukBase * (rate / RATES.USD), sym);
    if (barUsVal) barUsVal.textContent = fmt(usBase * (rate / RATES.USD), sym);

    // Update sticky mobile bar summary
    var mobEst = document.getElementById('ht-mob-est');
    if (mobEst) mobEst.textContent = primRange + ' \u00B7 ' + graftsLabel;

    // Sync hidden submission inputs
    var ig = document.getElementById('ht-in-grafts');
    var ib = document.getElementById('ht-in-budget');
    if (ig) ig.value = gMin + '-' + gMax + ' grafts';
    if (ib) {
      ib.value = 'EUR ' + eurMin + '-' + eurMax +
        ' ($' + Math.round(eurMin * RATES.USD) + '-$' + Math.round(eurMax * RATES.USD) + ' USD)';
    }

    syncZoneButtons();
  }

  zoneBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (stSel && btn.dataset.stageVal) {
        stSel.value = btn.dataset.stageVal;
        updateEstimate();
      }
    });
  });

  calc.querySelectorAll('select').forEach(function (el) {
    el.addEventListener('change', updateEstimate);
  });

  calc.querySelectorAll('[data-curr]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCurr = btn.dataset.curr || 'EUR';
      calc.querySelectorAll('[data-curr]').forEach(function (b) {
        var isOn = b === btn;
        b.classList.toggle('on', isOn);
        b.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      });
      updateEstimate();
    });
  });

  updateEstimate();

  var clinicSel = document.getElementById('ht-clinic');
  var clinicPicked = document.getElementById('ht-clinic-picked');
  var clinicCards = document.querySelectorAll('.ht-clinic-card');

  function showPickedClinic(val) {
    clinicCards.forEach(function (c) {
      var pickBtn = c.querySelector('.ht-pick-clinic');
      var matched = pickBtn && pickBtn.dataset.clinic === val;
      c.classList.toggle('is-picked', Boolean(matched));
      if (pickBtn) {
        pickBtn.textContent = matched ? 'Shortlisted — Complete Form ↑' : 'Shortlist & Request Quote →';
      }
    });
    if (!clinicPicked) return;
    if (val && val.indexOf('Compare 2') === -1) {
      clinicPicked.textContent = 'Shortlisted for Desk Matching: ' + val;
      clinicPicked.style.display = 'block';
    } else {
      clinicPicked.style.display = 'none';
    }
  }

  if (clinicSel) {
    clinicSel.addEventListener('change', function () {
      showPickedClinic(clinicSel.value);
    });
  }

  var filterBtns = document.querySelectorAll('.ht-filter-btn[data-cfilter]');
  if (filterBtns.length && clinicCards.length) {
    filterBtns.forEach(function (fb) {
      fb.addEventListener('click', function () {
        var cat = fb.dataset.cfilter || 'all';
        filterBtns.forEach(function (other) {
          var isOn = other === fb;
          other.classList.toggle('on', isOn);
          other.setAttribute('aria-pressed', isOn ? 'true' : 'false');
        });
        clinicCards.forEach(function (card) {
          var match = cat === 'all' || card.dataset.cfilter === cat;
          card.classList.toggle('is-hidden-card', !match);
        });
      });
    });
  }

  document.querySelectorAll('.ht-pick-clinic').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var name = btn.dataset.clinic || '';
      if (clinicSel && name) {
        clinicSel.value = name;
        showPickedClinic(name);
      }
      var formEl = document.getElementById('ht-lead-form') || calc;
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var nameIn = document.getElementById('ht-name');
      setTimeout(function () {
        if (nameIn) nameIn.focus({ preventScroll: true });
      }, 360);
    });
  });

  var leadForm = document.getElementById('ht-lead-form');
  if (leadForm) {
    leadForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var msg = document.getElementById('ht-msg');
      var btn = leadForm.querySelector('[type="submit"]');
      var origLabel = btn ? btn.textContent : '';
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Submitting Request...';
      }
      fetch('/api/inquiry', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(leadForm),
      })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (msg) {
            msg.className = d.ok ? 'ht-msg-ok' : 'ht-msg-err';
            msg.textContent = d.ok
              ? ('Assessment request #' + d.id + ' received. ' + d.message)
              : (d.error || 'Please check your name and email address.');
            msg.style.display = 'block';
          }
          if (d.ok) {
            leadForm.reset();
            showPickedClinic('');
            updateEstimate();
          }
        })
        .catch(function () {
          leadForm.submit();
        })
        .finally(function () {
          if (btn) {
            btn.disabled = false;
            btn.textContent = origLabel;
          }
        });
    });
  }

  // Hide mobile sticky bottom CTA cleanly when calculator is already on screen
  var mobBar = document.getElementById('ht-mob-bar');
  if (mobBar && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        mobBar.classList.toggle('is-hidden', entry.isIntersecting);
      });
    }, { threshold: 0.08 });
    io.observe(calc);
  }
})();
