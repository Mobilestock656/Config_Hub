// KORI POS (เว็บ): ทำให้ติดตั้งเป็นแอปได้ · ไม่เก็บข้อมูลร้าน (ข้อมูลโหลดจากระบบร้านทุกครั้ง)
// ดูแลเฉพาะหน้า pos.html · ใช้ของใหม่จากเน็ตก่อน ถ้าไม่มีเน็ตค่อยใช้ฉบับที่เคยโหลดไว้
const C = 'kori-pos-web-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('kori-pos-web') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); return res; }).catch(() => caches.match(r)));
});
