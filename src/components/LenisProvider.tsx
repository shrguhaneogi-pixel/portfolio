import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { cubicBezier } from 'framer-motion'
import Lenis from 'lenis'

const excluded = '[data-lenis-prevent], [data-drawer], dialog, [role="dialog"], [aria-modal="true"]'

export default function LenisProvider({ children, paused }: { children: ReactNode; paused: boolean }) {
  useEffect(() => {
    if (paused) return
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | undefined

    function sync() {
      lenis?.destroy()
      lenis = preference.matches ? undefined : new Lenis({
        autoRaf: true,
        smoothWheel: false,
        duration: 0.8,
        easing: cubicBezier(0.22, 1, 0.36, 1),
        prevent: (node) => Boolean(node.closest(excluded)),
      })
    }

    function followAnchor(event: MouseEvent) {
      if (!lenis || event.defaultPrevented || event.detail === 0 || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
      if (!link || link.target || link.hasAttribute('download') || link.closest(excluded) || link.hash.length < 2) return
      let id: string
      try { id = decodeURIComponent(link.hash.slice(1)) } catch { return }
      const target = document.getElementById(id)
      if (!target || target.closest(excluded)) return

      event.preventDefault()
      if (location.hash !== link.hash) history.pushState(null, '', link.hash)
      if (!target.hasAttribute('tabindex')) {
        target.tabIndex = -1
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
      }
      target.focus({ preventScroll: true })
      lenis.scrollTo(target)
    }

    sync()
    preference.addEventListener('change', sync)
    document.addEventListener('click', followAnchor)
    return () => {
      lenis?.destroy()
      preference.removeEventListener('change', sync)
      document.removeEventListener('click', followAnchor)
    }
  }, [paused])

  return children
}
