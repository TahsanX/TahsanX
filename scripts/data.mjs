// Single source of truth for every generated asset.
// Sourced from tahsan.tech (src/data/profile.js), the resume, and the repos
// themselves — github.com/TahsanX, newest push first, solo-authored only.

export const me = {
  name: 'TAHSAN ZAHID',
  role: 'Software Engineer',
  tag: 'Backend, geospatial systems and on-device apps — plus the LLM pipelines around them.',
  blurb:
    'I ship React Native + Kotlin apps people open twice, build with Next.js until it feels instant, and push the hard parts down into Postgres instead of the server.',
  location: 'Dhaka, Bangladesh',
  edu: 'B.Sc. CSE · RUET · 2023—2027',
}

export const links = [
  { label: 'Email', icon: 'gmail', href: 'mailto:tahsanzahid17@gmail.com' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/TahsanX' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/tahsan-zahid/' },
  { label: 'LeetCode', icon: 'leetcode', href: 'https://leetcode.com/u/Shershaah/' },
  { label: 'Kaggle', icon: 'kaggle', href: 'https://www.kaggle.com/tahsanzahid' },
]

// Only the work that is on tahsan.tech, in the order the site lists it.
export const projects = [
  {
    name: 'Territory Runner',
    when: 'Dec 2026',
    kind: 'Android',
    desc: 'Close a GPS loop and the ground inside it is yours; run over someone else’s and you take the overlap. Capture and steal are one PostGIS transaction, and a stored invariant re-checks every area after each run: zero drift.',
    stat: '1,800 GPS fixes batched into 90 queries · ~50 ms capture',
    tags: ['Node', 'Express', 'PostGIS', 'Supabase', 'Expo'],
  },
  {
    name: 'AeroShare',
    when: 'Dec 2026',
    kind: 'Live',
    desc: 'Drop a file, get a short link, share it — no account, and links expire. The app server never touches the bytes: the browser PUTs straight to storage with presigned URLs, 8 MB parts, 3 in parallel.',
    stat: 'Redis-cached downloads ~3× faster · 218T link space',
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Upstash Redis'],
  },
  {
    name: 'ScrollWise',
    when: 'Dec 2026',
    kind: 'Android',
    desc: 'Counts the short-form videos you scroll past across five feeds and puts the number where you cannot avoid it. Each reel is reduced to a hash of its labels, so a rewatch or a ticking like count is still the same reel.',
    stat: 'Kotlin owns detection and Room storage · no INTERNET permission',
    tags: ['Kotlin', 'Android', 'Expo Module', 'Room'],
  },
  {
    name: 'CodeAssess',
    when: 'Nov 2026',
    kind: 'Live',
    desc: 'Timed MCQ, written and coding assessments for hiring. A partial unique index permits exactly one in-progress attempt per candidate, deadlines live server-side, and publishing is settled by Stripe’s signed webhook rather than the browser redirect.',
    stat: 'Three roles, idempotent submit / expire / settle',
    tags: ['Next.js 16', 'Express', 'Prisma', 'PostgreSQL', 'Stripe'],
  },
]

// Listed on the site as upcoming / in development.
export const upcoming = [
  { name: 'NightOwl', note: 'safety-first navigation scored by open activity' },
  { name: 'QLoRA fine-tuning via distillation', note: 'teacher traces first, adapters second' },
]

export const research = [
  {
    title:
      'Modality-Conditioned Ensembles and Zero-Shot Cross-Encoder Reranking for Relation Classification Between Astronomy-Paper Objects',
    venue: 'Published — WASP @ AACL-IJCNLP 2026',
    meta: 'ACL Anthology · pages 112—121',
  },
  {
    title: 'Uncertainty-Aware and Explainable Thyroid Nodule Segmentation with a Boundary-Field EfficientNet',
    venue: 'Accepted — ICCIT 2026',
    meta: 'To appear in IEEE Xplore',
  },
]

export const awards = [
  { title: 'BUET CSE FEST 2024 Hackathon', detail: 'Top 20 of 420 teams' },
  { title: 'WASP 2026 Datathon', detail: '6th place' },
  { title: 'BUP Hackathon 2026', detail: 'Top 25 teams' },
  { title: 'SUST Hackathon 2026', detail: 'Top 50 teams' },
]

export const path = [
  { head: 'Cyenetic-Solution', sub: 'Backend Developer (part-time)', when: 'Sep — Nov 2026',
    note: '95 endpoints across 15 modules on a Fastify/TypeScript backend — PostgreSQL, Drizzle, Redis, Zod.' },
  { head: 'Pathao', sub: 'Industrial Attachment', when: 'Feb — Mar 2026', note: '' },
  { head: 'RUET', sub: 'B.Sc. in Computer Science & Engineering', when: '2023 — 2027', note: '' },
]

export const stack = [
  { group: 'Build', items: ['typescript', 'react', 'nextdotjs', 'nodedotjs', 'express', 'expo', 'kotlin'] },
  { group: 'Data', items: ['postgresql', 'supabase', 'prisma', 'redis', 'mongodb', 'docker'] },
  { group: 'AI', items: ['python', 'pytorch', 'langchain', 'opencv', 'fastapi'] },
]
