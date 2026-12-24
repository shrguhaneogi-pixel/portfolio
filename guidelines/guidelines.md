# Design System — Shreyas Guha Neogi (https://github.com/shrguhaneogi-pixel)

## Art Direction
Quiet architectural monograph hiding tactile developer instruments. Restraint, typographic tension, and negative space lead; interaction rewards exploration without visual noise.

## Styling & Motion Stack
- Tailwind CSS v4 (CSS-first): use `@import "tailwindcss";` and `@theme inline` to map utilities to runtime CSS variables. Do not create `tailwind.config.js` or use Tailwind v3 `@tailwind` directives.
- Animation: use `motion` (`import { motion } from "motion/react"`). Do not install `framer-motion` alongside `motion`. Wrap the app root in `<MotionConfig reducedMotion="user">`.
- Icons: `lucide-react` with `strokeWidth={1.25}` on standard UI icons; bespoke inline monochrome SVGs (`currentColor`, `1px` strokes) for project schematics.

## Palette & Surfaces (CSS Variables Only)
Never write raw hex values in JSX or fall back to default `bg-zinc-*` / `text-gray-*` / `border-gray-*` utilities.
- **Dark (default):** `--bg-canvas: #0B0B0C`, `--bg-elevated: #111113`, `--bg-hover: #18181B`, `--border-hairline: rgba(255,255,255,0.08)`, `--border-strong: rgba(255,255,255,0.16)`, `--text-primary: #F3F3F1`, `--text-muted: #8E8E93`, `--accent: #3DA672`, `--focus-ring: rgba(243,243,241,0.55)`.
- **Light:** `--bg-canvas: #F5F4F0`, `--bg-elevated: #ECEAE4`, `--bg-hover: #E3E0D8`, `--border-hairline: rgba(11,11,12,0.09)`, `--border-strong: rgba(11,11,12,0.18)`, `--text-primary: #111112`, `--text-muted: #5A5A60`, `--accent: #23784E`, `--focus-ring: rgba(17,17,18,0.45)`.
- **Accent discipline:** Use `--accent` strictly for live status dots and active terminal cursors. No purple/blue glows, neon borders, or gradient headline text.
- **Scoped Glassmorphism (floating chrome only):**
  - Dark: `--glass-bg: rgba(17,17,19,0.72)`, `--glass-border: rgba(255,255,255,0.08)`, `--glass-highlight: inset 0 1px 0 rgba(255,255,255,0.12)`.
  - Light: `--glass-bg: rgba(245,244,240,0.72)`, `--glass-border: rgba(11,11,12,0.08)`, `--glass-highlight: inset 0 1px 0 rgba(255,255,255,0.75)`.
  - Apply `backdrop-blur-xl` + these tokens ONLY to bottom dock, command palette, tooltips, and slide-over drawers. Primary bands remain flat and opaque.

## Typography & Layout
- Pair **Geist** (UI/display) with **Geist Mono** (indices, timestamps, code meta). Do not use Inter, Roboto, or Arial.
- Fluid H1: `clamp(2.25rem, 4.5vw, 4rem)`, weight `500`, tracking `-0.035em`, line-height `1.02`. Cap prose at `62ch`. Use `tabular-nums` on clocks, metrics, and indices.
- Full-bleed horizontal rules (`w-full border-t border-hairline`) frame an inner `max-w-[1280px]` asymmetric grid (`7/5` and `8/4` splits). Separate sibling entries with hairline dividers and whitespace instead of rounded card boxes.
- Use `overflow-x: clip` (not `hidden`) on the root shell so sticky elements stay intact.

## Motion, Tactile & Brand Rules
- Default easing: `[0.22, 1, 0.36, 1]`; damped springs: `stiffness: 320, damping: 32`.
- Component animations must use `transform` and `opacity` only. **Sole exception:** the coordinate-origin circular `clip-path` theme switch on `::view-transition-new(root)`.
- Confine draggable artifacts to a single bounded strip outside Hero prose. Apply `touch-action: none` only on active pointer-fine draggable nodes; disable dragging below `768px` so mobile scroll stays native.
- No Apple logos, macOS traffic-light dots, or generic SaaS hero badges.

## Copy, States & Accessibility
- Write concise, direct engineering prose. Ban AI clichés ("passionate", "seamless", "elevate", "next-gen", "crafting digital experiences").
- Use semantic `<button>`/`<a>`, visible `--focus-ring` focus states, `aria-label` on icon-only controls, WCAG AA contrast in both themes, and loading/empty/fallback UI states.
- Verify zero horizontal overflow or scroll hijacking at `390px`, `768px`, and `1440px`.
