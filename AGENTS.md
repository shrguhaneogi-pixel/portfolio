# Repository Instructions

## Design Source of Truth
Read `guidelines/Guidelines.md` before modifying UI, CSS tokens, typography, motion, or copy. Do not duplicate its rules here.

## Stage Boundary
- While on branch `redesign/v2-make` (Vite prototype for Figma Make), follow `guidelines/make-sandbox.md`.
- Once migrated to Next.js 16 App Router on `main`, ignore and remove `guidelines/make-sandbox.md`; use `next/font/google` for `Geist` and `Geist_Mono`, Server Components where static, and `src/app/api/github/route.ts` for ISR GitHub telemetry.

## Workflow & Checks
- Preserve `archive/v1-portfolio`; never run `git push --force` or commit `.env*` / `~/.grok/`.
- Run `npm run build` and `npx tsc --noEmit` from repo root after structural changes.
- Verify zero hex colors in JSX and confirm both light (`#F5F4F0`) and dark (`#0B0B0C`) modes maintain readable contrast before committing.
