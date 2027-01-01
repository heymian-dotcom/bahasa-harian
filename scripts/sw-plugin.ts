import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'

/** build 完之後，把 dist 所有檔案列入離線快取，再寫出 sw.js。 */
export function serviceWorker(): Plugin {
  return {
    name: 'indo-service-worker',
    apply: 'build',
    enforce: 'post',
    writeBundle({ dir = 'dist' }) {
      // 獨立網址可從訊息直接打開，沿用同一套程式及音檔。
      const index = readFileSync(join(dir, 'index.html'), 'utf8')
      writeFileSync(join(dir, 'dictation.html'), index.replace('<title>印尼語日課', '<title>聽寫練習 · 印尼語日課'))
      const files = readdirSync(dir, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile() && f.name !== 'sw.js')
        .map((f) => join(f.parentPath, f.name).slice(dir.length + 1).replaceAll('\\', '/'))
        // 詞句音檔有幾千個，播到才快取，不預先下載。
        .filter((f) => !f.startsWith('speech/'))
        .sort()
      const hash = createHash('sha256')
      for (const f of files) hash.update(f).update(readFileSync(join(dir, f)))
      const template = readFileSync(join(import.meta.dirname, 'sw-template.js'), 'utf8')
      hash.update(template)
      writeFileSync(
        join(dir, 'sw.js'),
        template
          .replace('__VERSION__', hash.digest('hex').slice(0, 12))
          .replace('__FILES__', JSON.stringify(files)),
      )
    },
  }
}
