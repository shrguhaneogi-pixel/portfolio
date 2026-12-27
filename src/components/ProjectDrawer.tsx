import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { Project } from '../data/projects'
import { githubHandle } from '../data/githubFallback'

export function ProjectSchematic({ project, className }: { project: Project; className?: string }) {
  return (
    <svg width="120" height="68" viewBox="0 0 120 68" className={className} fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      {project.schematic.map((path) => <path key={path} d={path} vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}

export default function ProjectDrawer({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => {
    const element = dialog.current
    if (project && element && !element.open) {
      element.showModal()
      element.scrollTop = 0
      closeButton.current?.focus()
    } else if (!project && element?.open) element.close()
  }, [project])

  const label = 'font-mono text-sm tracking-wider text-muted uppercase'
  const link = 'inline-flex min-h-11 items-center gap-2 border border-strong px-3 text-sm hover:bg-hover'
  return (
    <dialog ref={dialog} id="project-drawer" data-drawer data-lenis-prevent aria-labelledby="project-drawer-title"
      className="glass-surface fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-xl overflow-y-auto overscroll-contain scroll-pt-14 text-primary backdrop:bg-canvas/75 motion-safe:open:animate-[drawer-enter_240ms_cubic-bezier(0.22,1,0.36,1)]"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const rect = event.currentTarget.getBoundingClientRect()
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) onClose()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') { event.preventDefault(); onClose(); return }
        if (event.key !== 'Tab') return
        const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('button, a[href]'))
        const first = controls[0]
        const last = controls.at(-1)
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
      }}>
      {project && <article className="min-h-full">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-hairline bg-elevated px-4 sm:px-6">
          <span className={label}>Case study / {project.category}</span>
          <button ref={closeButton} type="button" onClick={onClose} aria-label="Close case study" className="grid size-11 shrink-0 place-items-center hover:bg-hover"><X size={20} strokeWidth={1.25} aria-hidden="true" /></button>
        </header>
        <div className="space-y-6 px-4 py-6 sm:px-6">
          <div>
            <p className={label}>{project.status}</p>
            <h2 id="project-drawer-title" className="mt-2 text-4xl font-medium tracking-tight wrap-anywhere sm:text-5xl">{project.title}</h2>
            <p className="mt-2 max-w-[62ch] text-base text-muted">{project.detail}</p>
            <p className="mt-3 font-mono text-sm">{project.role}</p>
          </div>
          <div className="grid min-h-36 place-items-center border border-hairline bg-[radial-gradient(circle,var(--border-strong)_1px,transparent_1px)] bg-size-[16px_16px] text-muted">
            <ProjectSchematic project={project} className="h-auto w-44" />
          </div>
          <section><h3 className={label}>01 / Problem</h3><p className="mt-2 max-w-[62ch] text-sm leading-relaxed">{project.problem}</p></section>
          <section>
            <h3 className={label}>02 / Architecture</h3>
            <dl className="mt-2 divide-y divide-hairline border-y border-hairline">
              {project.architecture.map(({ name, detail }) => <div key={name} className="grid gap-1 py-3 sm:grid-cols-[7rem_1fr]"><dt className="font-mono text-sm">{name}</dt><dd className="max-w-[62ch] text-sm leading-relaxed text-muted">{detail}</dd></div>)}
            </dl>
          </section>
          <section><h3 className={label}>03 / Stack</h3><p className="mt-2 font-mono text-sm wrap-anywhere">{project.stack.join(' · ')}</p></section>
          <div className="flex flex-wrap gap-2 border-t border-hairline pt-4">
            {project.repo && <a className={link} href={`https://github.com/${githubHandle}/${project.repo}`} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={16} strokeWidth={1.25} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
            {project.live && <a className={link} href={project.live} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={16} strokeWidth={1.25} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
            {!project.repo && !project.live && <p className="text-sm text-muted">No public repository or demo is listed.</p>}
          </div>
        </div>
      </article>}
    </dialog>
  )
}
