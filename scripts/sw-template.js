/* 由 scripts/sw-plugin.ts 產生，不要直接改 dist/sw.js。 */
const PREFIX = 'indo-pwa-'
const CACHE = `${PREFIX}__VERSION__`
const FILES = __FILES__

self.addEventListener('install', (event) => {
  event.waitUntil(installFiles())
})

async function installFiles() {
  const cache = await caches.open(CACHE)
  const isClip = (f) => f.startsWith('assets/') && f.endsWith('.mp3')
  const clips = FILES.filter(isClip)
  const other = FILES.filter((f) => !isClip(f))
  await cache.addAll(other.map((f) => new Request(f, { cache: 'reload' })))
  // 音檔網址含 Vite 內容雜湊，更新時可重用。分批處理，避免同時發出數百個請求。
  for (let i = 0; i < clips.length; i += 12) {
    await Promise.all(clips.slice(i, i + 12).map(async (url) => {
      const hit = await caches.match(url)
      if (hit) await cache.put(url, hit)
      else await cache.add(url)
    }))
  }
}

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
      .then((hit) => {
        if (!hit) return fetch(request)
        const range = request.headers.get('Range')
        return range && request.url.endsWith('.mp3') ? audioRange(hit, range) : hit
      }),
  )
})

// Safari 會先索取開頭幾個位元組。離線時也要像伺服器一樣回傳 206。
async function audioRange(hit, range) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range)
  if (!match || (!match[1] && !match[2])) return hit
  const blob = await hit.blob()
  const size = blob.size
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]))
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1
  if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } })
  return new Response(blob.slice(start, end + 1, blob.type), {
    status: 206,
    headers: {
      'Accept-Ranges': 'bytes',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
    },
  })
}
