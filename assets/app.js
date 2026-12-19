(function () {
  'use strict';

  var LIB = window.LIBRARY;
  var view = document.getElementById('view');
  var nf = new Intl.NumberFormat('ar-EG');
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function num(n) { return nf.format(n); }

  // جمع عربي سليم لعدد الملفات
  function fileCount(n) {
    if (n === 0) return 'مفيش ملفات';
    if (n === 1) return 'ملف واحد';
    if (n === 2) return 'ملفان';
    if (n <= 10) return num(n) + ' ملفات';
    if (n <= 99) return num(n) + ' ملفًا';
    return num(n) + ' ملف';
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function icon(paths, stroke) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', stroke || 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    paths.forEach(function (d) {
      var p = document.createElementNS(SVG_NS, 'path');
      p.setAttribute('d', d);
      svg.appendChild(p);
    });
    return svg;
  }

  var DOC_ICON = ['M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z', 'M14 3v5h5', 'M9 13h6', 'M9 17h4'];
  var PLAY_ICON = ['M9 7.5v9l7-4.5z'];

  var WA_ICON = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z';

  function waIcon() {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(SVG_NS, 'path');
    p.setAttribute('d', WA_ICON);
    svg.appendChild(p);
    return svg;
  }

  // لينك واتساب جاهز باسم الملزمة والصف
  function waHref(f, grade) {
    var name = f.t + (f.note ? ' (' + f.note + ')' : '');
    var text = 'السلام عليكم يا أستاذ محمد، عايز أطلب «' + name + '» — ' + grade.name;
    return 'https://wa.me/' + LIB.whatsapp + '?text=' + encodeURIComponent(text);
  }

  function gradeById(id) {
    for (var i = 0; i < LIB.grades.length; i++) {
      if (LIB.grades[i].id === id) return LIB.grades[i];
    }
    return null;
  }

  /* ============ الرئيسية ============ */
  function renderHome() {
    document.title = 'مكتبة الأستاذ محمد كمال المصري';
    view.textContent = '';

    view.appendChild(el('h2', 'page-title', 'اختار صفك'));
    view.appendChild(el('p', 'page-sub', 'كل صف فيه ملازمه ونماذجه مرتبة، وبتفتح بضغطة واحدة.'));

    LIB.stages.forEach(function (stage) {
      var grades = LIB.grades.filter(function (g) { return g.stage === stage.id; });
      if (!grades.length) return;

      view.appendChild(el('div', 'stage-label', stage.name));

      var grid = el('div', 'grid');
      grades.forEach(function (g, i) {
        var a = el('a', 'grade');
        if (grades.length % 2 === 1 && i === grades.length - 1) a.className = 'grade wide';
        a.href = '#/grade/' + g.id;
        a.appendChild(el('span', 'grade-name', g.name));
        a.appendChild(el('span', 'grade-meta', fileCount(g.files.length)));
        grid.appendChild(a);
      });
      view.appendChild(grid);
    });

    var v = el('a', 'videos');
    v.href = LIB.youtube;
    v.target = '_blank';
    v.rel = 'noopener';
    var play = el('span', 'play');
    play.appendChild(icon(PLAY_ICON, 'currentColor'));
    v.appendChild(play);
    var txt = el('span', 'videos-text');
    txt.appendChild(el('span', 'videos-title', 'فيديوهاتي'));
    txt.appendChild(el('span', 'videos-sub', 'شرح اللغة العربية على قناة اليوتيوب'));
    v.appendChild(txt);
    view.appendChild(v);
  }

  /* ============ شاشة الصف ============ */
  function renderGrade(grade) {
    document.title = grade.name + ' — مكتبة الأستاذ محمد كمال المصري';
    view.textContent = '';

    var back = el('a', 'back');
    back.href = '#/';
    back.appendChild(el('span', 'arrow', '→'));
    back.appendChild(el('span', null, 'كل الصفوف'));
    view.appendChild(back);

    view.appendChild(el('h2', 'page-title', grade.name));
    view.appendChild(el('p', 'page-sub', fileCount(grade.files.length)));

    if (!grade.files.length) {
      view.appendChild(el('div', 'empty', 'لسه مفيش ملفات للصف ده.'));
      return;
    }

    var order = [];
    var groups = {};
    grade.files.forEach(function (f) {
      if (!groups[f.s]) { groups[f.s] = []; order.push(f.s); }
      groups[f.s].push(f);
    });

    order.forEach(function (subject) {
      var head = el('div', 'subj');
      head.appendChild(el('span', 'dot'));
      head.appendChild(el('span', null, subject));
      if (order.length > 1) head.appendChild(el('span', 'count', fileCount(groups[subject].length)));
      view.appendChild(head);

      groups[subject].forEach(function (f) {
        var ic = el('span', 'file-ic');
        ic.appendChild(icon(DOC_ICON));

        var body = el('span', 'file-body');
        body.appendChild(el('span', 'file-title', f.t));
        var meta = el('span', 'file-meta');
        if (f.term) meta.appendChild(el('span', 'pill', f.term));
        if (f.note) meta.appendChild(el('span', 'file-note', f.note));
        meta.appendChild(el('span', f.free ? 'badge-free' : 'badge-paid', f.free ? 'مجانية' : 'مدفوعة'));
        body.appendChild(meta);

        // ملف مجاني: بيفتح على طول من الدرايف
        if (f.free && f.url) {
          var a = el('a', 'file');
          a.href = f.url;
          a.target = '_blank';
          a.rel = 'noopener';
          a.appendChild(ic);
          a.appendChild(body);
          a.appendChild(el('span', 'chev', '‹'));
          view.appendChild(a);
          return;
        }

        // ملف مدفوع: مفيش لينك للدرايف خالص — زرار واتساب بس
        var card = el('div', 'file paid');
        var row = el('div', 'file-row');
        row.appendChild(ic);
        row.appendChild(body);
        card.appendChild(row);

        var wa = el('a', 'btn-wa');
        wa.href = waHref(f, grade);
        wa.target = '_blank';
        wa.rel = 'noopener';
        wa.appendChild(waIcon());
        wa.appendChild(el('span', null, 'اطلبها على واتساب'));
        card.appendChild(wa);
        view.appendChild(card);
      });
    });
  }

  /* ============ التوجيه ============ */
  function route() {
    var m = /^#\/grade\/([a-z0-9]+)$/.exec(location.hash || '');
    if (m) {
      var g = gradeById(m[1]);
      if (g) { renderGrade(g); window.scrollTo(0, 0); return; }
    }
    renderHome();
    window.scrollTo(0, 0);
  }

  if (!LIB) {
    view.appendChild(el('div', 'empty', 'مفيش بيانات محمّلة.'));
    return;
  }

  window.addEventListener('hashchange', route);
  route();

  /* ============ أوفلاين ============ */
  var offlineBar = document.getElementById('offline');
  function syncOnline() {
    if (offlineBar) offlineBar.hidden = navigator.onLine;
  }
  window.addEventListener('online', syncOnline);
  window.addEventListener('offline', syncOnline);
  syncOnline();

  /* ============ تثبيت التطبيق ============ */
  var installBtn = document.getElementById('install');
  var deferred = null;

  // التطبيق متثبت خلاص؟ يبقى مفيش زرار تثبيت خالص
  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }
  function hideInstall() {
    if (installBtn) installBtn.hidden = true;
  }

  if (isStandalone()) hideInstall();

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    if (installBtn && !isStandalone()) installBtn.hidden = false;
  });
  if (installBtn) {
    installBtn.addEventListener('click', function () {
      // مفيش برومبت متاح؟ الزرار ملوش لازمة — يتشال بدل ما يفضل ميت
      if (!deferred) { hideInstall(); return; }
      deferred.prompt();
      deferred = null;
      hideInstall();
    });
  }
  window.addEventListener('appinstalled', hideInstall);

  /* ============ سيرفس وركر ============ */
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    // لما نسخة جديدة من السيرفس وركر تمسك، نعمل ريفريش مرة واحدة عشان التحديث يبان فورًا
    var refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (refreshing) return;
      refreshing = true;
      location.reload();
    });
    window.addEventListener('load', function () {
      // updateViaCache: none — عشان المتصفح ما يقراش sw.js من الكاش، وأي تحديث يبان بسرعة
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        if (reg && reg.update) reg.update().catch(function () {});
      }).catch(function () {});
    });
  }
})();
