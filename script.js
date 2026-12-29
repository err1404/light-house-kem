(function () {
  var burger = document.getElementById('burger');
  var menu = document.getElementById('mobile-menu');

  function setMenu(open) {
    menu.classList.toggle('hidden', !open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }
  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });

  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  var lbClose = document.getElementById('lb-close');
  var lastTrigger = null;

  function openLb(btn) {
    lastTrigger = btn;
    var small = btn.querySelector('img');
    lbImg.src = btn.dataset.full;
    lbImg.alt = small ? small.alt : '';
    lbCap.textContent = btn.dataset.cap || '';
    lb.classList.remove('hidden');
    lb.classList.add('flex');
    lbClose.focus();
  }
  function closeLb() {
    lb.classList.add('hidden');
    lb.classList.remove('flex');
    lbImg.src = '';
    if (lastTrigger) lastTrigger.focus();
  }
  document.querySelectorAll('[data-full]').forEach(function (b) {
    b.addEventListener('click', function () { openLb(b); });
  });
  lbClose.addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!lb.classList.contains('hidden')) closeLb();
    else if (burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); }
  });

  var form = document.getElementById('order');
  var summary = document.getElementById('summary');
  var errorBox = document.getElementById('form-error');
  var status = document.getElementById('form-status');
  var emptyText = summary.textContent;

  function state() {
    var room = form.querySelector('input[name="room"]:checked').value;
    var area = form.elements.area.value.trim();
    var lights = Array.prototype.map.call(form.querySelectorAll('input[name="light"]:checked'), function (i) { return i.value; });
    return { room: room, area: area, lights: lights };
  }

  function buildText(s) {
    var t = 'Здравствуйте! Хочу натяжной потолок.\nПомещение: ' + s.room + '.';
    if (s.area) t += '\nПлощадь: ' + s.area + ' м².';
    t += '\nСвет: ' + s.lights.join(', ') + '.\nНазовите цену после замера.';
    return t;
  }

  function render() {
    var s = state();
    if (!s.lights.length) {
      summary.textContent = emptyText;
      summary.className = 'mt-1 text-muted';
      return;
    }
    errorBox.classList.add('hidden');
    summary.textContent = buildText(s);
    summary.className = 'mt-1 whitespace-pre-line text-ink';
  }
  form.addEventListener('change', render);
  form.addEventListener('input', render);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var s = state();
    if (!s.lights.length) {
      errorBox.classList.remove('hidden');
      status.classList.add('hidden');
      form.querySelector('input[name="light"]').focus();
      return;
    }
    errorBox.classList.add('hidden');
    var url = 'https://t.me/nikitasmm42?text=' + encodeURIComponent(buildText(s));
    status.textContent = 'Открываем Telegram с готовым текстом заявки.';
    status.classList.remove('hidden');
    window.open(url, '_blank', 'noopener');
  });
})();
