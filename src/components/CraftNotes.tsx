import { useState } from 'react'
import { Pin } from 'lucide-react'

const key = 'sgn-craft-notes'
const notes = {
  portrait: ['01', 'Portrait plate', 'The registration grid frames the portrait. It stops at the edge of the plate so it never crosses the body copy.'],
  console: ['02', 'Keyed views', 'The same four keys work across the console. The shortcut switch lets you turn the letter keys off.'],
  playground: ['03', 'Bounded movement', 'Artifacts move inside this tray only. The rest of the page stays still.'],
}

export function useCraftNotes() {
  const [visible, setVisible] = useState(() => {
    try { return localStorage.getItem(key) === 'on' } catch { return false }
  })
  function toggle() {
    const next = !visible
    setVisible(next)
    try { localStorage.setItem(key, next ? 'on' : 'off') } catch { /* Remains usable without storage. */ }
  }
  return [visible, toggle] as const
}

export function CraftNote({ pin }: { pin: keyof typeof notes }) {
  const [index, title, description] = notes[pin]
  return (
    <aside data-craft-note={pin} aria-label={`Craft note: ${title}`} className="mt-3 max-w-[36ch] border-l border-strong pl-3 text-sm leading-relaxed text-muted">
      <p className="flex items-center gap-2 font-mono tabular-nums text-primary">
        <Pin size={14} strokeWidth={1.25} aria-hidden="true" /> {index} / {title}
      </p>
      <p className="mt-1">{description}</p>
    </aside>
  )
}
