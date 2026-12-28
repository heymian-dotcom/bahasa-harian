/* 由 scripts/sw-plugin.ts 產生，不要直接改 dist/sw.js。 */
const PREFIX = 'indo-pwa-'
const CACHE = `${PREFIX}__VERSION__`
const FILES = __FILES__

self.addEventListener('install', (event) => {
  // cache: 'reload' 繞過瀏覽器快取，確保存下來的是新版本。
  const requests = FILES.map((f) => new Request(f, { cache: 'reload' }))
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(requests)))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  )
})

// 用戶按「更新」才換版本，免得上課中途換掉檔案。
self.addEventListener('message', (event) => {
  if (event.data === 'update') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  const key = request.mode === 'navigate' ? 'index.html' : request
  event.respondWith(
    caches
      .open(CACHE)
      .then((c) => c.match(key, { ignoreVary: true }))
      .then((hit) => hit ?? fetch(request)),
  )
})
