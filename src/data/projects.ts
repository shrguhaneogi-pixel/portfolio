export type Project = {
  id: string
  title: string
  detail: string
  category: string
  role: string
  status: string
  stack: string[]
  problem: string
  architecture: { name: string; detail: string }[]
  repo?: string
  live?: string
  schematic: string[]
}

export const projects: Project[] = [
  {
    id: 'hawkeye', title: 'HawkEye-git', category: 'Developer tools', status: 'Live demo', role: 'Project developer',
    detail: 'GitHub issue triage and duplicate detection, with maintainers in control.',
    stack: ['React', 'TypeScript', 'FastAPI', 'Render', 'Vercel'],
    problem: 'Maintainers spend time sorting incoming issues and checking whether a report repeats an existing one. HawkEye-git surfaces recommendations without making repository changes on their behalf.',
    architecture: [
      { name: 'Intake', detail: 'The FastAPI service on Render reads issue data and produces classification and duplicate candidates.' },
      { name: 'Review', detail: 'The Vercel-hosted frontend presents evidence and confidence so a maintainer can review the recommendation before approving an action.' },
    ],
    repo: 'HawkEye-git', live: 'https://hawkeye-git.vercel.app/',
    schematic: ['M10 23h26v22H10z M16 29h14m-14 5h14m-14 5h8', 'M36 34h13m-4-4 4 4-4 4M71 34h13m-4-4 4 4-4 4', 'M60 21l12 13-12 13-12-13z M84 23h26v22H84z M90 34l5 5 9-10'],
  },
  {
    id: 'edge', title: 'edge', category: 'Systems design', status: 'Open source suite', role: 'Project developer',
    detail: 'A shared entry point for five civic, climate, and agricultural decision tools.',
    stack: ['React', 'TypeScript', 'Vite', 'Canvas', 'SVG'],
    problem: 'Five tools with distinct workflows need one way to discover them without forcing every tool into the same interface or release cycle.',
    architecture: [
      { name: 'Hub', detail: 'A shared navigation layer connects barter-bridge, diagnostic-liquidity, horizon-scrape, parametric-pulse, and sacrificial-pathways.' },
      { name: 'Build', detail: 'The monorepo supports separate Vite app builds and a unified static deployment that preserves each app’s route.' },
    ],
    repo: 'edgeProjDsgn',
    schematic: ['M50 9h20v14H50zM60 23v10m-44 0h88m-88 0v10m22-10v10m22-10v10m22-10v10m22-10v10', 'M9 43h14v14H9zM31 43h14v14H31zM53 43h14v14H53zM75 43h14v14H75zM97 43h14v14H97z'],
  },
  {
    id: 'proof-of-skill', title: 'Proof of Skill', category: 'Coding assessment', status: 'Hackathon demo', role: 'Project developer · AKI HACKS 2026',
    detail: 'A coding assessment platform that connects demonstrated skill to verifiable credentials.',
    stack: ['Monaco', 'Google Gemma', 'Ed25519'],
    problem: 'A résumé can name a skill but rarely shows how it was assessed. The project explores how a coding exercise can yield a credential someone else can verify.',
    architecture: [
      { name: 'Assessment', detail: 'Candidates work in a Monaco editor. Google Gemma supports the assessment workflow.' },
      { name: 'Credential', detail: 'The issuer uses Ed25519 signatures to let recipients verify that a credential came from the issuer and has not been altered.' },
    ],
    repo: 'proofOfSkill', live: 'https://proofofskill-lyart.vercel.app/',
    schematic: ['M9 18h43v30H9zM9 24h43m-27 6-5 5 5 5m10-10 5 5-5 5M52 34h22m-5-4 5 4-5 4', 'M75 18h36v30H75zM81 25h16m-16 6h12m-12 6h8M103 34a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM100 44v7l3-2 3 2v-7'],
  },
  {
    id: 'tenantplus', title: 'TenantPlus', category: 'Legal access', status: 'Prototype', role: 'Project developer',
    detail: 'A rules-based triage engine for legal notices.',
    stack: ['Supabase', 'Python', 'Rules engine'],
    problem: 'Legal notices can be hard to interpret on first read. TenantPlus is designed to flag what needs attention without presenting its output as legal advice.',
    architecture: [
      { name: 'Record', detail: 'Supabase provides the data layer for notices and their triage records.' },
      { name: 'Triage', detail: 'A Python rules engine evaluates notice inputs and produces structured findings for review.' },
    ],
    repo: 'TenantPlus',
    schematic: ['M13 15h17l7 7v31H13zM30 15v7h7M18 30h14m-14 6h14m-14 6h10M37 34h12', 'M49 22h24v24H49zM55 29h12m-12 5h12m-12 5h12M73 34h10m0-13v26m0-26h8m-8 26h8M91 15h17v12H91zM91 41h17v12H91z'],
  },
  {
    id: 'toxicscript', title: 'ToxicScript', category: 'Language design', status: 'Concept', role: 'Concept author',
    detail: 'An esoteric language concept built around two AST operations: layoff and gaslight.',
    stack: ['Abstract syntax trees', 'Language design'],
    problem: 'What happens if an esoteric language exposes the structure of a program as part of how it runs?',
    architecture: [
      { name: 'Syntax tree', detail: 'The concept treats the abstract syntax tree as the program representation.' },
      { name: 'Mechanics', detail: 'The proposed layoff and gaslight mechanics operate on that representation. This entry documents a concept, not a released interpreter.' },
    ],
    schematic: ['M54 7h12v12H54zM60 19v9m-30 0h60m-60 0v8m60-8v8M24 36h12v12H24zM84 36h12v12H84zM30 48v6m-8 0h16m-16 0v6m16-6v6M90 48v12', 'M8 36h8m-4-4v8m93-6 7 7m0-7-7 7'],
  },
]
