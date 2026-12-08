(function () {
  'use strict';

  /* ------------------------------------------------------------------
     GUMROAD LINKS: paste your product links here once they're created.
     Leave a link empty ('') and its buy button explains how to order instead.
     Coaching has no public link on purpose: you send the buyer the
     private Gumroad link after you accept their application.
  ------------------------------------------------------------------- */
  var GUMROAD = {
    review: 'https://soysaucedevelopment.gumroad.com/l/HonestGameReview'
  };
  var EMAIL = 'contact@soysaucedev.com';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  $$('.year').forEach(function (y) { y.textContent = new Date().getFullYear(); });

  /* ---------- buy buttons stay locked until the terms box is ticked ---------- */
  $$('[data-buy]').forEach(function (btn) {
    var key = btn.dataset.buy, box = $('[data-agree="' + key + '"]'), note = $('[data-note="' + key + '"]');
    var link = GUMROAD[key];
    function sync() {
      var ok = box.checked;
      btn.setAttribute('aria-disabled', ok ? 'false' : 'true');
      btn.classList.toggle('locked', !ok);
      note.textContent = ok ? (link ? '' : 'Checkout opens soon. For now, message me to order.') : 'Tick the box above to continue.';
    }
    box.addEventListener('change', sync);
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (!box.checked) { box.focus(); note.textContent = 'Please tick the box above first.'; return; }
      if (link) window.open(link, '_blank', 'noopener');
      else location.hash = '#contact';
    });
    sync();
  });

  /* ---------- estimator ---------- */
  var money = function (n) { return '$' + n.toFixed(2); };
  function estSfx() {
    var raw = parseFloat($('#est-sfx').value) || 0, secs = Math.max(0, Math.floor(raw));
    $('[data-out="sfx-usd"]').textContent = money(secs * 0.25);
    $('[data-out="sfx-rbx"]').textContent = 'or R$' + (secs * 35).toLocaleString();
    $('[data-out="sfx-note"]').textContent = secs + (secs === 1 ? ' second' : ' seconds') + ' billed';
  }
  function estModels() {
    var n = Math.max(0, Math.floor(parseFloat($('#est-models').value) || 0));
    var bundles = Math.floor(n / 10), rest = n % 10;
    var total = bundles * 25 + rest * 3;
    if ($('#est-tex').checked) total *= 1.25;
    $('[data-out="mdl-usd"]').textContent = money(total);
    var parts = [];
    if (bundles) parts.push(bundles + (bundles === 1 ? ' bundle of 10' : ' bundles of 10'));
    if (rest) parts.push(rest + (rest === 1 ? ' single model' : ' single models'));
    $('[data-out="mdl-note"]').textContent = (parts.join(' + ') || 'no models') + ($('#est-tex').checked ? ' · textured +25%' : '');
  }
  ['#est-sfx'].forEach(function (s) { $(s).addEventListener('input', estSfx); });
  ['#est-models', '#est-tex'].forEach(function (s) { $(s).addEventListener('input', estModels); $(s).addEventListener('change', estModels); });
  estSfx(); estModels();


  /* ---------- Discord: copy the username ---------- */
  var copied = $('.copied');
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.dataset.copy;
      var done = function () { copied.textContent = 'Copied "' + t + '". Add me on Discord!'; setTimeout(function () { copied.textContent = ''; }, 3000); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () { copied.textContent = 'Discord: ' + t; });
      else copied.textContent = 'Discord: ' + t;
    });
  });
})();
