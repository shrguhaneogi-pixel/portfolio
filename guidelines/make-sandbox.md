# Figma Make Sandbox Rules (Temporary)

Applies ONLY while prototyping inside Figma Make (React + Vite). Delete this file once migrated to Next.js 16.

- Do not import or use Next.js-only APIs (`next/link`, `next/image`, `next/font`, App Router `/api/*` routes, Server Components, `sitemap.ts`, `robots.txt`).
- Load `Geist` and `Geist Mono` via Google Fonts `<link>` in `index.html`.
- Fetch public GitHub stats client-side with a typed static JSON fallback for rate limits or offline previews; do not require `GITHUB_TOKEN`.
- If the sandbox pre-installs `framer-motion` instead of `motion`, keep imports consistent with whichever single package exists in `package.json`.
