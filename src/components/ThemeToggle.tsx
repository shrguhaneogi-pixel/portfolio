import { useSyncExternalStore } from 'react'
import type { MouseEvent, Ref } from 'react'
import { flushSync } from 'react-dom'
import { Moon, Sun } from 'lucide-react'

const themeEvent = 'sgn-theme-change'
function subscribe(notify: () => void) {
  window.addEventListener(themeEvent, notify)
  return () => window.removeEventListener(themeEvent, notify)
}
const isDark = () => document.documentElement.classList.contains('dark')

export default function ThemeToggle({ buttonRef, dock = false }: { buttonRef?: Ref<HTMLButtonElement>; dock?: boolean }) {
  const root = document.documentElement
  const dark = useSyncExternalStore(subscribe, isDark)
  const Icon = dark ? Sun : Moon
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme'

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (root.classList.contains('theme-reveal')) return
    const next = !root.classList.contains('dark')
    function apply() {
      root.classList.toggle('dark', next)
      window.dispatchEvent(new Event(themeEvent))
      try { localStorage.setItem('sgn-theme', next ? 'dark' : 'light') } catch { /* Session state still works. */ }
    }

    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply()

    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.detail ? event.clientX : rect.left + rect.width / 2
    const y = event.detail ? event.clientY : rect.top + rect.height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    root.classList.add('theme-reveal')
    const transition = document.startViewTransition(() => flushSync(apply))
    void transition.ready.then(() => {
      root.animate({
        clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
      }, { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' })
    }).catch(() => {})
    const finish = () => {
      root.classList.remove('theme-reveal')
    }
    void transition.finished.then(finish, finish)
  }

  return (
    <div className="group relative flex">
      <button ref={buttonRef} type="button" className={`inline-flex min-h-11 min-w-11 items-center justify-center hover:bg-hover hover:text-primary ${dock ? 'rounded-full text-primary' : 'border-l border-hairline text-muted'}`} onClick={toggle} aria-label="Dark theme" aria-pressed={dark}>
        <Icon size={dock ? 19 : 17} strokeWidth={1.25} aria-hidden="true" />
      </button>
      <span aria-hidden="true" className={`glass-surface pointer-events-none absolute z-10 w-max px-3 py-2 font-mono text-sm text-primary opacity-0 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100 ${dock ? 'right-0 bottom-full mb-2 rounded-sm' : 'top-full right-2 mt-2'}`}>{label}</span>
    </div>
  )
}
