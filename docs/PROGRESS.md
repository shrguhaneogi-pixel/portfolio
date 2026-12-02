# Progress

## 2026-12-02 · Phase 0 · Research and content verification

**Outcome.** The research and publication decisions are ready for owner review. The workspace started empty. A local Git repository was initialized on `main`. The owner supplied the exact location of the one-page résumé after the initial workspace search. It was inspected in place. The public résumé remains an owner decision.

| Deliverable | Result |
| --- | --- |
| [Content inventory](research/content-inventory.md) | Profile, six authored posts, one merged upstream PR, four featured projects and three conditional Lab entries. Includes dated source pointers, link results and recommended wording. |
| [Reference matrix](research/reference-matrix.md) | Nine references, seven rendered at both widths, two access barriers, and 26 indexed private evidence images. |
| Private source-verification manifest | 73 claim candidates with supporting source, status, date, limitations and publication eligibility. Stored in the ignored `private/` directory. |
| [Design system](../DESIGN.md) | Industrial editorial direction, token contrast, type scale, grid, component rules, motion, original mark brief and four-part interaction plan. |
| [Project instructions](../AGENTS.md) and [phase plan](PLAN.md) | Source precedence, future stack, local-only Git policy, implementation phases, acceptance criteria and owner decisions. |
| Git exclusions | The private directory and PDFs are ignored. Git tracks the research summaries, design direction and planning documents. |

### Evidence examined

- The résumé confirms B.Tech, Netaji Subhash Engineering College and 2025–2029 (expected). The requested LinkedIn URL reached an auth wall. GitHub’s live public API and owner listing both returned 28 repositories including forks. DEV’s public index returned six articles, and its profile displayed the named Completionist badge. [GitHub count](https://api.github.com/users/shrguhaneogi-pixel) · [DEV](https://dev.to/crimsoncodie09)
- Current Skardela source and an older public revision support two distinct case-study subjects. The older revision contains the WebGL2 Rubik’s Cube. Current main contains a CSS puzzle selector. Both Netlify destinations rendered different landing headings and declared the README host as canonical. [Historical cube](https://github.com/shrguhaneogi-pixel/skardela/tree/6830659ead18080d84eefb66a0c70bd3d21318fa/src/shared/rubiks-3d) · [Current source](https://github.com/shrguhaneogi-pixel/skardela/tree/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57)
- Signed-out GitHub/API requests returned 404 for ScopeShield and the DEV-linked Ánimas repository. ScopeShield’s article-listed host returned 404. The Ánimas demo led to Google sign-in. Its BM25 versus vector architecture, fixture count and evaluation count remain held. SlothSort’s local classification, review and execution paths and pytest files were inspected at a pinned revision. [ScopeShield article](https://dev.to/crimsoncodie09/scopeshield-the-open-source-scope-creep-detector-for-freelancers-32l6) · [Ánimas article](https://dev.to/crimsoncodie09/animas-mourning-the-dead-1hmn) · [SlothSort source](https://github.com/shrguhaneogi-pixel/SlothSort/tree/cc2596ad7b205fb433be303325f247a85137fd78)
- Checked GitHub release records, contributor/file histories, source, tests and signed-out landing pages for all three Lab candidates. The SkillChain demo intro also rendered. The inventory distinguishes the author of the judging prototype from the root engine history.
- Browser research used existing Chrome and Playwright at 1440 × 900 and touch-emulated 390 × 844. Keyboard activation of Andrew Reff’s bypass landed on the first case-study link. Fine Thought’s sidebar opened. Ranit’s initial 403 browser check cleared normally. The exact Behance gallery and Adobe Stock template remained inaccessible.

### Verification and boundary

The document audit passed for seven Markdown documents, 42 local link occurrences, 26 private captures and 38 distinct revision-pinned GitHub file or directory links. All 73 manifest rows contained the six required fields. The distribution was 45 VERIFIED, 10 PARTIAL, 9 UNVERIFIED and 9 CONFLICT. Some verified items still require a publication decision. Five Git ignore probes passed, including a PDF under a hypothetical public directory. The local Phase 0 commit can be located with `git log -1 -- docs/PROGRESS.md`.

Project suites were read as evidence. Successful public CI runs, where cited, are identified by revision in the inventory. Portfolio compilation, runtime tests, WCAG conformance, Lighthouse and field performance measurements are **UNVERIFIED**. Phase 0 added documentation and private research evidence only. Dependency installation, application scaffolding, publishing, pushing and deployment did not occur.

**Next owner gate.** Confirm the open decisions in [the plan](PLAN.md). On explicit Phase 1 instruction, establish the static foundation, type-safe content boundary, design tokens, licensed local fonts, accessible navigation and working verification commands.

## 2026-12-02 · Phase 1 · Static foundation

**Gate: READY.** Work started on clean `main` at `0c680184a15c8ce296f4803d67d3844ae5b5b066`. That commit contains seven documentation and ignore files. Implementation and tests are in `b675873f144a0bf78e549ea6b0beae026ea10b9c`. The follow-up local commit records the verification and owner decisions.

The five public pages and the custom 404 share a skip link, original SGN wordmark, responsive navigation and contact footer. The homepage preview pairs the name with a static axonometric drawing of the mark, one selected project and a dated GitHub count. The typed catalog supplies the work and writing indexes. Only the navigation uses an app-owned Client Component. Licensed fonts ship with the export. See the [runtime guide](../README.md) for the exact dependency versions, compatibility sources, directory map and package scripts.

### Verification

| Check | Actual result |
| --- | --- |
| `npm ci --strict-peer-deps --no-audit --no-fund` | Clean lockfile install succeeded on Node 24.19.0 and npm 11.17.0. |
| `npm run check` | Exit 0. Ran each of the following five commands against the final implementation in sequence. |
| `npm run typecheck` and `npm run lint` | App Router type generation and strict TypeScript passed. ESLint passed with zero warnings. |
| `npm run test:unit` | All four Vitest tests passed, covering publication selection, optional links, dated profile facts and navigation data. |
| `npm run build` | Static export produced Home, Work, About, Lab, Writing, the icon and custom 404. |
| `npm run test:e2e` | All 13 Playwright tests passed against the export on loopback. Windows, headless Chromium 159.0.8154.6, browser revision 1255, zero retries. The run used an installed browser cache and `PORTFOLIO_CAPTURE=1`. |
| Accessibility | Axe returned zero violations in the tested WCAG A/AA rule set on all five pages, the custom 404 and the expanded mobile menu. Verified the skip link, focus ring, Escape and focus restoration, contact anchor, reduced-motion styles and mobile navigation with JavaScript disabled. |
| Responsive layout | All five pages passed the overflow, header clipping and font-load checks at 360, 390, 768, 1024, 1440 and 1920 px. Opening the mobile menu preserved the main landmark’s vertical position. |
| Links and runtime | All five pages returned 200. Unknown and private paths returned 404. The browser recorded zero unexpected HTTP errors, console errors, page errors or external runtime requests across the five pages. Ten of eleven catalog destinations returned HTTP 200 to a signed-out request. LinkedIn returned 999 and remains an owner-supplied contact link only. |
| Source and export privacy | Original résumé, private manifest and all 26 reference-image fingerprints matched the pre-work checks. Git ignore and tracked-file checks passed. All 51 export files were scanned for private copies, research markers, local paths and common credential signatures. The three WOFF2 files and three OFL notices matched their public originals. The staged whitespace and credential-pattern checks passed. |

Representative private captures are `private/evidence/phase-1/home-390.png`, `home-768.png` and `home-1440.png` in the same directory. The desktop and tablet compositions use an editorial spread, while the phone stacks the identity drawing below the primary action. The dark text/paper pair measures 16.58:1, muted text/paper 6.18:1, steel/obsidian 6.34:1, and the green focus color/paper 6.68:1.

Browser inspection led to three corrections. The home link now includes its visible brand name in its accessible name. The tablet statistics card has more room for its label. Internal links open exported HTML directly after a trace showed speculative requests for four unavailable route-segment files. The test server also has a dedicated port so it can run alongside a manual preview.

### Publication boundary and next phase

The decision register in [the plan](PLAN.md) controls education, availability, Skardela’s live URL, the 28-repository snapshot, the LinkedIn destination and article-only mentions. The contribution collection is empty. A reviewed public résumé, production domain and further project or team credits still require owner input. Recheck dated facts before release.

Full WCAG conformance, assistive-technology and physical-device testing, Firefox/WebKit, Lighthouse, field Web Vitals and execution of the remote CI workflow are **UNVERIFIED**. Work and contact are available through the static shell. Phase 2, when authorized, will complete the editorial homepage and indexes and add evidence-backed Skardela and SlothSort case studies. All Phase 1 work remained local.
