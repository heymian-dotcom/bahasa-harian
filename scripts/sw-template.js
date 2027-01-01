/* 由 scripts/sw-plugin.ts 產生，不要直接改 dist/sw.js。 */
const PREFIX = 'indo-pwa-'
const CACHE = `${PREFIX}v2-__VERSION__`
const FILES = __FILES__
/** 播過的詞句音檔。App 更新也保留；若換了同一句的錄音，就要改這個名。 */
const SPEECH = `${PREFIX}speech-1`

const isClip = (f) => f.startsWith('assets/') && f.endsWith('.mp3')
const clips = FILES.filter(isClip)
const legacyCache = (key) => /^indo-pwa-[a-f0-9]{12}$/.test(key)
const batchSize = 8

self.addEventListener('install', (event) => {
  event.waitUntil(installApp())
})

async function installApp() {
  const cache = await caches.open(CACHE)
  const shell = FILES.filter((f) => !isClip(f))
  await cache.addAll(shell.map((f) => new Request(f, { cache: 'reload' })))

  // 沿用已有的音檔。缺少或下載不到的音檔不會阻止 App 更新。
  const keys = await caches.keys()
  if (keys.some((k) => k.startsWith(PREFIX) && k !== CACHE && k !== SPEECH)) {
    for (let i = 0; i < clips.length; i += batchSize) {
      await Promise.allSettled(clips.slice(i, i + batchSize).map(async (url) => {
        const hit = await caches.match(url)
        if (hit) await cache.put(url, hit)
      }))
    }
  }
  // 舊版只有等候中的更新掣，而且可能錯過安裝事件。只在這次過渡自動接手。
  if (keys.some(legacyCache)) await self.skipWaiting()
}

self.addEventListener('activate', (event) => {
  event.waitUntil(activateApp())
})

async function activateApp() {
  const keys = await caches.keys()
  await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE && k !== SPEECH).map((k) => caches.delete(k)))
  await self.clients.claim()
  if (!keys.some(legacyCache)) return
  // 舊版會把新連結送到快取的首頁。只重開這個專用網址。
  // WindowClient.url 不一定反映頁內 hash 的轉變，不能憑首頁網址判斷用戶有沒有在答題。
  const direct = new URL('dictation.html', self.registration.scope)
  for (const client of await self.clients.matchAll({ type: 'window' })) {
    const url = new URL(client.url)
    if (url.pathname !== direct.pathname || url.hash) continue
    // 導覽要等 activate 結束才可由新版本處理，這裏不能 await。
    client.navigate?.(client.url).catch(() => {})
  }
}

let download
self.addEventListener('message', (event) => {
  if (event.data === 'update') {
    // 過渡期間，舊版「有新版本」按鈕可能在新 worker 已接手後才被按下。
    if (self.serviceWorker?.state === 'activated' && event.source?.type === 'window') {
      event.waitUntil(event.source.navigate(new URL('./', self.registration.scope).href))
    } else {
      event.waitUntil(self.skipWaiting())
    }
  }
  if (event.data === 'cache-audio') {
    if (!download) download = cacheClips().finally(() => { download = undefined })
    event.waitUntil(download)
  }
})

async function cacheClips() {
  const cache = await caches.open(CACHE)
  const stored = new Set((await cache.keys()).map((r) => r.url))
  const missing = clips.filter((f) => !stored.has(new URL(f, self.registration.scope).href))
  let saved = clips.length - missing.length
  const report = async (done) => {
    for (const client of await self.clients.matchAll({ type: 'window' })) {
      client.postMessage({ type: 'audio-cache', saved, total: clips.length, done })
    }
  }
  for (let i = 0; i < missing.length; i += batchSize) {
    await report(false)
    await Promise.all(missing.slice(i, i + batchSize).map(async (url) => {
      try {
        await cache.add(url)
        saved++
      } catch { /* 連線恢復、檢查更新或下次打開時補回 */ }
    }))
  }
  await report(true)
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  if (request.url.startsWith(new URL('speech/', self.registration.scope).href)) {
    event.respondWith(speech(request))
    return
  }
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

async function speech(request) {
  const cache = await caches.open(SPEECH)
  let hit = await cache.match(request.url)
  if (!hit) {
    // 不帶 Range，取回整個檔案才可以快取。
    const response = await fetch(request.url)
    if (response.status !== 200) return response
    await cache.put(request.url, response.clone()).catch(() => {})
    hit = response
  }
  const range = request.headers.get('Range')
  return range ? audioRange(hit, range) : hit
}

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
