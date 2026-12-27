import { useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, useScroll } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Mail, Search } from 'lucide-react'
import LenisProvider from './components/LenisProvider'
import ReactiveCursor from './components/ReactiveCursor'
import ThemeToggle from './components/ThemeToggle'
import ProfileConsole, { consoleTabs } from './components/ProfileConsole'
import type { ConsoleKey } from './components/ProfileConsole'
import CommandPalette from './components/CommandPalette'
import type { PaletteCommand } from './components/CommandPalette'
import { githubHandle } from './data/githubFallback'
import PlaygroundStrip from './components/PlaygroundStrip'
import FloatingDock from './components/FloatingDock'
import { CraftNote, useCraftNotes } from './components/CraftNotes'
import ProjectDrawer, { ProjectSchematic } from './components/ProjectDrawer'
import { projects } from './data/projects'
import type { Project } from './data/projects'

const github = `https://github.com/${githubHandle}`
const contact: { email?: string } = {}
const linkedin = 'https://www.linkedin.com/in/shreyas-guha-neogi-71866037a/'
const socials = [
  { label: 'GitHub', href: github },
  { label: 'LinkedIn', href: linkedin },
  { label: 'X', href: 'https://x.com/ShrNeo72403' },
]
const experience = [
  { title: 'C0DE — Developers Community', role: 'Community representative', note: '@c0de_dev_comm' },
  { title: 'Netaji Subhash Engineering College', role: 'B.Tech, Computer Science & Engineering', note: 'MAKAUT · Class of 2029' },
  { title: 'SSoC 2026', role: 'Open source program', note: '2026' },
]

const frame = 'mx-auto w-full max-w-[1280px] sm:w-[calc(100%-3rem)] sm:border-x sm:border-hairline lg:w-[calc(100%-8rem)]'
const meta = 'font-mono text-sm tracking-[0.08em] text-muted uppercase tabular-nums'
const control = 'inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 text-sm text-muted hover:text-primary focus-visible:outline-focus'
const ist = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
})

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return <motion.div aria-hidden="true" data-scroll-progress className="pointer-events-none fixed inset-x-0 top-0 z-40 h-px origin-left bg-primary" style={{ scaleX: scrollYProgress }} />
}

function KolkataClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-hairline px-5 py-4 font-mono text-sm tabular-nums sm:px-6">
      <span className="inline-flex items-center gap-2.5 text-muted"><span className="size-2 rounded-full bg-accent" aria-hidden="true" />Kolkata, IN</span>
      <span className="whitespace-nowrap"><time dateTime={now.toISOString()}>{ist.format(now)}</time> <span className="text-muted">IST</span></span>
    </div>
  )
}

function Portrait() {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="flex flex-col border-t border-hairline bg-elevated md:border-t-0 md:border-l">
      <div className="relative isolate grid min-h-64 flex-1 place-items-center overflow-hidden px-6 pt-12 pb-8 md:min-h-[320px]">
        <svg className="pointer-events-none absolute inset-0 size-full text-strong" width="100%" height="100%" aria-hidden="true">
          <defs>
            <pattern id="plate-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M24 0H0V24" fill="none" stroke="currentColor" strokeWidth="1" opacity=".48" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#plate-grid)" />
          <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeDasharray="4 6" />
          <line x1="0" y1="100%" x2="100%" y2="0" stroke="currentColor" strokeDasharray="4 6" />
          <line x1="50%" x2="50%" y1="0" y2="100%" stroke="currentColor" strokeDasharray="4 6" />
          <line x1="0" x2="100%" y1="50%" y2="50%" stroke="currentColor" strokeDasharray="4 6" />
          <circle cx="50%" cy="50%" r="106" fill="none" stroke="currentColor" />
          <circle cx="50%" cy="50%" r="132" fill="none" stroke="currentColor" strokeDasharray="2 6" />
        </svg>
        <div className={`${meta} absolute inset-x-5 top-4 flex justify-between gap-2 sm:inset-x-6`}><span>Fig. 01</span><span>Portrait plate</span></div>
        <div className="relative flex aspect-[6/5] w-full max-w-[245px] items-end justify-center border border-strong bg-canvas">
          <span aria-hidden="true" className="absolute -inset-px bg-[linear-gradient(var(--text-muted),var(--text-muted)),linear-gradient(var(--text-muted),var(--text-muted)),linear-gradient(var(--text-muted),var(--text-muted)),linear-gradient(var(--text-muted),var(--text-muted))] bg-size-[8px_1px] bg-position-[left_top,right_top,left_bottom,right_bottom] bg-no-repeat" />
          {failed ? (
            <span role="img" aria-label="Shreyas Guha Neogi monogram" className="self-center font-mono text-4xl tracking-tight">SGN</span>
          ) : (
            <img src="/avatar.png" alt="Pixel-art portrait of Shreyas Guha Neogi" width="683" height="515" className="h-full w-full object-contain object-bottom" onError={() => setFailed(true)} />
          )}
        </div>
        <span className={`${meta} absolute right-5 bottom-2 sm:right-6`}>22.57° N / 88.36° E</span>
      </div>
      <KolkataClock />
    </figure>
  )
}

function ProfileConsoleSlot({ active, select, openPalette, notes }: { active: ConsoleKey; select: (tab: ConsoleKey) => void; openPalette: () => void; notes: boolean }) {
  return (
    <section id="profile-console-slot" tabIndex={-1} aria-labelledby="console-heading" className="w-full border-t border-hairline">
      <div className={`${frame} grid gap-5 px-5 py-7 sm:px-8 md:grid-cols-[4fr_8fr] md:gap-8 lg:px-10`}>
        <header>
          <p className={meta}>01 / Developer profile</p>
          <h2 style={{ fontFamily: "\"Geist Mono\"" }} id="console-heading" className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">Profile console</h2>
          <p className="mt-3 max-w-[32ch] text-sm leading-relaxed text-muted">Four views of my work and background. Use the keycaps or open the command palette.</p>
          <button type="button" onClick={openPalette} aria-haspopup="dialog" aria-controls="command-palette" className={`${control} mt-2 font-mono`}>
            <Search size={16} strokeWidth={1.25} aria-hidden="true" /> <kbd className="border border-strong px-2 py-0.5">⌘ / Ctrl K</kbd>
            <span className="sr-only">Open command palette</span>
          </button>
          {notes && <CraftNote pin="console" />}
        </header>
        <ProfileConsole active={active} select={select} projects={projects} openPalette={openPalette} />
      </div>
    </section>
  )
}

function SelectedWork({ openProject }: { openProject: (project: Project) => void }) {
  return (
    <section id="work" aria-labelledby="work-heading" className="w-full border-t border-hairline">
      <div className={frame}>
        <header className="grid items-end gap-3 px-5 pt-8 pb-6 sm:px-8 md:grid-cols-[8fr_4fr] lg:px-10">
          <div>
            <p className={meta}>02 / Project index</p>
            <h2 style={{ fontFamily: "\"Geist Mono\"" }} id="work-heading" className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">Selected work</h2>
          </div>
          <p className={`${meta} md:text-right`}>{String(projects.length).padStart(2, '0')} entries</p>
        </header>
        <ol className="divide-y divide-hairline border-t border-hairline">
          {projects.map((project, index) => (
            <li key={project.id}>
              <button type="button" aria-labelledby={`work-title-${project.id}`} aria-haspopup="dialog" aria-controls="project-drawer" data-cursor="view" onClick={() => openProject(project)}
                className="grid min-h-22 w-full grid-cols-[1.5rem_minmax(0,1fr)_3rem_1rem] items-center gap-2 px-5 py-4 text-left hover:bg-hover focus-visible:-outline-offset-2 sm:grid-cols-[2rem_minmax(0,8fr)_minmax(0,4fr)_5.5rem_1.25rem] sm:gap-4 sm:px-8 lg:px-10">
                <span className={`${meta} self-start pt-1`} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span className="min-w-0">
                  <span id={`work-title-${project.id}`} className="block truncate text-lg font-medium tracking-tight sm:text-xl" title={project.title}>{project.title}</span>
                  <span className="mt-0.5 block max-w-[62ch] text-sm leading-relaxed text-muted">{project.detail}</span>
                  <span className="mt-1 block font-mono text-sm text-muted sm:hidden">{project.status}</span>
                </span>
                <span className="hidden min-w-0 sm:block">
                  <span className="block font-mono text-sm text-primary">{project.status}</span>
                  <span className="mt-1 block font-mono text-sm leading-relaxed text-muted">{project.stack.slice(0, 2).join(' · ')}</span>
                </span>
                <ProjectSchematic project={project} className="h-auto w-full text-muted" />
                <ArrowUpRight size={17} strokeWidth={1.25} className="justify-self-end" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="w-full border-t border-hairline">
      <div className={`${frame} grid md:grid-cols-[4fr_8fr]`}>
        <header className="px-5 py-7 sm:px-8 lg:px-10">
          <p className={meta}>03 / Background</p>
          <h2 id="experience-heading" className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">Experience</h2>
        </header>
        <ul className="divide-y divide-hairline border-t border-hairline md:border-t-0 md:border-l">
          {experience.map(({ title, role, note }) => (
            <li key={title} className="grid gap-1.5 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4 sm:px-8 lg:px-10">
              <div>
                <h3 className="font-medium">{title}</h3>
                <p className="mt-0.5 max-w-[62ch] text-sm text-muted">{role}</p>
              </div>
              <p className="font-mono text-sm text-muted tabular-nums">{note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Portfolio() {
  const [tab, selectTab] = useState<ConsoleKey>('q')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [project, setProject] = useState<Project | null>(null)
  const [notice, setNotice] = useState('')
  const [notes, toggleNotes] = useCraftNotes()
  const theme = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!notice) return
    const timeout = window.setTimeout(() => setNotice(''), 4500)
    return () => window.clearTimeout(timeout)
  }, [notice])

  function jump(id: string) {
    const element = document.getElementById(id)
    if (!element) return
    if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`)
    if (!element.hasAttribute('tabindex')) {
      element.tabIndex = -1
      element.addEventListener('blur', () => element.removeAttribute('tabindex'), { once: true })
    }
    element.scrollIntoView({ block: 'start' })
    element.focus({ preventScroll: true })
  }

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value)
      setNotice(`${label} copied.`)
    } catch {
      setNotice(`Clipboard unavailable. ${label}: ${value}`)
    }
  }

  const commands: PaletteCommand[] = [
    ...[
      ['Home', 'top'], ['Profile console', 'profile-console-slot'], ['Selected work', 'work'],
      ['Experience', 'experience'], ['Contact', 'contact'],
    ].map(([label, id]) => ({ label: `Jump to ${label}`, group: 'Navigate', run: () => jump(id) })),
    ...consoleTabs.map(({ key, label }) => ({ label: `Switch to ${label}`, group: 'Console', run: () => { selectTab(key); jump('profile-console-slot') } })),
    { label: 'Toggle theme', group: 'Display', run: () => theme.current?.click() },
    { label: 'Copy GitHub handle', group: 'Clipboard', run: () => { void copy(githubHandle, 'GitHub handle') } },
    { label: 'Copy email', group: 'Clipboard', run: () => { if (contact.email) void copy(contact.email, 'Email'); else setNotice('No public email listed. Use LinkedIn to get in touch.') } },
    ...projects.map((entry) => ({ label: `Open ${entry.title}`, group: 'Project', run: () => setProject(entry) })),
  ]

  return (
    <LenisProvider paused={!!project || paletteOpen}>
      <div id="top" className="min-h-screen overflow-x-clip bg-canvas">
        <ScrollProgress />
        {!project && !paletteOpen && <ReactiveCursor />}
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-canvas focus:p-3">Skip to content</a>
        <header className="w-full border-b border-hairline">
          <div className={`${frame} flex min-h-15 items-stretch justify-between gap-2 pl-5 sm:pl-8 lg:pl-10`}>
            <a href="#top" className={`${control} gap-3 font-mono font-medium tracking-[0.06em] text-primary`} aria-label="Shreyas Guha Neogi, back to top">
              <span className="grid size-8 place-items-center border border-strong" aria-hidden="true">S</span>
              <span className="hidden sm:inline">SGN / PORTFOLIO</span>
            </a>
            <nav aria-label="Main navigation" className="flex items-stretch gap-2 sm:gap-5">
              <a href="#work" className={`${control} px-1`}>Work</a>
              <a href="#experience" className={`${control} px-1`}>Experience</a>
              <button type="button" aria-label="Open command palette" aria-haspopup="dialog" aria-controls="command-palette" aria-keyshortcuts="Meta+K Control+K" onClick={() => setPaletteOpen(true)} className={control}><Search size={17} strokeWidth={1.25} aria-hidden="true" /></button>
              <ThemeToggle buttonRef={theme} />
            </nav>
          </div>
        </header>
        <main id="content" tabIndex={-1}>
          <section aria-labelledby="hero-heading" className={`${frame} grid md:grid-cols-[7fr_5fr]`}>
            <div className="flex flex-col justify-center px-5 pt-10 pb-6 sm:px-8 md:pt-12 md:pb-8 lg:px-10">
              <p className={meta}>Index / Personal portfolio</p>
              <h1 style={{ fontFamily: "\"Zen Kurenaido\"" }} id="hero-heading" className="mt-5 text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] font-medium tracking-[-0.035em] text-left">Shreyas<br />Guha Neogi</h1>
              <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-muted sm:text-lg">
                I build web systems and tools for developers. I study Computer Science &amp; Engineering at NSEC (MAKAUT), class of 2029, and represent C0DE — Developers Community.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-4 border-t border-hairline pt-1 sm:gap-x-5">
                {socials.map(({ label, href }) => (
                  <a key={label} href={href} className={control}>{label}<ArrowUpRight size={14} strokeWidth={1.25} aria-hidden="true" /></a>
                ))}
                <a href="#contact" className={control}><Mail size={15} strokeWidth={1.25} aria-hidden="true" />Contact</a>
              </div>
              {notes && <CraftNote pin="portrait" />}
            </div>
            <Portrait />
          </section>
          <ProfileConsoleSlot active={tab} select={selectTab} openPalette={() => setPaletteOpen(true)} notes={notes} />
          <SelectedWork openProject={setProject} />
          <Experience />
        </main>
        <footer className="w-full border-t border-hairline pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
          <div id="playgroundSlot" className="w-full border-b border-hairline">
            <div className={frame}><PlaygroundStrip notes={notes} /></div>
          </div>
          <div id="contact" className={`${frame} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-3 sm:px-8 lg:px-10`}>
            <p className="font-mono text-sm text-muted">© {new Date().getFullYear()} Shreyas Guha Neogi</p>
            <div className="flex flex-wrap gap-x-5">
              <a href={linkedin} className={control}>Message on LinkedIn <ArrowUpRight size={14} strokeWidth={1.25} aria-hidden="true" /></a>
              <a href="#top" className={control}>Back to top <ArrowUp size={14} strokeWidth={1.25} aria-hidden="true" /></a>
            </div>
          </div>
        </footer>
        <FloatingDock openPalette={() => setPaletteOpen(true)} notes={notes} toggleNotes={toggleNotes} />
        <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} commands={commands} blocked={!!project} />
        <ProjectDrawer project={project} onClose={() => setProject(null)} />
        <div role="status" className="pointer-events-none fixed inset-x-4 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-50 flex justify-center">
          {notice && <p className="border border-strong bg-elevated px-4 py-3 text-sm text-primary wrap-anywhere">{notice}</p>}
        </div>
      </div>
    </LenisProvider>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
      <Portfolio />
    </MotionConfig>
  )
}
