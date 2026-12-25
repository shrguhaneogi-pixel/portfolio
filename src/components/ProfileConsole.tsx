import { useEffect, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent as ReactKeyboardEvent } from 'react'
import { ArrowUpRight, Terminal } from 'lucide-react'
import { contributionFixture, githubFallback, githubHandle } from '../data/githubFallback'
import type { GitHubProfile, GitHubRepo, GitHubSnapshot } from '../data/githubFallback'

export const consoleTabs = [
  { key: 'q', label: 'Identity', file: 'identity.md' },
  { key: 'w', label: 'Stack', file: 'stack.txt' },
  { key: 'e', label: 'Telemetry', file: 'telemetry.json' },
  { key: 'r', label: 'Shell', file: 'shell' },
] as const
export type ConsoleKey = typeof consoleTabs[number]['key']

const stack = [
  ['Frontend', 'React, TypeScript, Next.js, Tailwind v4, Motion'],
  ['Backend', 'Python, FastAPI, Supabase'],
  ['Systems', 'Linux, Docker, Kubernetes, GitHub Actions'],
]
const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', timeStyle: 'medium', hourCycle: 'h23' })
const caption = 'text-sm uppercase tracking-wider text-muted'

function Identity() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])
  const entries = [
    ['Education', 'B.Tech CSE ’29 · NSEC (MAKAUT)'],
    ['Community', 'C0DE — Developers Community rep'],
    ['Local time', <span className="inline-flex flex-wrap items-center gap-2"><span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />Kolkata · <time dateTime={now.toISOString()}>{clock.format(now)} IST</time></span>],
    ['Availability', 'Open to project conversations'],
  ] as const
  return <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">{entries.map(([label, value]) => (
    <div key={label}><dt className={caption}>{label}</dt><dd className="mt-1 text-sm leading-relaxed">{value}</dd></div>
  ))}</dl>
}

async function fetchSnapshot(signal: AbortSignal): Promise<GitHubSnapshot> {
  const base = `https://api.github.com/users/${githubHandle}`
  const responses = await Promise.all([fetch(base, { signal }), fetch(`${base}/repos?per_page=100`, { signal })])
  if (responses.some((response) => !response.ok)) throw new Error('GitHub snapshot unavailable')
  const [profile, repos]: [GitHubProfile, GitHubRepo[]] = await Promise.all(responses.map((response) => response.json())) as [GitHubProfile, GitHubRepo[]]
  if (!profile || typeof profile.public_repos !== 'number' || typeof profile.followers !== 'number' || !Array.isArray(repos) || repos.some((repo) => !repo || typeof repo.name !== 'string' || typeof repo.stargazers_count !== 'number')) throw new Error('Unexpected GitHub snapshot')
  return { profile, repos }
}

function Telemetry({ active }: { active: boolean }) {
  const [result, setResult] = useState<{ data: GitHubSnapshot; live: boolean }>()
  useEffect(() => {
    if (!active || result) return
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      controller.abort()
      setResult({ data: githubFallback, live: false })
    }, 5500)
    void fetchSnapshot(controller.signal).then(
      (data) => { if (!controller.signal.aborted) setResult({ data, live: true }) },
      () => { if (!controller.signal.aborted) setResult({ data: githubFallback, live: false }) },
    ).finally(() => window.clearTimeout(timer))
    return () => { controller.abort(); window.clearTimeout(timer) }
  }, [active, result])

  return (
    <div>
      <div className="mb-3 flex flex-wrap justify-between gap-1 text-sm text-muted">
        <span className="break-all">@{githubHandle}</span><span>{result ? result.live ? 'GitHub API' : 'Sample snapshot' : 'Loading GitHub…'}</span>
      </div>
      <dl className="grid grid-cols-3 divide-x divide-hairline border-y border-hairline" aria-busy={!result}>
        {(result ? [
          ['Public repos', result.data.profile.public_repos],
          ['Followers', result.data.profile.followers],
          ['Repo stars', result.data.repos.reduce((total, repo) => total + repo.stargazers_count, 0)],
        ] : [['Public repos', null], ['Followers', null], ['Repo stars', null]]).map(([label, value]) => (
          <div key={label} className="px-2 py-2 first:pl-0 sm:px-4">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1 text-xl">{value ?? <span aria-hidden="true" className="my-1 block h-5 w-8 bg-hover motion-safe:animate-pulse" />}</dd>
          </div>
        ))}
      </dl>
      <figure className="mt-3">
        <figcaption className="mb-2 text-sm text-muted">Contribution strip · sample activity</figcaption>
        <div aria-hidden="true" className="grid grid-flow-col grid-rows-3 gap-0.5 sm:gap-1">{contributionFixture.map((level, i) => (
          <span key={i} className={`aspect-square border border-hairline ${['bg-canvas', 'bg-hover', 'bg-muted', 'bg-primary'][level]}`} />
        ))}</div>
      </figure>
    </div>
  )
}

type Project = { title: string; repo?: string }

function Shell({ projects }: { projects: Project[] }) {
  const [entry, setEntry] = useState('')
  const [history, setHistory] = useState<{ command: string; output: string }[]>([])
  const log = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [history])
  const commands = 'help · whoami · ls work · cat stack · open hawkeye · clear'
  function run(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const command = entry.trim()
    if (!command) return
    const normalized = command.toLowerCase().replace(/\s+/g, ' ')
    setEntry('')
    if (normalized === 'clear') { setHistory([]); return }
    let output: string
    switch (normalized) {
      case 'help': output = commands; break
      case 'whoami': output = `Shreyas Guha Neogi (@${githubHandle}) · B.Tech CSE ’29, NSEC (MAKAUT) · C0DE rep`; break
      case 'ls work': output = projects.map(({ title }) => title).join('\n'); break
      case 'cat stack': output = stack.map(([group, list]) => `${group}: ${list}`).join('\n'); break
      case 'open hawkeye': {
        const repo = projects.find(({ repo }) => repo === 'HawkEye-git')?.repo
        if (repo) window.open(`https://github.com/${githubHandle}/${repo}`, '_blank', 'noopener,noreferrer')
        output = repo ? 'Requested HawkEye-git in a new tab.' : 'HawkEye-git is unavailable.'
        break
      }
      default: output = 'Unknown command. Type help for the command list.'
    }
    setHistory((lines) => [...lines.slice(-19), { command, output }])
  }
  return (
    <>
      <p className="text-sm text-muted">Read-only shell. Type <code className="text-primary">help</code> to list commands.</p>
      <div ref={log} role="log" aria-label="Shell output" data-lenis-prevent tabIndex={history.length ? 0 : undefined} className="mt-2 max-h-44 space-y-2 overflow-y-auto overscroll-contain text-sm whitespace-pre-wrap wrap-anywhere text-muted">
        {history.map(({ command, output }, i) => <div key={`${i}-${command}`}><p className="text-primary">$ {command}</p><p>{output}</p></div>)}
      </div>
      <form onSubmit={run} className="mt-3 flex min-h-11 items-center gap-2 border border-strong px-3 focus-within:outline-2 focus-within:outline-focus">
        <span aria-hidden="true">$</span>
        <input value={entry} onChange={(event) => setEntry(event.target.value)} aria-label="Shell command" placeholder="Enter a command" autoComplete="off" spellCheck={false} className="min-w-0 flex-1 caret-accent outline-none placeholder:text-muted" />
        <button type="submit" className="min-h-11 min-w-11 text-sm text-muted hover:text-primary">Run</button>
      </form>
    </>
  )
}

export default function ProfileConsole({ active, select, projects, openPalette }: { active: ConsoleKey; select: (tab: ConsoleKey) => void; projects: Project[]; openPalette: () => void }) {
  const [shortcuts, setShortcuts] = useState(true)
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!shortcuts || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey || event.isComposing || document.querySelector('dialog[open]')) return
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) return
      const tab = consoleTabs.find(({ key }) => key === event.key.toLowerCase())
      if (tab) {
        event.preventDefault()
        select(tab.key)
        if (event.target instanceof Element && event.target.closest('[role="tablist"]')) document.getElementById(`console-tab-${tab.key}`)?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [select, shortcuts])

  function navigateTabs(event: ReactKeyboardEvent) {
    const index = consoleTabs.findIndex(({ key }) => key === active)
    const next = { ArrowRight: (index + 1) % 4, ArrowLeft: (index + 3) % 4, Home: 0, End: 3 }[event.key]
    if (next === undefined) return
    event.preventDefault()
    const { key } = consoleTabs[next]
    select(key)
    document.getElementById(`console-tab-${key}`)?.focus()
  }

  return (
    <div className="min-w-0 border border-hairline bg-elevated font-mono tabular-nums">
      <div role="tablist" aria-label="Profile views" onKeyDown={navigateTabs} className="grid grid-cols-4 gap-1.5 border-b border-hairline bg-canvas p-2 sm:gap-2 sm:p-3">
        {consoleTabs.map(({ key, label }) => (
          <button key={key} type="button" role="tab" id={`console-tab-${key}`} aria-label={`${label} (${key.toUpperCase()})`} aria-controls={`console-panel-${key}`} aria-selected={active === key} aria-keyshortcuts={shortcuts ? key.toUpperCase() : undefined} tabIndex={active === key ? 0 : -1} onClick={() => select(key)}
            className={`flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 border px-0.5 py-1.5 text-sm hover:bg-hover sm:flex-row sm:gap-2 ${active === key ? 'border-strong bg-hover text-primary' : 'border-hairline bg-elevated text-muted'}`}>
            <kbd className="grid size-6 place-items-center border border-strong font-medium text-primary">{key.toUpperCase()}</kbd>
            {key === 'e' ? <><span className="sm:hidden">Stats</span><span className="hidden sm:inline">{label}</span></> : <span>{label}</span>}
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2 border-b border-hairline px-3 sm:px-5">
        <span className="flex items-center gap-2 text-sm text-muted"><Terminal size={16} strokeWidth={1.25} aria-hidden="true" />{consoleTabs.find(({ key }) => key === active)?.file}</span>
        <button type="button" onClick={openPalette} className="flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-primary">Commands <ArrowUpRight size={15} strokeWidth={1.25} aria-hidden="true" /></button>
      </div>
      {consoleTabs.map(({ key }) => (
        <div key={key} role="tabpanel" id={`console-panel-${key}`} aria-labelledby={`console-tab-${key}`} hidden={active !== key} tabIndex={0} className="min-h-38 px-3 py-4 sm:px-5">
          {key === 'q' && active === key && <Identity />}
          {key === 'w' && <dl className="divide-y divide-hairline">{stack.map(([group, list]) => <div key={group} className="grid gap-1 py-2 first:pt-0 sm:grid-cols-[7rem_1fr]"><dt className={caption}>{group}</dt><dd className="text-sm">{list}</dd></div>)}</dl>}
          {key === 'e' && <Telemetry active={active === key} />}
          {key === 'r' && <Shell projects={projects} />}
        </div>
      ))}
      <div className="flex flex-wrap items-center justify-between gap-x-2 border-t border-hairline px-3 text-sm text-muted sm:px-5">
        <span>Q / W / E / R</span>
        <button type="button" aria-label="Letter shortcuts" aria-pressed={shortcuts} onClick={() => setShortcuts(!shortcuts)} className="min-h-11 hover:text-primary">Shortcuts {shortcuts ? 'on' : 'off'}</button>
      </div>
    </div>
  )
}
