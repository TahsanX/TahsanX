// Generates every SVG in ../assets. Run: npm run build
import fs from 'node:fs'
import path from 'node:path'
import { C, chipRow, eyebrow, hair, icon, para, rect, shell, svg, text, tw, write } from './lib.mjs'
import { awards, links, me, path as journey, projects, research, stack, upcoming } from './data.mjs'

// GitHub's profile README column is about 860px on a desktop and the full
// viewport on a phone, so everything is drawn at one of these two widths
// rather than being scaled down into illegibility.
const D = 840
const M = 400
const PAD = (W) => (W > 520 ? 30 : 22)
const wideQ = (W) => W > 520

// ---------------------------------------------------------------- hero
// The GitFut card is baked in rather than linked: a second <img> wraps under
// the text as soon as the column is narrower than both, which is most of the
// time. See fetch-card.py — re-run it to refresh the stats.
const CARD_B64 = fs.readFileSync(path.join(import.meta.dirname, 'card.b64'), 'utf8').trim()
const CARD = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'card.json'), 'utf8'))

function hero(W) {
  const p = PAD(W)
  const wide = wideQ(W)
  const cardW = wide ? 212 : 150
  const cardH = Math.round((cardW * CARD.h) / CARD.w)
  const col = wide ? W - p * 2 - cardW - 26 : W - p * 2
  const big = wide ? 46 : 40
  let y = p + 24
  let b = ''

  b += eyebrow(`${me.role} · ${me.location}`, { x: p, y })
  y += 38

  b += text(me.name, { x: p, y: y + big * 0.74, size: big, d: true, track: 0.005, fill: C.text })
  y += big * 0.74 + 20

  const tag = para(me.tag, { x: p, y, maxW: col, size: wide ? 13.5 : 13, w: 500, fill: C.accent, lh: 1.45 })
  b += tag.svg
  y += tag.height + 24

  const bl = para(me.blurb, { x: p, y, maxW: col, size: wide ? 12.5 : 12, fill: C.mute, lh: 1.6 })
  b += bl.svg
  y += bl.height + 26

  b += hair(p, y - 12, col)
  me.facts.forEach((f, i) => {
    b += text(f, { x: p, y: y + 10 + i * 17, size: 10, mono: true, track: 0.04, fill: C.dim })
  })
  y += 10 + me.facts.length * 17

  const H = Math.ceil(Math.max(y + p - 8, wide ? cardH + p * 2 : y + p + cardH + 10))
  const cx = wide ? W - p - cardW : (W - cardW) / 2
  const cy = wide ? Math.round((H - cardH) / 2) : H - p - cardH
  const img =
    `<image x="${cx}" y="${cy}" width="${cardW}" height="${cardH}" ` +
    `href="data:image/png;base64,${CARD_B64}" />`

  // The card is flattened onto C.bg, so the glow must sit away from it or a
  // faint rectangle shows at its edges.
  return svg(W, H, shell(W, H, { glow: wide ? 'bl' : 'tr' }) + img + b,
    `${me.name}, ${me.role} in ${me.location}. ${me.tag} ${me.blurb} Beside the text, a GitFut player card rates this GitHub profile 62 out of 99.`)
}

// ---------------------------------------------------------------- one project
// Each project is its own file so the README can wrap it in a link: an <img>
// has no clickable regions inside it.
// GitHub's sanitiser drops an <a> wrapped around a <picture>, so a linkable
// card cannot carry a mobile variant. 414 solves it instead: two sit side by
// side in the desktop README column, and one is about a phone's full width,
// so the card is never scaled down.
const WORK_W = 414

function workCard(pr, n, minH = 0) {
  const W = WORK_W
  const p = 18
  const inner = W - p * 2
  let y = p + 16
  let b = ''

  b += text(String(n).padStart(2, '0'), { x: p, y, size: 10.5, mono: true, w: 600, track: 0.06, fill: C.accent })
  b += text(pr.name, { x: p + 25, y: y + 1, size: 15, w: 700, track: -0.005 })
  const kw = tw(pr.kind.toUpperCase(), { size: 8.5, mono: true, track: 0.08 })
  b += rect(W - p - kw - 14, y - 11, kw + 14, 17, { rx: 8.5, fill: C.accent, op: 0.1 })
  b += text(pr.kind.toUpperCase(), { x: W - p - 7, y, size: 8.5, mono: true, w: 500, track: 0.08, fill: C.accent, anchor: 'end' })
  y += 19

  const one = para(pr.one, { x: p, y, maxW: inner, size: 11, fill: C.mute, lh: 1.5 })
  b += one.svg
  y += one.height + 18

  // The measured results, one per line, each led by an accent tick.
  pr.wins.forEach((w) => {
    const l = para(w, { x: p + 11, y, maxW: inner - 11, size: 10.5, fill: C.text, op: 0.82, lh: 1.5 })
    b += rect(p + 1, y - 7.5, 2, 8 + l.height, { fill: C.accent, op: 0.75 })
    b += l.svg
    y += l.height + 15
  })
  y += 3

  const tags = chipRow(pr.tags, { x: p, y: y - 10, maxW: inner, gap: 5, size: 9, h: 17, pad: 6 })
  b += tags.svg
  y += 22

  // The footer is pinned to the floor so four cards of different lengths can
  // share one height and line up in a two-column grid.
  const H = Math.ceil(Math.max(y + p - 6, minH))
  const fy = H - p - 3
  b += hair(p, fy - 14, inner)
  b += text(pr.when, { x: p, y: fy, size: 9, mono: true, track: 0.04, fill: C.dim })
  b += text('View the repo', { x: W - p - 11, y: fy, size: 9, mono: true, track: 0.06, fill: C.mute, anchor: 'end' })
  b += text('>', { x: W - p, y: fy, size: 9, mono: true, w: 600, fill: C.accent, anchor: 'end', cls: 'drift' })
  return svg(W, H, shell(W, H, { glow: n % 2 ? 'tr' : 'bl' }) + b,
    `${pr.name}, ${pr.kind}, ${pr.when}. ${pr.one} ${pr.wins.join('. ')}. Built with ${pr.tags.join(', ')}. Links to the repository.`)
}

function workHead(W) {
  const p = PAD(W)
  const wide = wideQ(W)
  const H = wide ? 46 : 64
  let b = eyebrow('Selected work', { x: p, y: 26 })
  const note = wide ? 'tahsan.tech · click a card for its repo' : 'click a card for its repo'
  b += text(note, { x: wide ? W - p : p, y: wide ? 26 : 50, size: 10, mono: true, track: 0.03, fill: C.dim, anchor: wide ? 'end' : 'start' })
  return svg(W, H, b, 'Selected work. Click a card for its repository.')
}

function workFoot(W) {
  const p = PAD(W)
  const wide = wideQ(W)
  let y = 22
  let b = text('IN DEVELOPMENT', { x: p, y, size: 9.5, mono: true, w: 500, track: 0.1, fill: C.dim })
  let x = wide ? p + 124 : p
  if (!wide) y += 20
  upcoming.forEach((u, i) => {
    if (wide && i) x += 20
    if (!wide && i) y += 18
    b += rect(x, y - 7.5, 5, 5, { rx: 2.5, fill: C.accent, op: 0.7 })
    b += text(u.name, { x: x + 12, y, size: 11, w: 600, fill: C.mute })
    x += 12 + tw(u.name, { size: 11, w: 600 })
  })
  return svg(W, y + 14, b, `In development: ${upcoming.map((u) => `${u.name}, ${u.note}`).join('; ')}.`)
}

// ---------------------------------------------------------------- research + awards
function researchCard(W) {
  const p = PAD(W)
  const inner = W - p * 2
  const wide = wideQ(W)
  let b = ''
  let y = p + 22

  b += eyebrow('Research', { x: p, y })
  y += 24
  b += hair(p, y, inner)
  y += 24

  research.forEach((r, i) => {
    if (i) b += hair(p, y - 16, inner)
    b += rect(p, y - 9, 2, 12, { fill: C.accent })
    const t = para(r.title, { x: p + 12, y, maxW: inner - 12, size: 12, w: 600, lh: 1.45 })
    b += t.svg
    y += t.height + 17
    b += text(r.venue, { x: p + 12, y, size: 10, mono: true, track: 0.03, fill: C.accent })
    y += 15
    b += text(r.meta, { x: p + 12, y, size: 10, mono: true, track: 0.03, fill: C.dim })
    y += 32
  })

  y += 10
  b += eyebrow('Achievements', { x: p, y })
  y += 24
  b += hair(p, y, inner)
  y += 20

  const cw = wide ? (inner - 10) / 2 : inner
  awards.forEach((a, i) => {
    const colN = wide ? i % 2 : 0
    const row = wide ? Math.floor(i / 2) : i
    const x = p + colN * (cw + 10)
    const yy = y + row * 50
    b += rect(x, yy, cw, 42, { rx: 10, fill: C.panel, stroke: C.line })
    b += text(a.title, { x: x + 12, y: yy + 18, size: 11, w: 600 })
    b += text(a.detail, { x: x + 12, y: yy + 32, size: 9.5, mono: true, track: 0.03, fill: C.accent })
  })
  y += (wide ? Math.ceil(awards.length / 2) : awards.length) * 50 - 8

  const H = Math.ceil(y + p)
  return svg(W, H, shell(W, H, { glow: 'tr' }) + b,
    `Research: ${research.map((r) => `${r.title} — ${r.venue}, ${r.meta}`).join('. ')}. Achievements: ${awards
      .map((a) => `${a.title}, ${a.detail}`).join('; ')}.`)
}

// ---------------------------------------------------------------- stack + path
function pathCard(W) {
  const p = PAD(W)
  const inner = W - p * 2
  const wide = wideQ(W)
  let b = ''
  let y = p + 22

  b += eyebrow('Stack', { x: p, y })
  y += 26

  stack.forEach((g) => {
    b += text(g.group.toUpperCase(), { x: p, y: y + 12, size: 9.5, mono: true, w: 500, track: 0.1, fill: C.dim })
    let x = p + (wide ? 56 : 0)
    const yy = wide ? y : y + 20
    g.items.forEach((it) => {
      b += rect(x, yy, 28, 28, { rx: 8, fill: C.panel, stroke: C.line })
      b += icon(it, { x: x + 6, y: yy + 6, size: 16, fill: C.mute })
      x += 34
    })
    y = yy + 40
  })

  y += 16
  b += eyebrow('Path', { x: p, y })
  y += 24
  b += hair(p, y, inner)
  y += 26

  const dots = []
  journey.forEach((j, i) => {
    dots.push(y - 4)
    b += text(j.head, { x: p + 24, y, size: 12, w: 700 })
    b += text(j.when, { x: W - p, y, size: 9.5, mono: true, track: 0.03, fill: C.dim, anchor: 'end' })
    y += 16
    b += text(j.sub, { x: p + 24, y, size: 10.5, fill: C.mute })
    y += 16
    if (j.note) {
      const n = para(j.note, { x: p + 24, y, maxW: inner - 24, size: 10, fill: C.dim, lh: 1.5 })
      b += n.svg
      y += n.height + 16
    }
    y += i < journey.length - 1 ? 12 : 0
  })
  dots.forEach((dy, i) => {
    if (i) b += rect(p + 6.5, dots[i - 1] + 5, 1, dy - dots[i - 1] - 10, { fill: C.line })
    b += rect(p + 3.5, dy - 3.5, 7, 7, { rx: 3.5, fill: i === 0 ? C.accent : C.line2 })
  })

  const H = Math.ceil(y + p - 10)
  return svg(W, H, shell(W, H, { glow: 'bl' }) + b,
    `Stack: ${stack.map((g) => `${g.group} — ${g.items.join(', ')}`).join('; ')}. Path: ${journey
      .map((j) => `${j.head}, ${j.sub}, ${j.when}. ${j.note}`).join(' ')}`)
}

// ---------------------------------------------------------------- link buttons
function linkButton(l) {
  const size = 13
  const w = Math.round(tw(l.label, { size: 11.5, w: 500 }) + 46)
  const h = 32
  const b =
    rect(0.5, 0.5, w - 1, h - 1, { rx: 9, fill: C.panel, stroke: C.line2 }) +
    icon(l.icon, { x: 13, y: (h - size) / 2, size, fill: C.accent }) +
    text(l.label, { x: 13 + size + 8, y: h / 2 + 4, size: 11.5, w: 500, fill: C.text })
  return svg(w, h, b, l.label)
}

// ---------------------------------------------------------------- run
console.log('building assets…')
write('hero.svg', hero(D))
write('m-hero.svg', hero(M))
write('work-head.svg', workHead(D))
write('m-work-head.svg', workHead(M))
// One pass to find the tallest card, a second to draw them all that tall.
const workH = Math.max(...projects.map((pr, i) => +/height="(\d+)"/.exec(workCard(pr, i + 1))[1]))
projects.forEach((pr, i) => write(`work-${i + 1}.svg`, workCard(pr, i + 1, workH)))
write('work-foot.svg', workFoot(D))
write('m-work-foot.svg', workFoot(M))
write('research.svg', researchCard(D))
write('m-research.svg', researchCard(M))
write('path.svg', pathCard(D))
write('m-path.svg', pathCard(M))
for (const l of links) write(`link-${l.icon}.svg`, linkButton(l))
