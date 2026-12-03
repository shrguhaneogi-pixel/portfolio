# Engineering Atelier

The static portfolio includes the homepage, Work, About, Lab, Writing and two revision-pinned case studies. The build validates public evidence and links. Internal navigation loads complete HTML documents.

## Run locally

Use Node **24.19.0** (24.x LTS) and npm **11.17.0**. From the repository root run `npm ci`. The lockfile pins the complete dependency tree. Install the matching local test browser once with `npx playwright install chromium`. The Linux workflow also installs Chromium’s OS dependencies.

| Command | Result |
| --- | --- |
| `npm run dev` | Next development server on localhost |
| `npm run typecheck` | Generate App Router types and run strict TypeScript |
| `npm run lint` | ESLint with a zero-warning budget |
| `npm run test:unit` | Vitest checks for publication eligibility, data and links |
| `npm run build` | Production static export in `out/` and public link verification |
| `npm run preview` | Serve the export on `127.0.0.1:4173` with the branded HTTP 404 |
| `npm run test:e2e` | Start an isolated static preview and exercise it with Playwright and axe. Build first. The default test port is 4187, configurable with `PORTFOLIO_TEST_PORT`. |
| `npm run check` | Typecheck, lint, unit tests, production build and browser tests in sequence |

For representative local screenshots, set the environment variable `PORTFOLIO_CAPTURE=1` for the browser tests. Home and both case studies are captured at 390, 768 and 1440 px under `private/evidence/phase-3/`. An installed Chrome channel can be selected with `PLAYWRIGHT_CHANNEL=chrome`.

## Versions and compatibility

Versions selected on 2 December 2026. Package engines and peer ranges were checked against the public npm registry. The final lock was resolved with strict peer dependencies.

| Layer | Exact versions and constraints |
| --- | --- |
| Runtime | Node 24.19.0, npm 11.17.0. The Node 24 LTS line is supported by Vercel. [Node releases](https://nodejs.org/en/about/previous-releases) · [Vercel Node versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) |
| Rendering | Next.js 16.4.6, React and React DOM 19.3.1. Next requires Node ≥20.9 and accepts React 19. Static export uses `output: "export"`. [Next installation](https://nextjs.org/docs/app/getting-started/installation) · [Static export](https://nextjs.org/docs/app/guides/static-exports) |
| Types and lint | TypeScript 6.0.3, ESLint 10.16.0, typescript-eslint 8.74.0, Next lint plugin 16.4.6 and React Hooks plugin 7.1.1. The TypeScript parser supports <6.1. The official Next plugin works directly in flat config, avoiding the full preset’s ESLint 9-only peer dependencies. [Next lint configuration](https://nextjs.org/docs/app/api-reference/config/eslint) · [TypeScript ESLint compatibility](https://typescript-eslint.io/users/dependency-versions) |
| Styles | Tailwind CSS and its PostCSS plugin 4.3.5, PostCSS 8.5.34. Source discovery is limited to app and component directories. [Tailwind integration](https://tailwindcss.com/docs/installation/framework-guides/nextjs) |
| Verification | Vitest 5.1.2, Playwright Test 1.65.2, axe Playwright adapter 4.14.1. Vitest supports Node 24. The axe adapter requires Node ≥22.12. [Vitest](https://vitest.dev/guide/) · [Playwright](https://playwright.dev/docs/intro) · [Accessibility testing](https://playwright.dev/docs/accessibility-testing) |
| Local preview | sirv 3.0.2 serves the built files with a small localhost-only entry point and an explicit 404 response. [sirv](https://github.com/lukeed/sirv/tree/main/packages/sirv) |

## Source layout

| Path | Responsibility |
| --- | --- |
| `src/app/` | Layout, page metadata, static routes, favicon and custom 404 |
| `src/components/` | Header, footer, navigation, typography helpers and original SGN mark |
| `src/content/` and `src/lib/` | Public types and approved values, publication selection and UTC-stable date formatting |
| `src/styles/` | Local font faces, semantic tokens, editorial grid, component styles and motion preferences |
| `public/fonts/` | Three self-hosted Latin WOFF2 files and their SIL OFL notices |
| `public/plates/` | Static original SVG drawings and locally served responsive WebP application captures. See [asset provenance](docs/ASSET_PROVENANCE.md). |
| `scripts/` and `tests/` | Static preview, unit tests and browser acceptance checks |
| `docs/` | Project plan, historical research and verification results |
| `private/` | Ignored local evidence. Kept outside app sources and static assets. |

Each internal link opens a complete exported HTML document. This keeps navigation independent of App Router segment prefetching on static hosts. The only client boundary owned by the app is the navigation, for active destinations and keyboard dismissal. The compact disclosure uses native HTML and remains operable without JavaScript. All identity geometry renders as static SVG. The GitHub statistic is a dated local value with a link to its source.

The fonts are Latin subsets from Fontsource **5.3.0**. Space Grotesk and Manrope use one normal variable file each. IBM Plex Mono uses the 400 normal cut. The font archives were checked against the npm SHA-512 integrity values. Keep the license files with the fonts. [Space Grotesk](https://fontsource.org/fonts/space-grotesk) · [Manrope](https://fontsource.org/fonts/manrope) · [IBM Plex Mono](https://fontsource.org/fonts/ibm-plex-mono)

To add public content, use the current owner decisions in [the plan](docs/PLAN.md) with the private verification record. Build from explicit typed public values. Omit controls for absent or withheld destinations. The original résumé stays private until the owner approves a separate public file. See [the progress log](docs/PROGRESS.md) for the verified Phase 1 scope.

## Static Vercel release

The production origin is recorded in the site metadata and in the [Phase 2.5 verification report](docs/PROGRESS.md). The project uses Vercel Hobby for this personal, non-commercial portfolio. Reconsider the plan if the site becomes commercial. [Vercel Hobby terms](https://vercel.com/docs/plans/hobby)

For a future authorized release, build and audit locally. In an isolated directory, copy only the audited export into `.vercel/output/static/` and copy `vercel.static.json` to `.vercel/output/config.json`. Verify the copied files by checksum. The routing config keeps directory URLs with trailing slashes and serves the branded 404 with HTTP 404 for missing paths.

Use the official CLI help for the installed version. Stage with `vercel deploy --prebuilt --prod --skip-domain --archive=tgz` targeting the existing Hobby project. Verify that candidate on its unique URL. Then use `vercel promote <verified-deployment-id>` to assign the production domain to the same deployment. Recheck the public hostname after promotion. [Vercel CLI deployment guide](https://vercel.com/docs/cli/deploying-from-cli)

On a later release, if the previous production deployment is eligible on Hobby, use `vercel rollback <previous-production-deployment-id>` and verify the alias and live routes. The initial release has no previous production deployment. If an eligible rollback is unavailable, stage a retained, audited export from a known-good revision and promote that verified candidate. [Instant rollback](https://vercel.com/docs/instant-rollback)
