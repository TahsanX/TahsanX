// Primitives for the profile SVG generator.
// Every glyph is outlined to a <path>: GitHub renders README SVGs through <img>,
// which cannot fetch web fonts, so live text would fall back to a system face.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import opentype from 'opentype.js'
import * as si from 'simple-icons'

const HERE = path.dirname(fileURLToPath(import.meta.url))
export const OUT = path.join(HERE, '..', 'assets')

// One ink, one accent. Never introduce a second hue.
export const C = {
  bg: '#0B0C0E',
  panel: '#111316',
  panel2: '#16191D',
  line: '#22262C',
  line2: '#2E333B',
  text: '#ECEDEF',
  mute: '#9AA1AB',
  dim: '#5E6570',
  accent: '#F0A53A',
}

export const r1 = (n) => Math.round(n * 10) / 10
export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// ---------- fonts ----------
const load = (p) => {
  const b = fs.readFileSync(path.join(HERE, 'node_modules/@fontsource', p))
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength))
}
const face = (pkg, ws) =>
  Object.fromEntries(ws.map((w) => [w, load(`${pkg}/files/${pkg}-latin-${w}-normal.woff`)]))
const FONTS = {
  display: face('anton', [400]),
  sans: face('space-grotesk', [400, 500, 600, 700]),
  mono: face('jetbrains-mono', [400, 500, 600]),
}

// Every distinct glyph at a given size is outlined once into <defs> and then
// referenced by <use>. Repeated letters were the whole file size.
const GLYPHS = new Map()

function run(key, font, str, size, track) {
  const s = size / font.unitsPerEm
  const prec = size < 20 ? 2 : 1
  let x = 0
  let prev = null
  const put = []
  for (const ch of str) {
    const g = font.charToGlyph(ch)
    if (ch !== ' ' && (g.index === 0 || g.name === '.notdef'))
      console.warn(`  ! no glyph for ${JSON.stringify(ch)} in ${JSON.stringify(str)}`)
    if (prev) x += font.getKerningValue(prev, g) * s
    if (ch !== ' ') {
      const id = `${key}-${size}-${g.index}`
      if (!GLYPHS.has(id)) GLYPHS.set(id, g.getPath(0, 0, size).toPathData(prec))
      put.push([id, x])
    }
    x += g.advanceWidth * s + track * size
    prev = g
  }
  return { put, width: x - track * size }
}

export function defs() {
  if (!GLYPHS.size) return ''
  const out = [...GLYPHS].map(([id, d]) => `<path id="${id}" d="${d}"/>`).join('')
  GLYPHS.clear()
  return `<defs>${out}</defs>`
}

const fontOf = (o) => (o.d ? FONTS.display[400] : o.mono ? FONTS.mono[o.w ?? 400] : FONTS.sans[o.w ?? 400])
const keyOf = (o) => (o.d ? 'd' : o.mono ? `m${o.w ?? 400}` : `s${o.w ?? 400}`)

export const tw = (str, o = {}) => run(keyOf(o), fontOf(o), str, o.size ?? 16, o.track ?? 0).width

export function text(str, o = {}) {
  const { x = 0, y = 0, size = 16, fill = C.text, track = 0, anchor = 'start', op, cls } = o
  const { put, width } = run(keyOf(o), fontOf(o), str, size, track)
  if (!put.length) return ''
  const dx = anchor === 'middle' ? -width / 2 : anchor === 'end' ? -width : 0
  const uses = put.map(([id, gx]) => `<use href="#${id}" x="${r1(x + dx + gx)}" y="${r1(y)}"/>`).join('')
  return `<g fill="${fill}"${op != null ? ` opacity="${op}"` : ''}${cls ? ` class="${cls}"` : ''}>${uses}</g>`
}

// Greedy wrap, measured in outlined widths rather than guessed character counts.
export function wrap(str, maxW, o = {}) {
  const lines = []
  let cur = ''
  for (const word of str.split(' ')) {
    const t = cur ? `${cur} ${word}` : word
    if (!cur || tw(t, o) <= maxW) cur = t
    else {
      lines.push(cur)
      cur = word
    }
  }
  if (cur) lines.push(cur)
  return lines
}

export function para(str, o = {}) {
  const { x = 0, y = 0, maxW = 400, lh = 1.5, lines: cap, ...rest } = o
  let ls = wrap(str, maxW, rest)
  if (cap && ls.length > cap) {
    ls = ls.slice(0, cap)
    ls[cap - 1] = ls[cap - 1].replace(/[,.;:]?$/, '…')
  }
  const step = (rest.size ?? 16) * lh
  return { svg: ls.map((l, i) => text(l, { ...rest, x, y: y + i * step })).join(''), height: (ls.length - 1) * step }
}

// ---------- shapes ----------
export const rect = (x, y, w, h, o = {}) => {
  const { rx = 0, fill = 'none', stroke, sop, op } = o
  return `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}"` : ''}${sop != null ? ` stroke-opacity="${sop}"` : ''}${op != null ? ` opacity="${op}"` : ''}/>`
}

export const hair = (x, y, w, color = C.line) =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="1" fill="${color}"/>`

// Card shell shared by every section: ink panel, hairline border, top sheen,
// one accent glow anchored to a corner.
export function shell(w, h, o = {}) {
  const { glow = 'tr' } = o
  const [cx, cy] = glow === 'tr' ? [0.88, 0] : glow === 'bl' ? [0.1, 1] : [0.85, 1]
  return (
    `<defs>` +
    `<radialGradient id="g" cx="${cx}" cy="${cy}" r=".8"><stop offset="0" stop-color="${C.accent}" stop-opacity=".13"/><stop offset="1" stop-color="${C.accent}" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".07"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
    `</defs>` +
    rect(0.5, 0.5, w - 1, h - 1, { rx: 22, fill: C.bg, stroke: C.line }) +
    rect(1, 1, w - 2, h - 2, { rx: 21.5, stroke: 'url(#sheen)' }) +
    rect(1, 1, w - 2, h - 2, { rx: 21, fill: 'url(#g)' })
  )
}

// Small uppercase mono label with an accent tick — the section eyebrow.
export function eyebrow(str, o = {}) {
  const { x = 0, y = 0, size = 11, track = 0.14, fill = C.accent } = o
  return (
    rect(x, y - 7, 3, 10, { rx: 1.5, fill: C.accent }) +
    text(str.toUpperCase(), { x: x + 11, y, size, track, mono: true, w: 500, fill })
  )
}

// Pill used for tech tags.
export function chip(str, o = {}) {
  const { x = 0, y = 0, size = 10.5, pad = 8, h = 20, fill = C.mute, bg = C.panel2, stroke = C.line } = o
  const w = tw(str, { size, mono: true, track: 0.02 }) + pad * 2
  return {
    svg:
      rect(x, y, w, h, { rx: h / 2, fill: bg, stroke }) +
      text(str, { x: x + pad, y: y + h / 2 + size * 0.36, size, mono: true, track: 0.02, fill }),
    width: w,
  }
}

// A chip with an optional brand mark in front of the label. Items that own no
// logo - RAG, LLM, VLM, SFU, Payment Gateway - just drop the mark, so one row
// still reads as a single set.
export function techChip(label, ic, o = {}) {
  const { x = 0, y = 0, size = 9.5, h = 22, pad = 9, gap = 6, is = 12 } = o
  const lead = ic ? is + gap : 0
  const w = pad * 2 + lead + tw(label, { size, mono: true, track: 0.02 })
  let s = rect(x, y, w, h, { rx: h / 2, fill: C.panel2, stroke: C.line })
  if (ic) s += icon(ic, { x: x + pad, y: y + (h - is) / 2, size: is, fill: C.mute })
  s += text(label, { x: x + pad + lead, y: y + h / 2 + size * 0.36, size, mono: true, track: 0.02, fill: C.text })
  return { svg: s, width: w }
}

// Lays techChips left to right and wraps at maxW. Returns the height used so
// the caller can keep stacking sections under it.
export function chipWrap(items, o = {}) {
  const { x = 0, y = 0, gap = 6, rowGap = 7, maxW = 1e9, h = 22, ...rest } = o
  let cx = x
  let cy = y
  let out = ''
  for (const [label, ic] of items) {
    let c = techChip(label, ic, { ...rest, h, x: cx, y: cy })
    if (cx > x && cx + c.width > x + maxW) {
      cx = x
      cy += h + rowGap
      c = techChip(label, ic, { ...rest, h, x: cx, y: cy })
    }
    out += c.svg
    cx += c.width + gap
  }
  return { svg: out, height: cy + h - y }
}

export function chipRow(items, o = {}) {
  const { x = 0, y = 0, gap = 6, maxW = 1e9, ...rest } = o
  let cx = x
  let out = ''
  for (const it of items) {
    const c = chip(it, { ...rest, x: cx, y })
    if (cx + c.width > x + maxW) break
    out += c.svg
    cx += c.width + gap
  }
  return { svg: out, width: cx - gap - x }
}

// ---------- brand icons ----------
const ICON = {
  github: 'siGithub', linkedin: 'siLinkedin', gmail: 'siGmail', leetcode: 'siLeetcode',
  kaggle: 'siKaggle', react: 'siReact', nextdotjs: 'siNextdotjs', nodedotjs: 'siNodedotjs',
  typescript: 'siTypescript', python: 'siPython', postgresql: 'siPostgresql', kotlin: 'siKotlin',
  expo: 'siExpo', docker: 'siDocker', redis: 'siRedis', supabase: 'siSupabase', prisma: 'siPrisma',
  pytorch: 'siPytorch', opencv: 'siOpencv', fastapi: 'siFastapi', langchain: 'siLangchain',
  express: 'siExpress', tailwindcss: 'siTailwindcss', mongodb: 'siMongodb', git: 'siGit',
  cplusplus: 'siCplusplus', postgis: 'siPostgresql', vercel: 'siVercel', stripe: 'siStripe',
  webrtc: 'siWebrtc', websocket: 'siSocketdotio', langgraph: 'siLanggraph',
  mcp: 'siModelcontextprotocol', tensorflow: 'siTensorflow', yolo: 'siUltralytics',
  kubernetes: 'siKubernetes',
}
// simple-icons dropped LinkedIn's mark, so this one is drawn here on the same
// 24x24 grid: the stem, the dot, and the n.
const CUSTOM = {
  // A globe, for the portfolio link: no brand owns a personal site.
  website:
    'M12 1.6a10.4 10.4 0 1 0 0 20.8 10.4 10.4 0 0 0 0-20.8zm0 1.9c1.2 0 2.7 2 3.3 5.1H8.7c.6-3.1 2.1-5.1 3.3-5.1zM7.1 4.6a13.7 13.7 0 0 0-1.3 4H3.9a8.6 8.6 0 0 1 3.2-4zM12 20.5c-1.2 0-2.7-2-3.3-5.1h6.6c-.6 3.1-2.1 5.1-3.3 5.1zm-3.6-7a21 21 0 0 1 0-3h7.2a21 21 0 0 1 0 3zm-4.9 0a8.7 8.7 0 0 1 0-3h3a23 23 0 0 0 0 3zm13.4-3h3a8.7 8.7 0 0 1 0 3h-3a23 23 0 0 0 0-3zm1.2-1.9h-1.9a13.7 13.7 0 0 0-1.3-4 8.6 8.6 0 0 1 3.2 4zM5.8 15.4a13.7 13.7 0 0 0 1.3 4 8.6 8.6 0 0 1-3.2-4zm11.1 4a13.7 13.7 0 0 0 1.3-4h1.9a8.6 8.6 0 0 1-3.2 4z',
  linkedin:
    'M2.6 9.3h3.9V20H2.6zM4.55 2.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9 9.3h3.7v1.5c.6-1 1.8-1.8 3.5-1.8 3 0 4.6 1.9 4.6 5.3V20h-3.9v-5.1c0-1.6-.6-2.6-2-2.6-1.2 0-1.9.8-2.2 1.6-.1.3-.1.7-.1 1.1V20H9z',
}

export function icon(name, o = {}) {
  const { x = 0, y = 0, size = 16, fill = C.mute, op } = o
  const s = CUSTOM[name] ? { path: CUSTOM[name] } : si[ICON[name] ?? name]
  if (!s) throw new Error(`unknown icon: ${name}`)
  const k = size / 24
  return `<path transform="translate(${r1(x)} ${r1(y)}) scale(${r1(k * 1000) / 1000})" d="${s.path}" fill="${fill}"${op != null ? ` opacity="${op}"` : ''}/>`
}

// ---------- document ----------
export function svg(w, h, body, label) {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">` +
    `<title>${esc(label)}</title>` +
    `<style>[class]{transform-box:fill-box}@media (prefers-reduced-motion:reduce){*{animation:none!important}}` +
    `@keyframes fade{0%,100%{opacity:.35}50%{opacity:1}}` +
    `@keyframes slide{0%{transform:translateX(0)}50%{transform:translateX(5px)}100%{transform:translateX(0)}}` +
    `.pulse{animation:fade 3.2s ease-in-out infinite}.drift{animation:slide 4s ease-in-out infinite}</style>` +
    // defs() must come after the body is built: that is when the glyph set is known.
    defs() +
    body +
    `</svg>`
  )
}

export function write(name, content) {
  fs.mkdirSync(OUT, { recursive: true })
  fs.writeFileSync(path.join(OUT, name), content)
  console.log(`  assets/${name}  ${(content.length / 1024).toFixed(1)} KB`)
}
