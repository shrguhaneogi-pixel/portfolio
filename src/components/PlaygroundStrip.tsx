import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, RefObject } from 'react'
import { animate, motion, useDragControls, useMotionValue } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { CraftNote } from './CraftNotes'

const spring = { type: 'spring', stiffness: 320, damping: 32 } as const
const query = '(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const tokens = [
  { title: 'Linux terminal', code: 'TTY / 01', art: <><rect x="3" y="5" width="42" height="26" /><path d="m10 12 6 6-6 6m11 0h11M3 35h42" /></> },
  { title: 'C0DE stamp', code: 'DEV / 02', art: <><path d="M3 6h42v24H3zm3 3h36v18H6zM1 6V3h5m41 3V3h-5M1 30v3h5m41-3v3h-5" /><path d="m16 13-5 5 5 5m10-11-4 12m10-11 5 5-5 5" /></> },
  { title: 'Matrix glyph', code: 'GLY / 03', art: <><path d="M5 7h8v8H5zm13 0h8v8h-8zm13 0h8v8h-8zM5 20h8v8H5zm13 0h8v8h-8zm13 0h8v8h-8z" /><path d="M8 10v2m13-2h2v2h-2zm13 0v2M8 23h2v2H8zm13 0v2" /><path d="M34 24h3" className="stroke-accent" /></> },
  { title: 'Kolkata CCU', code: '22.57° N', art: <><circle cx="24" cy="18" r="12" /><circle cx="24" cy="18" r="5" /><path d="M24 2v9m0 14v9M8 18h9m14 0h9M4 6h5M4 30h5M39 6h5m-5 24h5" /></> },
]

function Artifact({ token, tray, enabled, reset }: { token: typeof tokens[number]; tray: RefObject<HTMLDivElement | null>; enabled: boolean; reset: number }) {
  const node = useRef<HTMLDivElement>(null)
  const controls = useDragControls()
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  useEffect(() => {
    if (!reset) return
    controls.cancel()
    const horizontal = animate(x, 0, spring)
    const vertical = animate(y, 0, spring)
    return () => { horizontal.stop(); vertical.stop() }
  }, [reset, x, y, controls])

  function nudge(event: KeyboardEvent) {
    const delta = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[event.key]
    if (!enabled || !delta || !node.current || !tray.current) return
    event.preventDefault()
    const parent = tray.current.getBoundingClientRect()
    const rect = node.current.getBoundingClientRect()
    const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
    x.set(x.get() + clamp(delta[0], parent.left - rect.left, parent.right - rect.right))
    y.set(y.get() + clamp(delta[1], parent.top - rect.top, parent.bottom - rect.bottom))
  }
  return (
    <motion.div ref={node} drag={enabled} dragControls={controls} dragListener={false} dragConstraints={tray} dragElastic={0}
      dragTransition={{ bounceStiffness: 320, bounceDamping: 32, power: 0.12 }} style={{ x, y }}
      onPointerDown={(event) => { if (enabled && event.pointerType !== 'touch' && event.button === 0) controls.start(event) }}
      onKeyDown={nudge} tabIndex={enabled ? 0 : undefined} aria-label={enabled ? `${token.title}, use arrow keys to move` : undefined}
      data-cursor={enabled ? 'drag' : undefined} data-artifact={token.code}
      whileDrag={{ zIndex: 2, scale: 1.025 }} transition={spring}
      className={`relative flex min-h-25 min-w-0 flex-col items-center justify-center gap-1 border border-strong bg-elevated px-2 py-2 text-center font-mono text-sm shadow-[0_3px_0_var(--border-strong)] ${enabled ? 'cursor-grab touch-none select-none active:cursor-grabbing' : ''}`}>
      <svg width="48" height="36" viewBox="0 0 48 36" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">{token.art}</svg>
      <span>{token.title}</span><span className="text-xs tracking-wider text-muted tabular-nums">{token.code}</span>
    </motion.div>
  )
}

export default function PlaygroundStrip({ notes }: { notes: boolean }) {
  const tray = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(() => matchMedia(query).matches)
  const [reset, setReset] = useState(0)
  useEffect(() => {
    const media = matchMedia(query)
    const change = () => { setEnabled(media.matches); setReset(0) }
    media.addEventListener('change', change)
    return () => media.removeEventListener('change', change)
  }, [])
  return (
    <section aria-labelledby="playground-heading" className="grid gap-4 px-5 py-7 sm:px-8 md:grid-cols-[4fr_8fr] md:gap-8 lg:px-10">
      <header>
        <p className="font-mono text-sm tracking-wider text-muted uppercase tabular-nums">04 / Field objects</p>
        <h2 id="playground-heading" className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">Playground</h2>
        <p className="mt-2 text-sm text-muted">{enabled ? 'Drag an artifact, or focus it and use the arrow keys.' : 'Four artifacts from my desk and workspace.'}</p>
        {notes && <CraftNote pin="playground" />}
      </header>
      <div className="min-w-0 border border-hairline">
        <div className="flex min-h-11 items-center justify-between gap-2 border-b border-hairline px-3 font-mono text-sm text-muted sm:px-4">
          <span className="uppercase tracking-wider">Artifact tray</span>
          {enabled ? <button type="button" onClick={() => setReset((value) => value + 1)} className="inline-flex min-h-11 items-center gap-2 px-1 hover:text-primary"><RotateCcw size={15} strokeWidth={1.25} aria-hidden="true" />Reset</button> : <span>04 objects</span>}
        </div>
        <div ref={tray} data-artifact-tray className="isolate grid grid-cols-2 items-center gap-3 overflow-clip bg-[radial-gradient(circle,var(--border-strong)_1px,transparent_1px)] bg-size-[16px_16px] p-4 md:min-h-48 md:grid-cols-4 md:gap-2 lg:gap-4 lg:p-6">
          {tokens.map((token) => <Artifact key={`${token.code}-${enabled}`} token={token} tray={tray} enabled={enabled} reset={reset} />)}
        </div>
      </div>
    </section>
  )
}
