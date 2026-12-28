/** 型別檢查 + 測試 + 內容驗證。成功一行，失敗頭 30 行。 */
import { spawnSync } from 'node:child_process'

const steps = [
  ['型別檢查', 'npx', ['tsc', '--noEmit', '--pretty', 'false']],
  ['測試', 'npx', ['vitest', 'run', '--reporter=dot', '--silent']],
  ['內容驗證', process.execPath, ['scripts/validate-content.ts']],
]

for (const [name, cmd, args] of steps) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', env: { ...process.env, NO_COLOR: '1' } })
  if (r.status === 0) continue
  const lines = `${r.stdout}\n${r.stderr}`.split('\n').filter((l) => l.trim())
  console.error(`✗ ${name}失敗`)
  console.error(lines.slice(0, 30).join('\n'))
  if (lines.length > 30) console.error(`……另有 ${lines.length - 30} 行`)
  process.exit(1)
}
console.log('✓ check 通過（型別、測試、內容）')
