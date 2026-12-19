/* سيرفس وركر — بيخلي التطبيق يفتح أوفلاين (الشل بس، الملفات بتفتح أونلاين) */
var CACHE = 'maktaba-v9';
var SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'assets/styles.css',
  'assets/app.js',
  'assets/data.js',
  'assets/fonts/cairo-ar.woff2',
  'assets/fonts/cairo-lat.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/favicon.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () {
      return self.clients.claim();
    }).then(function () {
      // بعد التحديث: نعمل ريفريش مرة واحدة للصفحات المفتوحة عشان النسخة الجديدة تبان فورًا
      return self.clients.matchAll({ type: 'window' }).then(function (list) {
        list.forEach(function (client) {
          if (client.navigate) client.navigate(client.url).catch(function () {});
        });
      });
    })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // لينكات الدرايف تفتح زي ما هي

  // بيانات المكتبة: نت الأول دايمًا، عشان أي تحديث في الملازم يبان من أول فتحة
  if (/\/assets\/data\.js$/.test(url.pathname)) {
    e.respondWith(
      fetch(req, { cache: 'reload' }).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) {
            c.put(req, copy.clone());
            c.put('assets/data.js', copy);
          });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match('assets/data.js');
        });
      })
    );
    return;
  }

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'reload' }).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('index.html').then(function (hit) {
          return hit || caches.match('./');
        });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});
