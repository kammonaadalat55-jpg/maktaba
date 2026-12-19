(function () {
  'use strict';

  var LIB = window.LIBRARY;
  var COV = window.COVERS || {};
  var view = document.getElementById('view');
  var nf = new Intl.NumberFormat('ar-EG');
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function num(n) { return nf.format(n); }

  // عدد الملازم بصيغة واحدة في كل التطبيق
  function cnt(n) {
    if (n === 0) return 'مفيش ملازم';
    if (n === 1) return 'ملزمة واحدة';
    if (n === 2) return 'ملزمتين';
    if (n <= 10) return num(n) + ' ملازم';
    return num(n) + ' ملزمة';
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

  var WA_ICON = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z';

  var MAIL_ICON = ['M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z', 'M3.6 6.2 12 12.4l8.4-6.2'];

  var PHONE_ICON = ['M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z'];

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

  function waHref(f, grade) {
    var name = f.t + (f.note ? ' (' + f.note + ')' : '');
    var text = 'السلام عليكم يا أستاذ محمد، عايز أطلب «' + name + '» — ' + grade.name;
    return 'https://wa.me/' + LIB.whatsapp + '?text=' + encodeURIComponent(text);
  }

  /* ============ الأغلفة ============ */
  function coverIdx(gid) { return COV[gid] || []; }
  function coverSrc(gid, i) { return 'assets/covers/' + gid + '-' + i + '.jpg'; }

  // الغلاف الأمامي لكل صف مختار من ملازمه، والباقي جوانب
  var FAN = { prep1: [4, 0, 5], prep2: [3, 0, 4], prep3: [3, 1] };

  function fanIdx(g) {
    var has = coverIdx(g.id);
    var pref = (FAN[g.id] || []).filter(function (i) { return has.indexOf(i) >= 0; });
    if (pref.length >= 2) return pref.slice(0, 3);
    if (pref.length === 1) return pref.concat(has.filter(function (i) { return i !== pref[0]; }).slice(0, 2));
    return has.slice(0, 3);
  }

  function fanEl(g) {
    var wrap = el('div', 'fan');
    var idx = fanIdx(g);
    if (idx.length === 2) wrap.className = 'fan duo';
    if (!idx.length) {
      var ph = el('div', 'ph', 'م');
      wrap.appendChild(ph);
      return wrap;
    }
    idx.forEach(function (i) {
      var img = document.createElement('img');
      img.src = coverSrc(g.id, i);
      img.alt = '';
      img.loading = 'lazy';
      img.width = 56;
      img.height = 80;
      wrap.appendChild(img);
    });
    return wrap;
  }

  function gradeById(id) {
    for (var i = 0; i < LIB.grades.length; i++) {
      if (LIB.grades[i].id === id) return LIB.grades[i];
    }
    return null;
  }

  var PRIM_ORDER = ['prim1', 'prim2', 'prim3', 'prim4', 'prim5', 'prim6'];

  function gradesOf(stage) {
    var list = LIB.grades.filter(function (g) { return g.stage === stage; });
    if (stage === 'prim') {
      list.sort(function (a, b) { return PRIM_ORDER.indexOf(a.id) - PRIM_ORDER.indexOf(b.id); });
    }
    return list;
  }

  function totalOf(list) {
    return list.reduce(function (a, g) { return a + g.files.length; }, 0);
  }

  /* ============ الرئيسية ============ */
  function renderHome() {
    document.title = 'مكتبة الأستاذ محمد كمال المصري';
    document.body.classList.remove('about');
    view.textContent = '';

    var prep = gradesOf('prep');
    var prim = gradesOf('prim');

    // مفتاح المراحل
    var seg = el('div', 'seg');
    seg.setAttribute('role', 'tablist');
    [['ابتدائي', 'prim'], ['إعدادي', 'prep'], ['ثانوي', 'sec']].forEach(function (pair) {
      var b = el('button', pair[1] === 'prep' ? 'on' : null, pair[0]);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.addEventListener('click', function () {
        var target = document.getElementById('stage-' + pair[1]);
        if (!target) return;
        Array.prototype.forEach.call(seg.children, function (c) { c.className = ''; });
        b.className = 'on';
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      seg.appendChild(b);
    });
    view.appendChild(seg);

    // كارت العيّنة المجانية
    var heroGrade = prep[0];
    var hero = heroGrade && heroGrade.files.filter(function (f) { return f.free && f.url; })[0];
    if (hero) {
      var feat = el('div', 'feat');
      var tx = el('div', 'tx');
      tx.appendChild(el('span', 'tag', 'عيّنة مجانية'));
      tx.appendChild(el('h2', null, hero.t));
      var m = el('div', 'm');
      m.appendChild(document.createTextNode(heroGrade.name + (hero.s ? ' · ' + hero.s : '')));
      m.appendChild(document.createElement('br'));
      m.appendChild(document.createTextNode(hero.term || ''));
      tx.appendChild(m);
      var go = document.createElement('a');
      go.className = 'go';
      go.href = hero.url;
      go.target = '_blank';
      go.rel = 'noopener';
      go.textContent = 'افتح الملزمة';
      tx.appendChild(go);
      feat.appendChild(tx);
      if (coverIdx(heroGrade.id).indexOf(0) >= 0) {
        var hi = document.createElement('img');
        hi.src = coverSrc(heroGrade.id, 0);
        hi.alt = '';
        hi.width = 104;
        hi.height = 148;
        feat.appendChild(hi);
      }
      view.appendChild(feat);
    }

    // المرحلة الإعدادية
    if (prep.length) {
      var sec = el('div', 'sec');
      sec.appendChild(el('b', null, 'المرحلة الإعدادية'));
      sec.appendChild(el('div', 'ln'));
      sec.appendChild(el('span', null, cnt(totalOf(prep))));
      sec.id = 'stage-prep';
      view.appendChild(sec);

      var grid = el('div', 'grid');
      prep.forEach(function (g, i) {
        var a = document.createElement('a');
        a.className = 'gc' + (i === prep.length - 1 && prep.length % 2 === 1 ? ' span' : '');
        a.href = '#/grade/' + g.id;
        a.appendChild(fanEl(g));
        var ft = el('div', 'ft');
        ft.appendChild(el('b', null, g.name));
        ft.appendChild(el('span', null, cnt(g.files.length)));
        ft.appendChild(el('div', 'ar', '‹'));
        a.appendChild(ft);
        grid.appendChild(a);
      });
      view.appendChild(grid);
    }

    // المرحلة الابتدائية
    if (prim.length) {
      var sec2 = el('div', 'sec');
      sec2.appendChild(el('b', null, 'المرحلة الابتدائية'));
      sec2.appendChild(el('div', 'ln'));
      sec2.appendChild(el('span', null, cnt(totalOf(prim))));
      sec2.id = 'stage-prim';
      view.appendChild(sec2);

      var mg = el('div', 'mgrid');
      prim.forEach(function (g) {
        var a = document.createElement('a');
        a.className = 'mini';
        a.href = '#/grade/' + g.id;
        var ci = coverIdx(g.id);
        if (ci.length) {
          var img = document.createElement('img');
          img.src = coverSrc(g.id, ci[0]);
          img.alt = '';
          img.loading = 'lazy';
          img.width = 58;
          img.height = 80;
          a.appendChild(img);
        } else {
          a.appendChild(el('div', 'none', 'م'));
        }
        a.appendChild(el('b', null, g.name));
        a.appendChild(el('span', null, cnt(g.files.length)));
        mg.appendChild(a);
      });
      view.appendChild(mg);
    }

    // الثانوية العامة
    var big = el('div', 'big');
    big.id = 'stage-sec';
    var btx = el('div');
    btx.appendChild(el('div', 'k', 'الثانوية العامة'));
    btx.appendChild(el('div', 's', 'مناهج وملازم وامتحانات هتلاقيها هنا أول ما تنزل'));
    big.appendChild(btx);
    big.appendChild(el('div', 'pill2', 'قريب'));
    view.appendChild(big);
  }

  /* ============ شاشة الصف ============ */
  function renderGrade(grade) {
    document.title = grade.name + ' — مكتبة الأستاذ محمد كمال المصري';
    document.body.classList.remove('about');
    view.textContent = '';

    var back = document.createElement('a');
    back.className = 'back';
    back.href = '#/';
    back.appendChild(el('span', 'arrow', '→'));
    back.appendChild(el('span', null, 'كل الصفوف'));
    view.appendChild(back);

    view.appendChild(el('h1', 'ptitle', grade.name));
    view.appendChild(el('p', 'psub', cnt(grade.files.length)));

    if (!grade.files.length) {
      view.appendChild(el('div', 'empty', 'لسه مفيش ملازم للصف ده.'));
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
      if (order.length > 1) head.appendChild(el('span', 'count', cnt(groups[subject].length)));
      view.appendChild(head);

      groups[subject].forEach(function (f) {
        var idx = grade.files.indexOf(f);
        var hasCover = coverIdx(grade.id).indexOf(idx) >= 0;

        var thumb;
        if (hasCover) {
          thumb = document.createElement('img');
          thumb.className = 'thumb';
          thumb.src = coverSrc(grade.id, idx);
          thumb.alt = '';
          thumb.loading = 'lazy';
          thumb.width = 38;
          thumb.height = 52;
        } else {
          thumb = el('span', 'ic');
          thumb.appendChild(icon(DOC_ICON));
        }

        var body = el('span', 'file-body');
        body.appendChild(el('span', 'file-title', f.t));
        if (f.note) body.appendChild(el('span', 'file-sub', f.note));
        var meta = el('span', 'file-meta');
        if (f.term) meta.appendChild(el('span', 'pill', f.term));
        meta.appendChild(el('span', f.free ? 'badge-free' : 'badge-paid', f.free ? 'مجانية' : 'مدفوعة'));
        body.appendChild(meta);

        // ملف مجاني: بيفتح على طول من الدرايف
        if (f.free && f.url) {
          var a = document.createElement('a');
          a.className = 'file';
          a.href = f.url;
          a.target = '_blank';
          a.rel = 'noopener';
          a.appendChild(thumb);
          a.appendChild(body);
          a.appendChild(el('span', 'chev', '‹'));
          view.appendChild(a);
          return;
        }

        // ملف مدفوع: مفيش لينك للدرايف خالص — زرار واتساب بس
        var card = el('div', 'paid-card');
        card.appendChild(thumb);
        card.appendChild(body);

        var wa = document.createElement('a');
        wa.className = 'btn-wa';
        wa.href = waHref(f, grade);
        wa.target = '_blank';
        wa.rel = 'noopener';
        wa.appendChild(waIcon());
        wa.appendChild(el('span', null, 'اطلبها'));
        card.appendChild(wa);
        view.appendChild(card);
      });
    });
  }

  /* ============ عن الأستاذ ============ */
  function renderAbout() {
    document.title = 'عن الأستاذ — مكتبة الأستاذ محمد كمال المصري';
    document.body.classList.add('about');
    view.textContent = '';

    var back = document.createElement('a');
    back.className = 'back';
    back.href = '#/';
    back.appendChild(el('span', 'arrow', '→'));
    back.appendChild(el('span', null, 'المكتبة'));
    view.appendChild(back);

    var hero = el('div', 'about-hero');
    hero.appendChild(el('h1', null, 'الأستاذ محمد كمال المصري'));
    hero.appendChild(el('p', null, 'مدرس اللغة العربية للمرحلة الإعدادية'));
    view.appendChild(hero);

    // الصورة الأساسية: في المكتبة
    var shotBig = document.createElement('img');
    shotBig.className = 'photo-hero';
    shotBig.src = 'assets/photo-library.jpg';
    shotBig.alt = 'الأستاذ محمد كمال المصري في مكتبته';
    shotBig.width = 720;
    shotBig.height = 899;
    view.appendChild(shotBig);

    // تحتهم: صف صورتين — الاستوديو + الفصل
    var row = el('div', 'photo-row');
    [['assets/photo-studio.jpg', 'الأستاذ محمد كمال المصري'], ['assets/photo-class.jpg', 'الأستاذ محمد كمال المصري في الفصل']].forEach(function (pair) {
      var img = document.createElement('img');
      img.src = pair[0];
      img.alt = pair[1];
      img.loading = 'lazy';
      img.width = 440;
      img.height = 549;
      row.appendChild(img);
    });
    view.appendChild(row);

    var card = el('div', 'qcard');
    card.appendChild(el('h2', null, 'المؤهلات'));
    [
      'ليسانس اللغة العربية — كلية الآداب، جامعة عين شمس',
      'دبلومة تربوية — جامعة عين شمس',
      'دبلومة تعليم اللغة العربية لغير الناطقين بها'
    ].forEach(function (q, i) {
      var row = el('div', 'qrow');
      row.appendChild(el('span', 'qdot', num(i + 1)));
      row.appendChild(el('span', null, q));
      card.appendChild(row);
    });
    view.appendChild(card);

    var contact = el('div', 'contact');
    var wa = document.createElement('a');
    wa.className = 'c-wa';
    wa.href = 'https://wa.me/' + LIB.whatsapp + '?text=' + encodeURIComponent('السلام عليكم يا أستاذ محمد');
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.appendChild(waIcon());
    wa.appendChild(el('span', null, 'واتساب'));
    contact.appendChild(wa);

    var tel = document.createElement('a');
    tel.className = 'c-tel';
    tel.href = 'tel:+' + LIB.whatsapp;
    tel.appendChild(icon(PHONE_ICON));
    tel.appendChild(el('span', null, 'اتصال'));
    contact.appendChild(tel);

    var mail = document.createElement('a');
    mail.className = 'c-mail';
    mail.href = 'mailto:kammonaadalat55@gmail.com';
    mail.appendChild(icon(MAIL_ICON));
    mail.appendChild(el('span', null, 'الإيميل'));
    contact.appendChild(mail);

    view.appendChild(contact);

    if (LIB.tagline) view.appendChild(el('p', 'about-note', LIB.tagline));
  }

  /* ============ التوجيه ============ */
  function setNav(which) {
    var a = document.getElementById('nav-home');
    var b = document.getElementById('nav-about');
    if (a) a.className = which === 'about' ? '' : 'on';
    if (b) b.className = which === 'about' ? 'on' : '';
  }

  function route() {
    var hash = location.hash || '';
    if (hash === '#/about') { renderAbout(); setNav('about'); window.scrollTo(0, 0); return; }
    var m = /^#\/grade\/([a-z0-9]+)$/.exec(hash);
    if (m) {
      var g = gradeById(m[1]);
      if (g) { renderGrade(g); setNav('lib'); window.scrollTo(0, 0); return; }
    }
    renderHome();
    setNav('lib');
    window.scrollTo(0, 0);
  }

  if (!LIB) {
    view.appendChild(el('div', 'empty', 'مفيش بيانات محمّلة.'));
    return;
  }

  window.addEventListener('hashchange', route);
  route();

  /* ============ روابط الشريط السفلي ============ */
  var nv = document.getElementById('nav-videos');
  if (nv && LIB.youtube) { nv.href = LIB.youtube; nv.target = '_blank'; nv.rel = 'noopener'; }
  var na = document.getElementById('nav-about');
  if (na) na.href = '#/about';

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
      if (!deferred) { hideInstall(); return; }
      deferred.prompt();
      deferred = null;
      hideInstall();
    });
  }
  window.addEventListener('appinstalled', hideInstall);

  /* ============ سيرفس وركر ============ */
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    var refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (refreshing) return;
      refreshing = true;
      location.reload();
    });
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
        if (reg && reg.update) reg.update().catch(function () {});
      }).catch(function () {});
    });
  }
})();
