import type { PointerEvent, ReactNode } from 'react'
import { motion, useSpring } from 'framer-motion'
import { Briefcase, FolderOpen, House, Pin, Search, Terminal } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'Home', target: '#top', Icon: House },
  { label: 'Console', target: '#profile-console-slot', Icon: Terminal },
  { label: 'Work', target: '#work', Icon: FolderOpen },
  { label: 'Experience', target: '#experience', Icon: Briefcase },
]
const spring = { stiffness: 320, damping: 32 }
const action = 'grid size-11 shrink-0 place-items-center rounded-full text-primary hover:bg-hover'

function DockItem({ children, label, edge }: { children: ReactNode; label?: string; edge?: 'start' | 'end' }) {
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)
  function move(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * 0.13)
    y.set((event.clientY - rect.top - rect.height / 2) * 0.13 - 1)
  }
  return (
    <div onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }} className="group relative">
      <motion.div style={{ x, y }} className="motion-reduce:transform-none!">{children}</motion.div>
      {label && <span aria-hidden="true" className={`glass-surface pointer-events-none absolute bottom-full mb-2 w-max rounded-sm px-2 py-1 font-mono text-sm text-primary opacity-0 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100 ${edge === 'start' ? 'left-0' : edge === 'end' ? 'right-0' : 'left-1/2 -translate-x-1/2'}`}>{label}</span>}
    </div>
  )
}

export default function FloatingDock({ openPalette, notes, toggleNotes }: { openPalette: () => void; notes: boolean; toggleNotes: () => void }) {
  return (
    <nav aria-label="Floating dock" className="glass-surface fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex -translate-x-1/2 items-center rounded-full p-1 sm:gap-1 sm:p-1.5">
      {links.map(({ label, target, Icon }, index) => <DockItem key={label} label={label} edge={index === 0 ? 'start' : undefined}>
        <a href={target} aria-label={label} className={action}><Icon size={19} strokeWidth={1.25} aria-hidden="true" /></a>
      </DockItem>)}
      <span aria-hidden="true" className="mx-0.5 h-5 w-px shrink-0 bg-strong sm:mx-1" />
      <DockItem><ThemeToggle dock /></DockItem>
      <DockItem label="Commands · ⌘/Ctrl K">
        <button type="button" aria-label="Open command palette" aria-haspopup="dialog" aria-controls="command-palette" aria-keyshortcuts="Meta+K Control+K" onClick={openPalette} className={action}>
          <Search size={19} strokeWidth={1.25} aria-hidden="true" />
        </button>
      </DockItem>
      <DockItem label="Craft notes" edge="end">
        <button type="button" aria-label="Craft notes" aria-pressed={notes} onClick={toggleNotes} className={`${action} ${notes ? 'border border-strong bg-hover' : ''}`}>
          <Pin size={19} strokeWidth={1.25} aria-hidden="true" />
        </button>
      </DockItem>
    </nav>
  )
}
