import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
const { Resvg } = createRequire(import.meta.url)('@resvg/resvg-js')
const A = path.join(import.meta.dirname, '..', 'assets')
const OUT = process.argv[2]
fs.mkdirSync(OUT, { recursive: true })
for (const f of fs.readdirSync(A).filter((f) => f.endsWith('.svg'))) {
  if (process.argv[3] && !f.includes(process.argv[3])) continue
  const r = new Resvg(fs.readFileSync(path.join(A, f)), { background: '#161616', fitTo: { mode: 'width', value: 900 } })
  fs.writeFileSync(path.join(OUT, f.replace('.svg', '.png')), r.render().asPng())
  console.log(f)
}
