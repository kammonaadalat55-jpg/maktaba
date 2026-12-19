/* سيرفس وركر — أوفلاين للشل، وأي تحديث يوصل من أول فتحة والتطبيق على النت */
var CACHE = 'maktaba-v11';

var SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'assets/styles.css',
  'assets/app.js',
  'assets/data.js',
  'assets/covers.js',
  'assets/fonts/cairo-ar.woff2',
  'assets/fonts/cairo-lat.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/favicon.png',
  'icons/apple-touch-icon.png',
  'assets/photo-library.jpg',
  'assets/photo-studio.jpg',
  'assets/photo-class.jpg'
];

/* أغلفة الملازم — تتخزن مع التثبيت عشان الشكل يفضل سليم أوفلاين */
var COVERS = [
  'assets/covers/prep1-0.jpg',
  'assets/covers/prep1-10.jpg',
  'assets/covers/prep1-11.jpg',
  'assets/covers/prep1-12.jpg',
  'assets/covers/prep1-13.jpg',
  'assets/covers/prep1-3.jpg',
  'assets/covers/prep1-4.jpg',
  'assets/covers/prep1-5.jpg',
  'assets/covers/prep1-7.jpg',
  'assets/covers/prep1-9.jpg',
  'assets/covers/prep2-0.jpg',
  'assets/covers/prep2-1.jpg',
  'assets/covers/prep2-3.jpg',
  'assets/covers/prep2-4.jpg',
  'assets/covers/prep3-1.jpg',
  'assets/covers/prep3-2.jpg',
  'assets/covers/prep3-3.jpg',
  'assets/covers/prim1-0.jpg',
  'assets/covers/prim2-0.jpg',
  'assets/covers/prim2-1.jpg',
  'assets/covers/prim2-2.jpg',
  'assets/covers/prim3-0.jpg',
  'assets/covers/prim4-3.jpg',
  'assets/covers/prim5-0.jpg',
  'assets/covers/prim6-0.jpg',
  'assets/covers/prim6-1.jpg'
];

/* الملفات اللي أي تغيير فيها لازم يبان فورًا: نت الأول دايمًا */
var FRESH = [/\/assets\/data\.js$/, /\/assets\/app\.js$/, /\/assets\/covers\.js$/, /\/assets\/styles\.css$/, /\/assets\/photo-[^/]+\.jpg$/];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(SHELL).then(function () {
        // غلاف ناقص مايوقفش التثبيت
        return Promise.all(COVERS.map(function (u) { return c.add(u).catch(function () {}); }));
      });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
    .then(function () {
      return self.clients.matchAll({ type: 'window' }).then(function (list) {
        list.forEach(function (client) {
          if (client.navigate) client.navigate(client.url).catch(function () {});
        });
      });
    })
  );
});

function fresh(req, fallbackKey) {
  return fetch(req, { cache: 'reload' }).then(function (res) {
    if (res && res.ok) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) {
        c.put(req, copy.clone());
        if (fallbackKey) c.put(fallbackKey, copy);
      });
    }
    return res;
  }).catch(function () {
    return caches.match(req).then(function (hit) {
      return hit || (fallbackKey ? caches.match(fallbackKey) : null);
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // لينكات الدرايف تفتح زي ما هي

  // التنقل بين الصفحات: نت الأول، ولو مفيش نت نفتح من الكاش
  if (req.mode === 'navigate') {
    e.respondWith(fresh(req, 'index.html'));
    return;
  }

  // بيانات المكتبة والملفات اللي شكل التطبيق بيتغير بيها: نت الأول
  var isFresh = FRESH.some(function (re) { return re.test(url.pathname); });
  if (isFresh) {
    e.respondWith(fresh(req));
    return;
  }

  // الباقي (خطوط، أيقونات، أغلفة): كاش فورًا + تحديث في الخلفية
  e.respondWith(
    caches.match(req).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    })
  );
});
