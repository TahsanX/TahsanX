// Generates every SVG in ../assets. Run: npm run build
import { C, chipRow, eyebrow, hair, icon, para, rect, shell, svg, text, tw, wrap, write, r1 } from './lib.mjs'
import { awards, links, me, path as journey, projects, research, stack, upcoming } from './data.mjs'

const PAD = (W) => (W > 520 ? 34 : 22)

// ---------------------------------------------------------------- hero
function hero(W, minH = 0) {
  const p = PAD(W)
  const inner = W - p * 2
  const big = W > 520 ? 58 : 42
  const wide = W > 520
  let y = p + 28

  let b = ''
  b += eyebrow(`${me.role} · ${me.location}`, { x: p, y })
  y += 44

  b += text(me.name, { x: p, y: y + big * 0.74, size: big, d: true, track: 0.005, fill: C.text })
  y += big * 0.74 + 24

  const tag = para(me.tag, { x: p, y, maxW: inner, size: wide ? 14.5 : 13, w: 500, fill: C.accent, lh: 1.45 })
  b += tag.svg
  y += tag.height + 30

  const bl = para(me.blurb, { x: p, y, maxW: inner, size: wide ? 13.5 : 12.5, fill: C.mute, lh: 1.65 })
  b += bl.svg
  y += bl.height

  // The fact rail is pinned to the floor, so the card can take a fixed height
  // (it sits beside a portrait-shaped card) without stranding the text.
  const facts = [me.edu, '200+ LeetCode solved', '2 papers · AACL-IJCNLP, ICCIT']
  const railH = wide ? 52 : 52 + (facts.length - 1) * 17
  const H = Math.ceil(Math.max(y + railH + p, minH))
  let fy = H - p - (wide ? 8 : 8 + (facts.length - 1) * 17)

  b += hair(p, fy - 28, inner)
  if (wide) {
    let x = p
    facts.forEach((f, i) => {
      if (i) b += rect(x - 9, fy - 8, 1, 10, { fill: C.line2 })
      b += text(f, { x, y: fy, size: 10.5, mono: true, track: 0.04, fill: C.dim })
      x += tw(f, { size: 10.5, mono: true, track: 0.04 }) + 18
    })
  } else {
    facts.forEach((f) => {
      b += text(f, { x: p, y: fy, size: 10, mono: true, track: 0.04, fill: C.dim })
      fy += 17
    })
  }

  return svg(W, H, shell(W, H, { glow: 'tr' }) + b, `${me.name}, ${me.role} in ${me.location}. ${me.tag} ${me.blurb}`)
}

// ---------------------------------------------------------------- projects
function projectCard(x, y, w, pr, n, compact) {
  const ip = compact ? 16 : 18
  const cw = w - ip * 2
  let b = ''
  let ty = y + ip + 12

  const num = String(n).padStart(2, '0')
  b += text(num, { x: x + ip, y: ty, size: 11, mono: true, w: 600, track: 0.06, fill: C.accent, op: 0.9 })
  const nx = x + ip + 26
  b += text(pr.name, { x: nx, y: ty + 1, size: compact ? 15 : 16, w: 700, track: -0.005 })

  // Right-aligned status + date, mono and dim: metadata, never the headline.
  b += text(pr.when, { x: x + w - ip, y: ty, size: 9.5, mono: true, track: 0.04, fill: C.dim, anchor: 'end' })
  const kw = tw(pr.kind.toUpperCase(), { size: 9, mono: true, track: 0.08 })
  b += rect(x + w - ip - tw(pr.when, { size: 9.5, mono: true, track: 0.04 }) - 12 - kw - 14, y + ip, kw + 14, 17, {
    rx: 8.5, fill: C.accent, op: 0.1,
  })
  b += text(pr.kind.toUpperCase(), {
    x: x + w - ip - tw(pr.when, { size: 9.5, mono: true, track: 0.04 }) - 12 - kw - 7,
    y: ty, size: 9, mono: true, w: 500, track: 0.08, fill: C.accent,
  })
  ty += 22

  const d = para(pr.desc, { x: x + ip, y: ty, maxW: cw, size: 11.5, lh: 1.55, fill: C.mute, lines: compact ? 7 : 5 })
  b += d.svg
  ty += d.height + 20

  // One measured line per project: the number that makes the point.
  if (pr.stat) {
    const st = para(pr.stat, { x: x + ip, y: ty, maxW: cw, size: 9.5, mono: true, track: 0.02, lh: 1.5, fill: C.accent, op: 0.85 })
    b += st.svg
    ty += st.height + 18
  }

  const tags = chipRow(pr.tags, { x: x + ip, y: ty - 10, maxW: cw, size: 9.5, h: 18, pad: 7 })
  b += tags.svg
  ty += 14

  const h = ty + ip - y
  return { svg: rect(x, y, w, h, { rx: 14, fill: C.panel, stroke: C.line }) + b, height: h }
}

function projectsCard(W) {
  const p = PAD(W)
  const two = W > 520
  const cols = two ? 2 : 1
  const gap = 12
  const cw = (W - p * 2 - gap * (cols - 1)) / cols
  let b = ''
  let y = p + 24

  b += eyebrow('Selected work', { x: p, y })
  b += text('tahsan.tech · all solo-authored', {
    x: W - p, y, size: 10, mono: true, track: 0.03, fill: C.dim, anchor: 'end',
  })
  y += 26
  b += hair(p, y, W - p * 2)
  y += 20

  // Columns are filled independently so a tall card never drags its neighbour down.
  const colY = Array(cols).fill(y)
  projects.forEach((pr, i) => {
    const col = cols === 1 ? 0 : colY[0] <= colY[1] ? 0 : 1
    const x = p + col * (cw + gap)
    const c = projectCard(x, colY[col], cw, pr, i + 1, !two)
    b += c.svg
    colY[col] += c.height + gap
  })

  // Upcoming work gets a strip, not a card: it is a promise, not a result.
  y = Math.max(...colY) - gap + 22
  b += text('IN DEVELOPMENT', { x: p, y, size: 9.5, mono: true, w: 500, track: 0.1, fill: C.dim })
  const startX = two ? p + 128 : p
  // Notes only survive if the whole strip still fits on one line.
  const need = upcoming.reduce(
    (w, u) => w + 12 + tw(u.name, { size: 11, w: 600 }) + 8 + tw(`— ${u.note}`, { size: 10.5 }) + 18, 0)
  const withNotes = two && startX + need <= W - p
  y += two ? 0 : 18
  let ux = startX
  upcoming.forEach((u, i) => {
    if (two && i) ux += 20
    if (!two) {
      ux = startX
      if (i) y += 18
    }
    b += rect(ux, y - 7.5, 5, 5, { rx: 2.5, fill: C.accent, op: 0.7 })
    b += text(u.name, { x: ux + 12, y, size: 11, w: 600, fill: C.text })
    ux += 12 + tw(u.name, { size: 11, w: 600 })
    if (withNotes) {
      b += text(`— ${u.note}`, { x: ux + 8, y, size: 10.5, fill: C.dim })
      ux += 8 + tw(`— ${u.note}`, { size: 10.5 })
    }
  })
  y += 10

  const H = Math.ceil(y + p)
  return svg(W, H, shell(W, H, { glow: 'bl' }) + b,
    `Selected work: ${projects.map((x) => `${x.name} — ${x.desc} Built with ${x.tags.join(', ')}.`).join(' ')} In development: ${upcoming
      .map((u) => `${u.name}, ${u.note}`).join('; ')}.`)
}

// ---------------------------------------------------------------- research + awards
function researchCard(W) {
  const p = PAD(W)
  const inner = W - p * 2
  let b = ''
  let y = p + 24

  b += eyebrow('Research', { x: p, y })
  y += 26
  b += hair(p, y, inner)
  y += 24

  research.forEach((r, i) => {
    if (i) {
      b += hair(p, y - 14, inner, C.line)
    }
    b += rect(p, y - 9, 2, 12, { fill: C.accent })
    const t = para(r.title, { x: p + 12, y, maxW: inner - 12, size: 12.5, w: 600, lh: 1.45 })
    b += t.svg
    y += t.height + 18
    b += text(r.venue, { x: p + 12, y, size: 10.5, mono: true, track: 0.03, fill: C.accent })
    y += 15
    b += text(r.meta, { x: p + 12, y, size: 10.5, mono: true, track: 0.03, fill: C.dim })
    y += 30
  })

  y += 14
  b += eyebrow('Achievements', { x: p, y })
  y += 26
  b += hair(p, y, inner)
  y += 22

  const two = W > 520
  const cw = two ? (inner - 12) / 2 : inner
  awards.forEach((a, i) => {
    const col = two ? i % 2 : 0
    const row = two ? Math.floor(i / 2) : i
    const x = p + col * (cw + 12)
    const yy = y + row * 52
    b += rect(x, yy, cw, 44, { rx: 10, fill: C.panel, stroke: C.line })
    b += text(a.title, { x: x + 13, y: yy + 19, size: 11.5, w: 600, fill: C.text })
    b += text(a.detail, { x: x + 13, y: yy + 34, size: 10, mono: true, track: 0.03, fill: C.accent })
  })
  y += (two ? Math.ceil(awards.length / 2) : awards.length) * 52 - 8

  const H = Math.ceil(y + p)
  return svg(W, H, shell(W, H, { glow: 'tr' }) + b,
    `Research: ${research.map((r) => `${r.title} — ${r.venue}`).join('. ')}. Achievements: ${awards
      .map((a) => `${a.title}, ${a.detail}`).join('; ')}.`)
}

// ---------------------------------------------------------------- stack + path
function pathCard(W) {
  const p = PAD(W)
  const inner = W - p * 2
  let b = ''
  let y = p + 24

  b += eyebrow('Stack', { x: p, y })
  y += 28

  stack.forEach((g) => {
    b += text(g.group.toUpperCase(), { x: p, y: y + 12, size: 9.5, mono: true, w: 500, track: 0.1, fill: C.dim })
    let x = p + (W > 520 ? 60 : 0)
    let yy = W > 520 ? y : y + 22
    g.items.forEach((it) => {
      b += rect(x, yy, 30, 30, { rx: 9, fill: C.panel, stroke: C.line })
      b += icon(it, { x: x + 7, y: yy + 7, size: 16, fill: C.mute })
      x += 36
    })
    y = yy + (W > 520 ? 42 : 42)
  })

  y += 22
  b += eyebrow('Path', { x: p, y })
  y += 26
  b += hair(p, y, inner)
  y += 26

  // Dots are placed first, then the rail is drawn between them, so a long note
  // cannot leave a connector hanging in mid-air.
  const dots = []
  journey.forEach((j, i) => {
    dots.push(y - 4)
    b += text(j.head, { x: p + 24, y, size: 12.5, w: 700 })
    b += text(j.when, { x: W - p, y, size: 10, mono: true, track: 0.03, fill: C.dim, anchor: 'end' })
    y += 17
    b += text(j.sub, { x: p + 24, y, size: 11, fill: C.mute })
    y += 17
    if (j.note) {
      const n = para(j.note, { x: p + 24, y, maxW: inner - 24, size: 10.5, fill: C.dim, lh: 1.5 })
      b += n.svg
      y += n.height + 17
    }
    y += i < journey.length - 1 ? 14 : 0
  })
  let rail = ''
  dots.forEach((dy, i) => {
    if (i) rail += rect(p + 6.5, dots[i - 1] + 5, 1, dy - dots[i - 1] - 10, { fill: C.line })
    rail += rect(p + 3.5, dy - 3.5, 7, 7, { rx: 3.5, fill: i === 0 ? C.accent : C.line2 })
  })
  b += rail

  const H = Math.ceil(y + p - 14)
  return svg(W, H, shell(W, H, { glow: 'bl' }) + b,
    `Stack: ${stack.map((g) => `${g.group} — ${g.items.join(', ')}`).join('; ')}. Path: ${journey
      .map((j) => `${j.head}, ${j.sub}, ${j.when}`).join('; ')}.`)
}

// ---------------------------------------------------------------- link buttons
function linkButton(l) {
  const size = 13
  const w = Math.round(tw(l.label, { size: 11.5, w: 500 }) + 46)
  const h = 34
  const b =
    rect(0.5, 0.5, w - 1, h - 1, { rx: 10, fill: C.panel, stroke: C.line2 }) +
    icon(l.icon, { x: 13, y: (h - size) / 2, size, fill: C.accent }) +
    text(l.label, { x: 13 + size + 8, y: h / 2 + 4, size: 11.5, w: 500, fill: C.text })
  return svg(w, h, b, l.label)
}

// ---------------------------------------------------------------- run
const D = 880
const M = 400
console.log('building assets…')
// 616 + 12 gutter + 240 = the 868 GitHub gives a README, and 365 is the
// height of the GitFut card at width 240.
write('hero.svg', hero(616, 365))
write('m-hero.svg', hero(M))
write('projects.svg', projectsCard(D))
write('m-projects.svg', projectsCard(M))
write('research.svg', researchCard(D))
write('m-research.svg', researchCard(M))
write('path.svg', pathCard(D))
write('m-path.svg', pathCard(M))
for (const l of links) write(`link-${l.icon}.svg`, linkButton(l))
