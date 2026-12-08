// Single source of truth for every generated asset.
// Sourced from tahsan.tech (src/data/profile.js), the resume, and the repos
// themselves — github.com/TahsanX, newest push first, solo-authored only.

export const me = {
  name: 'TAHSAN ZAHID',
  role: 'Software Engineer',
  tag: 'Backend, geospatial systems and on-device apps — plus the LLM pipelines around them.',
  blurb:
    'Software Engineer with 1+ year of independent development, plus backend experience at work. I build full-stack apps and AI-powered workflows with Node.js, FastAPI, React, Next.js and LangChain. Off the clock: football and video games.',
  location: 'Dhaka, Bangladesh',
  facts: ['B.Sc. CSE \u00b7 RUET \u00b7 2023\u20142027', '200+ LeetCode solved', '2 papers \u00b7 AACL-IJCNLP, ICCIT'],
}

export const links = [
  { label: 'tahsan.tech', icon: 'website', href: 'https://www.tahsan.tech/' },
  { label: 'Email', icon: 'gmail', href: 'mailto:tahsanzahid17@gmail.com' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/TahsanX' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/tahsan-zahid/' },
  { label: 'LeetCode', icon: 'leetcode', href: 'https://leetcode.com/u/Shershaah/' },
  { label: 'Kaggle', icon: 'kaggle', href: 'https://www.kaggle.com/tahsanzahid' },
]

// Only the work that is on tahsan.tech. Every line is a measured result taken
// from that project's own README, shortest form first.
export const projects = [
  {
    name: 'Territory Runner',
    when: 'Dec 2026',
    kind: 'Live',
    href: 'https://github.com/TahsanX/Territory-Runner',
    one: 'Close a GPS loop, own the ground inside it — overlaps change hands in PostGIS.',
    wins: [
      '20× fewer DB round trips — 1,800 GPS fixes into 90 batched queries',
      '~50 ms server-side capture; viewport reads 10 rows / 1.2 KB, not the table',
      'Zero area drift — capture and steal settle in one locked transaction',
    ],
    tags: ['Node', 'Express', 'PostGIS', 'Supabase', 'Expo'],
  },
  {
    name: 'AeroShare',
    when: 'Dec 2026',
    kind: 'Live',
    href: 'https://github.com/TahsanX/AeroShare',
    one: 'Account-free file sharing where the app server never touches the bytes.',
    wins: [
      '~3× faster repeat downloads — signed URLs cached in Redis, failing open',
      '~1.5× faster large uploads — 8 MB parts, 3 in parallel, backoff retries',
      '218T Base62 links; 50 concurrent uploads held at a 90% success rate',
    ],
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Upstash Redis'],
  },
  {
    name: 'ScrollWise',
    when: 'Dec 2026',
    kind: 'Android',
    href: 'https://github.com/TahsanX/ScrollWise',
    one: 'Counts the short-form videos you scroll past, entirely on the device.',
    wins: [
      'Rebuilt detection after the first build measured under 30% on a device',
      'One label hash + a 30-min window kills rewatches, bounce-backs and profiles',
      '5 feeds, 0 network calls — the APK ships with no INTERNET permission',
    ],
    tags: ['Kotlin', 'Android', 'Expo Module', 'Room'],
  },
  {
    name: 'CodeAssess',
    when: 'Nov 2026',
    kind: 'Live',
    href: 'https://github.com/TahsanX/Assignment6',
    one: 'Timed MCQ, written and coding assessments for hiring, across three roles.',
    wins: [
      'Exactly 1 live attempt per candidate — partial unique index + SELECT … FOR UPDATE',
      'Server-side deadlines, auto-graded lazily with a 5 s grace; submit is idempotent',
      'Publishing settled by Stripe’s signed webhook, audited in the same transaction',
    ],
    tags: ['Next.js 16', 'Express', 'Prisma', 'PostgreSQL', 'Stripe'],
  },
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

// The Tools section on tahsan.tech, group for group and in the same order.
// [label, icon] - the icon is left off for anything that owns no logo.
export const stack = [
  {
    group: 'Development & Frameworks',
    items: [['React', 'react'], ['React Native', 'react'], ['Next.js', 'nextdotjs'], ['Node.js', 'nodedotjs'],
      ['Express.js', 'express'], ['FastAPI', 'fastapi'], ['Prisma ORM', 'prisma']],
  },
  {
    group: 'Programming & Communication',
    items: [['WebRTC', 'webrtc'], ['WebSocket', 'websocket'], ['Git', 'git']],
  },
  {
    group: 'AI, LLM & Agentic Systems',
    items: [['LangChain', 'langchain'], ['LangGraph', 'langgraph'], ['MCP', 'mcp'], ['RAG'], ['LLM'], ['VLM']],
  },
  {
    group: 'ML & Computer Vision',
    items: [['PyTorch', 'pytorch'], ['TensorFlow', 'tensorflow'], ['OpenCV', 'opencv'], ['YOLO', 'yolo']],
  },
  {
    group: 'Backend & Database',
    items: [['PostgreSQL', 'postgresql'], ['SFU'], ['Payment Gateway']],
  },
  {
    group: 'DevOps & Infrastructure',
    items: [['Docker', 'docker'], ['Kubernetes', 'kubernetes']],
  },
]

