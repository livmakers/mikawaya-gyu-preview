/* 三河屋牛 共通スクリプト（外部ライブラリなし・外部通信なし） */
(function () {
  var C = window.MIKAWAYA_CONFIG || {};
  var root = document.documentElement.getAttribute('data-root') || './';
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- 設定値の差し込み（ECのURL・連絡先）
  document.querySelectorAll('[data-ec]').forEach(function (a) {
    if (C.EC_URL) { a.href = C.EC_URL; a.rel = 'noopener'; }
    else { a.href = root + 'buy/#ec'; a.textContent = a.textContent.replace('へ', '（準備中）へ'); }
  });
  document.querySelectorAll('[data-tel]').forEach(function (el) { el.textContent = C.TEL ? C.TEL + (C.TEL_HOURS ? '（' + C.TEL_HOURS + '）' : '') : '準備中'; });
  document.querySelectorAll('[data-mail]').forEach(function (el) { el.textContent = C.CONTACT_EMAIL || '準備中'; });

  // --- ふわっと表示（順番にずらして出す）
  var items = document.querySelectorAll('.fade,.rv');
  items.forEach(function (el, i) {
    var sib = Array.prototype.indexOf.call(el.parentNode.children, el);
    el.style.setProperty('--i', Math.min(sib, 6));
  });
  if ('IntersectionObserver' in window && !calm) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  // --- 読み進み線・奥行き（スクロール連動。控えめ）
  var bar = document.querySelector('.progress'), hero = document.querySelector('.hero .bg img'), wms = document.querySelectorAll('.wm');
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || 0, h = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
      if (!calm) {
        if (hero && y < innerHeight * 1.2) hero.style.transform = 'translate3d(0,' + (y * .18) + 'px,0) scale(1.08)';
        wms.forEach(function (w) {
          var r = w.parentNode.getBoundingClientRect();
          if (r.bottom > 0 && r.top < innerHeight) w.style.setProperty('--wy', ((r.top - innerHeight / 2) * -.08).toFixed(1) + 'px');
        });
      }
      ticking = false;
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

})();
/* 他サイトの枠内に埋め込まれるのを防ぐ */
if (window.top !== window.self) { try { window.top.location = window.self.location; } catch (e) { document.documentElement.style.display = 'none'; } }
