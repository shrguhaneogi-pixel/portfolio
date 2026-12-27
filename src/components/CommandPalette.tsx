import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'

export type PaletteCommand = { label: string; group: string; run: () => void }

export default function CommandPalette({ open, setOpen, commands, blocked }: { open: boolean; setOpen: (value: boolean) => void; commands: PaletteCommand[]; blocked: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const results = commands.filter(({ label, group }) => `${label} ${group}`.toLowerCase().includes(query.trim().toLowerCase()))
  const selected = Math.min(active, results.length - 1)

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) {
      setQuery('')
      setActive(0)
      element.showModal()
      input.current?.focus()
    } else if (!open && element.open) element.close()
  }, [open])

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k' || event.altKey || event.shiftKey || event.isComposing) return
      event.preventDefault()
      if (!event.repeat && !blocked) setOpen(!open)
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [open, setOpen, blocked])

  function close() {
    dialog.current?.close()
    setOpen(false)
  }

  function execute(command?: PaletteCommand) {
    if (!command) return
    close()
    command.run()
  }

  function navigate(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return
    if (event.key === 'Enter') {
      event.preventDefault()
      execute(results[selected])
    } else if (event.key === 'Escape') {
      event.preventDefault()
      close()
    } else if (results.length && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault()
      const next = (selected + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length
      setActive(next)
      document.getElementById(`command-option-${next}`)?.scrollIntoView({ block: 'nearest' })
    }
  }

  return (
    <dialog ref={dialog} id="command-palette" aria-labelledby="command-heading" data-lenis-prevent
      className="glass-surface fixed inset-x-0 top-[min(14dvh,7rem)] mx-auto w-[calc(100%-2rem)] max-w-xl max-h-[calc(100dvh-min(14dvh,7rem)-1rem)] overflow-y-auto overscroll-contain text-primary backdrop:bg-canvas/75"
      onCancel={(event) => { event.preventDefault(); close() }}
      onClick={(event) => { if (event.target === event.currentTarget) close() }}>
      <div>
        <header className="flex items-center justify-between border-b border-strong pl-4 pr-2">
          <h2 id="command-heading" className="font-mono text-sm uppercase tracking-wider">Command palette</h2>
          <button type="button" aria-label="Close command palette" onClick={close} className="grid size-11 place-items-center text-muted hover:bg-hover hover:text-primary"><X size={17} strokeWidth={1.25} aria-hidden="true" /></button>
        </header>
        <div className="flex min-h-14 items-center gap-3 border-b border-strong px-4">
          <Search size={18} strokeWidth={1.25} aria-hidden="true" />
          <input ref={input} role="combobox" aria-label="Search commands" aria-expanded={open} aria-controls="command-results" aria-autocomplete="list" aria-activedescendant={open && selected >= 0 ? `command-option-${selected}` : undefined}
            placeholder="Search commands…" value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); dialog.current?.querySelector('#command-results')?.scrollTo(0, 0) }} onKeyDown={navigate} className="min-h-11 min-w-0 flex-1 bg-transparent px-1 text-sm placeholder:text-muted" />
        </div>
        <div id="command-results" role="listbox" aria-label="Commands" className="max-h-[min(52dvh,23rem)] overflow-y-auto overscroll-contain p-2">
          {results.map((command, index) => (
            <div key={command.label} id={`command-option-${index}`} role="option" aria-selected={index === selected}
              onPointerMove={() => setActive(index)} onMouseDown={(event) => event.preventDefault()} onClick={() => execute(command)}
              className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 border px-2.5 text-sm ${index === selected ? 'border-strong bg-hover' : 'border-transparent'}`}>
              <span>{command.label}</span><span className="flex shrink-0 items-center gap-2 font-mono text-sm text-muted">{command.group}<ArrowUpRight size={14} strokeWidth={1.25} className="hidden sm:block" aria-hidden="true" /></span>
            </div>
          ))}
        </div>
        {!results.length && <p role="status" className="px-4 pb-4 text-sm text-muted">No matching commands.</p>}
        <p className="border-t border-strong px-4 py-3 font-mono text-sm text-muted"><kbd>↑↓</kbd> Navigate <span className="mx-1">·</span> <kbd>↵</kbd> Run <span className="mx-1">·</span> <kbd>Esc</kbd> Close</p>
      </div>
    </dialog>
  )
}
