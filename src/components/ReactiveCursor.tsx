import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const spring = { stiffness: 320, damping: 32 }
const interactive = 'a[href], button:not([disabled]), [role="button"]'
const excluded = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"], [data-cursor="off"]'
type Mode = 'hidden' | 'plain' | 'magnetic' | 'view' | 'drag'

export default function ReactiveCursor() {
  const [mode, setMode] = useState<Mode>('hidden')
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const dotX = useSpring(x, spring)
  const dotY = useSpring(y, spring)
  const ringX = useSpring(0, spring)
  const ringY = useSpring(0, spring)

  useEffect(() => {
    const eligible = matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let visible = false
    const hide = () => { visible = false; setMode('hidden') }
    const move = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null
      if (!eligible.matches || event.pointerType !== 'mouse' || !target || target.closest(excluded)) return hide()

      const hint = target.closest('[data-cursor]')?.getAttribute('data-cursor')
      const control = target.closest(interactive)
      const rect = control && !hint ? control.getBoundingClientRect() : undefined
      const { clientX, clientY } = event
      const pull = (delta: number) => Math.max(-9, Math.min(9, delta * 0.28))
      const nextX = clientX + (rect ? pull(rect.left + rect.width / 2 - clientX) : 0)
      const nextY = clientY + (rect ? pull(rect.top + rect.height / 2 - clientY) : 0)
      x.set(clientX)
      y.set(clientY)
      if (visible) {
        ringX.set(nextX)
        ringY.set(nextY)
      } else {
        dotX.jump(clientX)
        dotY.jump(clientY)
        ringX.jump(nextX)
        ringY.jump(nextY)
      }
      visible = true
      setMode(hint === 'view' || hint === 'drag' ? hint : control ? 'magnetic' : 'plain')
    }
    const exit = (event: PointerEvent) => { if (!event.relatedTarget) hide() }
    const nonMouse = (event: PointerEvent) => { if (event.pointerType !== 'mouse') hide() }
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerdown', nonMouse, { passive: true })
    document.addEventListener('pointerout', exit)
    document.addEventListener('keydown', hide)
    window.addEventListener('blur', hide)
    window.addEventListener('scroll', hide, true)
    eligible.addEventListener('change', hide)
    return () => {
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerdown', nonMouse)
      document.removeEventListener('pointerout', exit)
      document.removeEventListener('keydown', hide)
      window.removeEventListener('blur', hide)
      window.removeEventListener('scroll', hide, true)
      eligible.removeEventListener('change', hide)
    }
  }, [x, y, dotX, dotY, ringX, ringY])

  const label = mode === 'view' ? 'VIEW' : mode === 'drag' ? 'DRAG' : null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden md:block motion-reduce:hidden">
      <motion.div initial={false} className="absolute top-0 left-0" style={{ x: dotX, y: dotY }} animate={{ opacity: mode === 'hidden' || label ? 0 : 1 }} transition={{ duration: mode === 'hidden' ? 0 : 0.16 }}>
        <div className="size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
      </motion.div>
      <motion.div initial={false} className="absolute top-0 left-0" style={{ x: ringX, y: ringY }} animate={{ opacity: mode === 'hidden' ? 0 : 1 }} transition={{ duration: mode === 'hidden' ? 0 : 0.16 }}>
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div className="grid size-7 place-items-center rounded-full border border-muted" animate={{ scale: mode === 'magnetic' ? 1.35 : label ? 0.4 : 1, opacity: label ? 0 : 1 }} transition={{ type: 'spring', ...spring }} />
        </div>
        {label && <motion.span initial={{ opacity: 0, scale: 0.86 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', ...spring }} className="absolute top-3 left-3 rounded-full bg-primary px-2.5 py-1 font-mono text-xs font-medium tracking-wider text-canvas">{label}</motion.span>}
      </motion.div>
    </div>
  )
}
