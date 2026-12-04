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


## 2026-12-02 · Phase 2 · Static portfolio and case studies

Work began on clean main at 0f54c08. The dependency lock and licensed fonts are unchanged. The seven pages now include two statically generated case studies. The custom 404 shares the same navigation. An explicit list of released studies drives the Work index, homepage and static route generation. The build checks claim evidence and inspects external anchors in the exported HTML. The site fetches its public content at build time from checked-in files.

### Sources and publication decisions

| Subject | Inspected evidence and publication scope |
| --- | --- |
| Skardela | Cloned public history. Read the README, source layout, daily selection, rotation implementation, keyboard controls and selector tests at c95a11668cd6f8fb023a2f41e58fac4d2b51fd57. The current feature is a six-face CSS puzzle selector. The public Netlify site record’s published commit matched that SHA and the live page identified itself as Skardela. [Deployment metadata](https://api.netlify.com/api/v1/sites/skardelame.netlify.app) |
| Historical cube | At 6830659ead18080d84eefb66a0c70bd3d21318fa, the November 5 source separates raycast picking, rendering and spring state. The earlier d47de86fbc1fbf5587fb7800f6074e12a780311a commit attributes the cube interface and its implementation to Shreyas. The Lab lists this historical experiment with his role. |
| SlothSort | Cloned public history. Read README, classifier, planner, executor and executor tests at cc2596ad7b205fb433be303325f247a85137fd78. Commit 9a286c4b2514d53d1144e40cb72467396ff425e3 adds the executor, UI integration and tests. The case links the local setup. Both studies describe the upstream test files that were inspected. |
| Public profile and count | Profile, education, availability, contact and editorial positioning follow the Phase 1 decision register and accepted inventory. Both the [public account API](https://api.github.com/users/shrguhaneogi-pixel) and its [owner listing](https://api.github.com/users/shrguhaneogi-pixel/repos?type=owner&per_page=100) returned 27 repositories including forks on the build date. This supersedes the earlier observation of 28 on the same date. |
| Writing | All six fetched DEV pages supplied matching headline, author and publication date in their structured metadata and the [author index](https://dev.to/api/articles?username=crimsoncodie09&per_page=100). Display titles retain the original wording with trailing Markdown removed. |
| Home and About | GitHub and the owner’s profile decisions support the credibility strip. The engineering philosophy is owner-supplied copy. The applied AI and reliability examples refer to SlothSort’s classifier and executor. Interactive web refers to the Skardela selector tests. The two opening figures are original, labeled process diagrams with source links. |

### External link check

Signed-out GET requests on 2 December 2026. LinkedIn’s 999 response is an access restriction. Its URL is retained under the explicit owner contact decision. Source links below point to the files, commits or published pages inspected.

| Destination | HTTP |
| --- | --- |
| [GitHub profile](https://github.com/shrguhaneogi-pixel) | 200 |
| [DEV profile](https://dev.to/crimsoncodie09) | 200 |
| [LinkedIn profile](https://www.linkedin.com/in/shreyasgn) | 999 |
| [GitHub repository listing](https://github.com/shrguhaneogi-pixel?tab=repositories) | 200 |
| [Current face selection](https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/src/app/pages/home/useCubeRotation.ts) | 200 |
| [Keyboard controls](https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/src/app/pages/home/SculptureControls.tsx) | 200 |
| [Daily selection](https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/src/app/daily.ts) | 200 |
| [Selector tests](https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/src/app/pages/home/PuzzleSculpture.test.tsx) | 200 |
| [Cube contribution](https://github.com/shrguhaneogi-pixel/skardela/commit/d47de86fbc1fbf5587fb7800f6074e12a780311a) | 200 |
| [Historical cube](https://github.com/shrguhaneogi-pixel/skardela/tree/6830659ead18080d84eefb66a0c70bd3d21318fa/src/shared/rubiks-3d) | 200 |
| [Skardela revision](https://github.com/shrguhaneogi-pixel/skardela/tree/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57) | 200 |
| [Destination planning](https://github.com/shrguhaneogi-pixel/SlothSort/blob/cc2596ad7b205fb433be303325f247a85137fd78/slothsort/planner.py) | 200 |
| [Move execution](https://github.com/shrguhaneogi-pixel/SlothSort/blob/cc2596ad7b205fb433be303325f247a85137fd78/slothsort/executor.py) | 200 |
| [Classification prompt](https://github.com/shrguhaneogi-pixel/SlothSort/blob/cc2596ad7b205fb433be303325f247a85137fd78/slothsort/classifier.py) | 200 |
| [Filesystem tests](https://github.com/shrguhaneogi-pixel/SlothSort/tree/cc2596ad7b205fb433be303325f247a85137fd78/tests) | 200 |
| [Executor contribution](https://github.com/shrguhaneogi-pixel/SlothSort/commit/9a286c4b2514d53d1144e40cb72467396ff425e3) | 200 |
| [Local setup](https://github.com/shrguhaneogi-pixel/SlothSort/blob/cc2596ad7b205fb433be303325f247a85137fd78/README.md) | 200 |
| [SlothSort revision](https://github.com/shrguhaneogi-pixel/SlothSort/tree/cc2596ad7b205fb433be303325f247a85137fd78) | 200 |
| [Animas article](https://dev.to/crimsoncodie09/animas-mourning-the-dead-1hmn) | 200 |
| [SlothSort article](https://dev.to/crimsoncodie09/slothsort-messy-files-to-calm-folders-3ei9) | 200 |
| [ScopeShield article](https://dev.to/crimsoncodie09/scopeshield-the-open-source-scope-creep-detector-for-freelancers-32l6) | 200 |
| [TerraScout article](https://dev.to/crimsoncodie09/terrascout-offline-nature-quest-1en6) | 200 |
| [Journaling article](https://dev.to/crimsoncodie09/localhost-journaling-with-gemma-59f9) | 200 |
| [Memory article](https://dev.to/crimsoncodie09/future-of-ai-better-memory-over-reasoning-1h2l) | 200 |
| [Current Skardela deployment](https://skardelame.netlify.app/) | 200 |

### Verification gate · READY

| Sequence | Result on the final implementation |
| --- | --- |
| npm ci --strict-peer-deps --no-audit --no-fund | Installed 227 packages from the existing lockfile. |
| npm run typecheck | App Router type generation and strict TypeScript passed. |
| npm run lint | Passed with zero warnings. |
| npm run test:unit | Six tests passed, including missing evidence, held studies, byline requirements, Lab eligibility and link verification. |
| npm run build | Seven complete public pages and the custom 404 exported. HTML anchor validation passed. |
| npm run test:e2e | Fourteen Chromium tests passed on the static loopback preview. |
| npm run check | The aggregate sequence passed, including a second production build, six unit tests and fourteen browser tests. |

| Viewport width | Pages tested | Geometry, navigation and runtime | Private full-page captures |
| --- | --- | --- | --- |
| 360 px | Seven | Passed | — |
| 390 px | Seven | Passed | Home, Skardela, SlothSort |
| 768 px | Seven | Passed | Home, Skardela, SlothSort |
| 1024 px | Seven | Passed | — |
| 1440 px | Seven | Passed | Home, Skardela, SlothSort |
| 1920 px | Seven | Passed | — |

Every public route and the 404 had one primary heading, main, banner and content-info landmark. All tested internal page links returned complete HTML, fragment targets existed and every outbound HTTP link matched the catalog. Keyboard activation reached contact, the skip link moved focus to main, and Escape restored focus to the mobile disclosure. The résumé control was absent. The reduced-motion check and JavaScript-disabled navigation passed. Across all six widths there was no horizontal overflow, clipped header link, unexpected HTTP error or external runtime request.

Axe found zero violations under the configured WCAG A/AA tests across the seven routes, the 404 and the expanded mobile menu. The initial pass detected low contrast in the homepage Lab and Writing strip. Applying the paper background restored contrast and the checks passed. Nine full-page screenshots are held under private/evidence/phase-2, named for the page and viewport width. The two diagrams, mobile header and introductory content were also reviewed visually.

The original résumé, private ledger and 26 reference screenshots matched the pre-work and Phase 1 fingerprints. All 61 export files were checked against the entire private directory by digest and scanned for research markers, local paths, PDF copies and common credential signatures. The export contained the three expected font files and license notices. Git excludes private evidence and generated files.

**Held items.** Both case studies passed the release criteria. Unconfirmed learning outcomes, public résumé, contribution entries, additional team credits and the production domain remain withheld. The [owner checklist](OWNER_CHECKLIST.md) identifies the input required for each.

**UNVERIFIED.** Full WCAG conformance, screen readers, physical devices, Firefox and WebKit, Lighthouse, field Web Vitals and remote CI execution. Upstream project test suites and live SlothSort inference were not run as part of this portfolio gate.

**Next phase.** Subject to separate approval, refine the two case-study opening visuals with revision-matched captures or more detailed original diagrams. Review their captions, alt text, responsive image sizes and source attribution. All Phase 2 commits are local.

## 2026-12-03 · Phase 2.5 · Initial Vercel deployment

| Item | Verified value |
| --- | --- |
| Phase 2.5 gate | READY |
| Production | [shreyasgn.vercel.app](https://shreyasgn.vercel.app/) |
| Staged preview | [Protected deployment URL](https://shreyasgn-65ab557d3-shrguhaneogi-pixels-projects.vercel.app/) |
| Vercel project and plan | shreyasgn · Hobby · personal, non-commercial use |
| Accepted baseline and uploaded source revision | 223e502 and 1a6080dbcdbf53daa69b89d6d1da1f00f9d28b8d |
| CLI and deployed artifact | Vercel CLI 60.0.1 on Node 24.19.0. 63 audited static files plus Build Output API v3 routing. |
| Deployment ID | dpl_HSZi68LMFFCLJg3dkNERWzAoefBR |
| Release path | Build locally, upload prebuilt with production domain assignment skipped, verify the unique deployment URL, then promote that same ID. The staged URL served as the owner-approved preview. |

### Checks and release commands

| Command or check | Result |
| --- | --- |
| git rev-parse --short HEAD and git status --short | Started clean on main at 223e502. Phase 1 was an ancestor and Phase 2 was recorded as READY. |
| npm ci --strict-peer-deps --no-audit --no-fund | Installed 227 packages from the existing lockfile. |
| npm run check | Typecheck, zero-warning lint, six unit tests, static export and 14 local Chromium tests passed with production metadata. Early checks caught the explicit static route setting needed for the metadata files and the inherited homepage title. Both were corrected before upload. |
| python private/evidence/phase-2-5/audit.py | Original résumé, private manifest and all 26 reference screenshots retained their accepted fingerprints. The full 63-file export passed the private-file, research-marker, path, credential, environment-file and source map scan. Both held case-study routes were absent. |
| vercel whoami, vercel api and vercel project add | Reused the existing authenticated CLI session. Confirmed Hobby, created the first unused approved project name and read its assigned production hostname. No Git repository was connected and no paid resource was created. |
| vercel deploy --prebuilt --prod --skip-domain --archive=tgz | Uploaded just the prebuilt bundle from an isolated temporary directory. The first transfer stopped before a deployment existed. The archive transfer created one READY deployment. The server extracted the archive without rebuilding the Next.js application. The stable hostname returned 404 while the candidate was staged. |
| vercel inspect and check-hosted.ps1 staged | Confirmed the deployment ID. The protected preview passed seven direct HTML routes, trailing-slash redirects, 19 branded 404 probes, 21 asset checks and all 15 Chromium tests. Scoped Vercel automation access was revoked after verification. |
| vercel promote dpl_HSZi68LMFFCLJg3dkNERWzAoefBR | Assigned the production hostname to the same verified deployment. Inspection of the production hostname returned the identical deployment ID. |
| check-hosted.ps1 production | Fresh signed-out requests passed seven HTML routes, trailing-slash redirects, 19 branded 404 probes, 21 asset checks and 15 Chromium tests. |
| External destinations | All 25 source, demo and profile links matched the expected statuses. Twenty-four returned 200 and the owner-supplied LinkedIn link returned 999. |

The HTTP audit compared all seven returned documents and the checked asset payloads with the local archive. Vercel appended a cookie-gated Toolbar bootstrap to one JavaScript bundle. The underlying bundle bytes matched. Toolbar visibility is disabled at the project level, and fresh sessions made zero external runtime requests. CSS, JavaScript, SVG and the three WOFF2 fonts returned the expected content types. Production CSS and fonts sent public cache headers requiring revalidation. The private HTTP reports record the observed headers.

Chromium checked direct loads and reloads, canonical and Open Graph URLs, the seven-entry sitemap, robots.txt, keyboard navigation, Escape and focus restoration, and navigation with JavaScript disabled. At 360, 390, 768, 1024, 1440 and 1920 px, all released pages passed overflow, header clipping, font and network checks. Axe found zero violations across all released routes, the branded 404 and the expanded menu. Three production homepage captures are under private/evidence/phase-2-5.

The résumé, contributions, unconfirmed team credits and learning outcomes stay withheld under the [owner checklist](OWNER_CHECKLIST.md). The assigned Vercel hostname is the production origin. Hobby is for personal, non-commercial use and should be reconsidered if that changes. The first release has no prior production deployment. For a future rollback, use the previous eligible deployment ID with the CLI and repeat the production checks. See the [release procedure](../README.md).

**UNVERIFIED.** Full WCAG conformance, screen readers, physical devices, Firefox, WebKit, Lighthouse lab scores, field Web Vitals and remote CI. Lighthouse CLI was unavailable in the current toolchain.

**Proposed Phase 3.** Refine the case-study openings with revision-matched captures or more detailed original diagrams, with captions, alt text and provenance. Phase 3 awaits separate approval.

## 2026-12-03 · Phase 3 · Visual art direction and editorial design

**Gate READY locally.** Work began on clean main at 8d96712. The accepted Phase 2.5 deployment contains source 1a6080d. The local application gate ran on 0b8e615. It used the existing Node 24.19.0, npm 11.17.0, application dependencies, browser tooling, static export and three self-hosted font families.

| Local revision | Scope |
| --- | --- |
| ee4cdc9 | Baseline audit against the live site, accepted captures and private references |
| 4f379c0 | Homepage, header, footer, work catalog, source-linked plates and asset provenance |
| 8ed5670 | Both case studies, secondary routes, responsive product capture and regression tests |
| 0b8e615 | Exact projected SVG ellipses, high-priority masthead image and mobile evidence typography |

Home now pairs the personal masthead with an original static drawing. The dated repository count is secondary to the work and writing. Work alternates a real Skardela selector capture with a SlothSort approval drawing. Both cases retain their chapters, limitations, attribution and links to source evidence. Skardela separates the current CSS selector from its November WebGL2 study. SlothSort includes its actual desktop and phone intake screens and an illustrated four-stage workflow. The original synthetic folder was never classified or moved during capture. [Asset provenance](ASSET_PROVENANCE.md)

About gives education its own dated column. Lab gives the historical experiment a captioned figure and a revision. Writing arranges the six approved articles in a dated journal. The custom 404 leads to Home and Work. The navigation highlights the Work section on its case routes, and the shared footer gives the existing email link a larger target. The [visual audit](PHASE_3_VISUAL_AUDIT.md) records the prioritized findings, reference influences, rubric, and private before-and-after capture links.

### Verification

| Check | Configuration and observed result |
| --- | --- |
| Baseline and live comparison | Read the release and rollback record. Vercel CLI 60.0.1 inspected the production alias before and after the work. Both inspections returned dpl_HSZi68LMFFCLJg3dkNERWzAoefBR. The private origin-check.py compared fresh signed-out response bodies with SHA-256 hashes from the accepted export. All seven pages returned 200 and the custom error returned 404. All eight hashes matched. |
| Aggregate local gate | Ran npm run check with PLAYWRIGHT_CHANNEL=chrome and PORTFOLIO_TEST_PORT=4297. npm run typecheck passed, npm run lint passed with zero warnings, npm run test:unit passed 7 tests, npm run build generated the static export and checked its outbound links, and npm run test:e2e passed 15 tests. The first full attempt encountered an occupied default preview port after a targeted browser run. The dedicated test port resolved the collision. |
| Responsive layout | Tested Home, Work, Skardela, SlothSort, About, Lab, Writing and the custom 404 at 360, 390, 768, 1024, 1440 and 1920 px. All 48 route-width combinations fit horizontally. Bounds checks covered header links, headings, paragraphs, images, captions and the email link. Local images decoded and all three font faces loaded. Revision cells stayed on one line. |
| Accessibility and navigation | Axe found zero violations for the configured WCAG tags on the seven pages, custom 404 and expanded mobile menu. Chromium verified the skip link, keyboard disclosure, Escape/focus restoration, Contact, chapter navigation, reduced motion, no-JavaScript document navigation, and eligible adjacent cases. Expected local responses and permitted external link records passed. No unexpected external runtime requests or errors were observed. |
| Capture review | The private review.cjs inspected the exported pages. 24 full-page PNGs cover the eight destinations at 390, 768 and 1440 px. Actual-size review caught a wrapped revision column and scaled-down upstream controls. A separately captured phone intake view and table adjustments resolved them. compare.py created the review sheets and measured the beginning of the Work surface. |
| Privacy | Ran python private/evidence/phase-2-5/audit.py against the final 71-file export. The original résumé, private manifest and all 26 reference screenshots matched their baseline fingerprints. Private copies, research markers, machine paths, credential signatures, environment files, source maps and held routes produced zero matches. Git ignore and tracked-file checks kept the evidence and export outside history. |

### Mobile homepage lab measurement

Both endpoints were local production exports on the same loopback preview, measured with Lighthouse 13.7.0 and headless Chrome 158. The mobile preset used 412 × 823 CSS pixels, 1.75 device scale, simulated 150 ms RTT, 1,638.4 Kbit/s throughput and 4× CPU slowdown. The private lab.py invoked a version-pinned npm exec outside the project dependency tree. These are single cold navigation samples on each endpoint.

| Metric | Accepted baseline | Phase 3 gate |
| --- | ---: | ---: |
| Performance | 94 | 95 |
| Accessibility | 100 | 100 |
| Largest Contentful Paint | 1.34 s | 1.23 s |
| Cumulative Layout Shift | 0.0011 | 0.0042 |
| Total Blocking Time | 268 ms | 241 ms |
| Transfer recorded by Lighthouse | 585,504 bytes | 625,625 bytes |
| Requests recorded | 11 | 15 |

The additional illustrations increased the sampled transfer by 40,121 bytes. An interim run identified the eager hero image as LCP. Encoding its sections as native ellipses and two edge-on diameters reduced the SVG from 39,046 to 12,577 bytes. The final art inventory contains eight files totaling 172,620 bytes across all responsive variants. Each raster has intrinsic dimensions and offscreen media can load lazily. Raw measurements are in the ignored Phase 3 evidence directory.

**UNVERIFIED.** Full WCAG conformance, screen-reader journeys, physical devices, Firefox, WebKit, field Web Vitals, remote CI and recruiter usability testing. SlothSort’s captures show the pre-scan state. The case documents its model workflow through pinned source. The public résumé, contribution entries, additional team credits and personal learning outcomes remain subject to the [owner checklist](OWNER_CHECKLIST.md).

**Phase 4 proposal.** After owner approval, start the optional Computational Core in the existing masthead space with static SVG/CSS and keyboard- and touch-operable DOM controls. Preserve direct work and contact links, test reduced motion first and measure any later 3D enhancement against this local baseline. Phase 3 has no deployment authorization.

## 2026-12-03 · Phase 3.5 · Runtime and infrastructure

**Gate CONDITIONAL.** The Node 26 migration and static routing passed locally. The production hostname still resolves to the pre-existing Git deployment with the public route failures described below. Its deployment ID and homepage status matched at the beginning and end of verification.

The accepted visual baseline is `a724b94`. The clean starting HEAD was its descendant `eea6bb8`, which had already changed `engines.node` and the matching root lockfile field from `24.x` to `26.x`. The local commit containing this gate is the Phase 4 development baseline.

The earlier deployment of `a724b94` reported that `package.json` selected 24.x and overrode the dashboard’s 26.x. That log and both manifest revisions establish the exact cause. The current Git deployment’s settings report 26.x and its build log records switching the build cache from 24.x to 26.x. The hosted build log reports the major line. The exact hosted patch and npm version were not logged. [Vercel runtime precedence](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)

Node **26.14.0** is the latest Node 26 LTS release in the official index on this date. Its Windows archive matched Node’s published SHA-256 checksum and ran with its bundled npm **11.21.3**. npm **12.2.3** is the registry’s latest release. The bundle keeps development and CI on the chosen Node distribution and removes the global npm install step. The package engine pins 26.x for Vercel. The root lockfile already matched that declaration and remained byte-for-byte unchanged during the strict install. Next.js remains **16.4.6**. Its published engine range covers Node 26. Existing Node 24 type declarations continue to cover the APIs used by the app. [Node release](https://nodejs.org/en/blog/release/v26.14.0) · [npm clean install](https://docs.npmjs.com/cli/v11/commands/npm-ci/) · [Next.js requirements](https://nextjs.org/docs/app/getting-started/installation)

Vercel CLI **68.5.0** was the latest stable version on the npm registry. It declares Node 20 or later and ran on Node 26.14.0. Its help listed the prebuilt, archive and skip-domain options used by the release procedure. A read-only lookup with this CLI verified the production alias. The project’s team billing plan reported Hobby. Project-level build, dev, install, output, root and ignored-build overrides were unset.

The project had acquired a Git link and a newer production deployment before this phase. At inspection, `shreyasgn.vercel.app` pointed to `dpl_5gUPGF8xPUu8W92hQmMKvaXu9res` from `eea6bb8`. The deployment reported READY, but all seven public routes, the sitemap and robots file returned the platform’s generic `NOT_FOUND`. The ribbon asset returned HTTP 200. The deployment’s framework setting was Other, with the output path unset. This matches Vercel’s documented Other preset serving `public/` when present. The repository’s Vercel configuration now selects the Next.js preset for future source builds. The existing Build Output API v3 file still controls routing for separately authorized prebuilt releases. [Vercel build settings](https://vercel.com/docs/builds/configure-a-build) · [Build Output API](https://vercel.com/docs/build-output-api)

| Check | Result |
| --- | --- |
| `npm ci --engine-strict --strict-peer-deps --no-audit --no-fund` | Installed 227 packages on Node 26.14.0 and npm 11.21.3. The lockfile hash matched before and after. |
| `npm run check` | Passed type checking, zero-warning lint, 7 unit tests, static export with public-link validation, and 15 Chromium tests. |
| Routes and accessibility | All seven local routes and the branded 404 passed across six viewport widths. The test suite passed its axe checks, keyboard navigation, reduced-motion and no-JavaScript cases. |
| Vercel source-build output | The native `vercel build` installer hit an EPERM error creating a symlink on Windows. Ran the same official builder versions directly in an isolated copy with the verified dependencies already installed. `@vercel/next` 35.0.0 and `@vercel/build-utils` 15.9.0 produced all seven static HTML documents, sitemap and robots files, and the branded 404 without functions. The emitted manifest contains the trailing-slash redirect, filesystem handling, and branded 404 fallback. The file list matches the audited static export after normalizing build IDs and HTML names, with one additional builder trace that has its own explicit 404 route. |
| Export privacy | All 71 files passed the path, content and private-fingerprint scan. The résumé, manifest and 26 reference screenshots matched their accepted fingerprints. Git exclusions held. |
| Production privacy probes | Seven signed-out probes for private research, source, Git, environment files and the original résumé path returned 404. |

**UNVERIFIED.** Exact hosted Node and npm patches, the new preset on a live preview, remote CI, physical devices, Safari, Firefox, screen readers and field performance. The Windows system install retains its original Node version. Local verification used the side-by-side Node 26 distribution.

## 2026-12-04 · Phase 4 · Recovery checkpoint

Resumed from clean implementation baseline `cb2da04` on `main` with the creative direction draft and ignored browser evidence recovered. The earlier run rendered three sculpture prototypes. The Chrome comparison is in the ignored Phase 4 evidence folder under `core-prototypes/comparison.png`. Chose the cutaway laminations for its silhouette and addressable layers. The exhibits had concepts and the research had a browser driver. No Phase 4 application code was present at recovery.

The baseline audit verified the accepted résumé, manifest and 26 reference-screen fingerprints and all 71 export files. The official Node release index still listed Node 26.14.0 with npm 11.21.3 as the latest Node 26 LTS. The signed-out production homepage returned the pre-existing Vercel HTTP 404 at recovery.

Next incomplete milestone is the interactive four-state sculpture in the oversized homepage composition. Then verify the exhibition interactions, Lab, global motion and responsive and privacy gates.

### Core and cover checkpoint

The preceding local revision `dd384ce` records the prototype selection. This checkpoint adds the cutaway WebGL2 assembly, its four static prints and native discipline controls, the oversized signature and shared motion and cursor primitives. Chrome rendered the assembly at 628 × 515 in the desktop capture and 355 × 291 at phone size. The aperture, branch, enclosure and register retained distinct silhouettes. Five focused browser tests passed for selection, touch drag, rendering suspension, buffer cleanup, context loss and restoration, and reduced-motion and no-script prints. The first visual pass prompted wider name proportions, more space between letters and project-specific captions.

Next action is to verify the latest styling in the production export and exercise the already implemented fold net, approval desk, plotter and Switchyard with the full browser matrix. The final gate still needs fresh performance measurements and the complete export privacy scan.

### Exhibition and Lab checkpoint

Core and cover are committed at `6d56e34`. The Work index and case openings now use oxide and manila environments with original registration drawings and revision-pinned project imagery. Skardela’s case has a folding net with six connected faces. SlothSort’s case has a synthetic review desk that displays approved, withheld and collision outcomes. The Lab retains the dated cube study and adds the Harmonic Plotter and Switchyard. The 4 December GitHub account and owner listing each returned 27 public repositories. The Skardela demo resolved to its approved URL with HTTP 200.

Chromium exercised the case and Lab controls, the contextual reticle and stationary Work link hit area, and the shared title on ordinary document navigation. The first full pass found mismatched visible and accessible names on the three Lab switches. The corrected controls expose the same words visitors see and announce their state via the pressed property. Next action is to finish the corrected full suite and publish the local verification report with the before-and-after evidence.

### Creative review checkpoint

**Gate READY FOR CREATIVE REVIEW, local.** The exhibitions and Lab are committed at `bf3c60b`. After the label fix, the full suite passed and the export scan identified byte-identical pairs of four authored Core renderings and their private prototype copies. The public delivery assets were resampled for the site. The 61,252-byte desktop Interface print replaces the 94,364-byte original. A distinct 28,360-byte phone print loads with high fetch priority. The original private frames remain in the ignored archive. The renderer waits for image decoding and an idle window before startup.

Chrome captured the settled cover at 1440 × 900 and 390 × 844. Direct inspection covered the four sculptural states, mouse and touch input, the compact menu, the case instruments and both Lab instruments. The static cover comparison, contact sheet and interaction frames are ignored local evidence under `private/evidence/phase-4/`. Look for `comparison-cover-1440.jpg`, `comparison-cover-390.jpg`, `exhibition-review.jpg` and the `interaction-*.png` sequences. The qualitative review scored 91/100. The smaller phone presentation and the dense SlothSort intake crop impose the clearest visual trade-offs. [Creative review rubric](PHASE_4_CREATIVE_DIRECTION.md#creative-review)

The read-only Vercel CLI lookup resolved the production hostname to the same deployment recorded in Phase 3.5, `dpl_5gUPGF8xPUu8W92hQmMKvaXu9res`. Signed-out public route probes still returned the pre-existing HTTP 404, and the published ribbon asset returned 200.

The Core uses a single instanced draw with 29 laminations on the smaller scene and 35 on desktop. It caps backing width at 1100 pixels and DPR at 1.4 or 1.65 according to scene size. It stops scheduling frames once the input settles and suspends rendering out of view. The lost-context test observed the selected print and a successful redraw after restoration. The reduced-motion test observed deletion of both geometry buffers. [Rendering choices and dependency licenses](PHASE_4_REFERENCES.md#runtime-rendering-and-licensing)

| Final verification | Result |
| --- | --- |
| `npm ci --engine-strict --strict-peer-deps --no-audit --no-fund` | 227 packages with Node 26.14.0 and npm 11.21.3. The existing lockfile and dependencies were retained. |
| `npm run check` | Type checking, zero-warning lint, 7 unit tests, static export and link validation, and 25 Chromium tests passed. |
| Route and viewport matrix | Seven routes and the HTTP 404 at 360, 390, 768, 1024, 1440 and 1920 px. Local fonts loaded. No horizontal overflow, clipped checked elements, unexpected browser errors or external runtime requests. |
| Accessibility and static fallback | Zero axe violations in the checked route, 404, expanded-mobile-menu and file-review states. Keyboard skip and menu focus restoration passed. Same-origin links opened complete documents without JavaScript. The tests covered reduced motion, absent and restored WebGL, touch and GPU buffer cleanup. |
| Full export scan | All 81 files passed path, content and private-fingerprint checks. The ignored résumé, verification manifest and all 26 reference screenshots matched the baseline. The public résumé control, additional credits and held studies remain withheld. |

Lighthouse **13.7.0** used Headless Chrome **158** on Windows with mobile simulated throttling and the local static preview. The first Phase 4 run treated the Core's CSS background as the largest paint. The optimized run regained five performance points and reduced recorded transfer by 31,705 bytes. The remaining mobile performance regression is material. Interaction checks passed on the desktop host with software WebGL. Lab metrics describe the navigation under simulated throttling.

| Mobile lab measurement | Phase 3 | Phase 4 before delivery optimization | Phase 4 final |
| --- | ---: | ---: | ---: |
| Performance | 95 | 71 | 76 |
| Accessibility | 100 | 100 | 100 |
| Largest Contentful Paint | 1.23 s | 3.81 s | 3.61 s |
| Total Blocking Time | 241 ms | 678 ms | 555 ms |
| Cumulative Layout Shift | 0.0042 | 0 | 0 |
| Transfer | 625,625 B | 759,766 B | 728,061 B |

The next action is owner creative review of the local revision and its cover comparisons. Phase 5 requires separate approval.

**UNVERIFIED.** Full WCAG conformance, screen-reader journeys, physical devices and GPU hardware, Firefox, WebKit, background-tab timing on a physical device, field Web Vitals, remote CI and recruiter usability. For Phase 5, prioritize physical touch and assistive-technology verification, comparative measurements on slower hardware and the gallery’s final motion pacing after creative review.

## 2026-12-04 · Phase 4.5 · Finishing and staged review

Started on clean `main` at the accepted `54d9d8c`. Node 26.14.0 and npm 11.21.3 remain the local runtime. The accepted export had 81 files and passed the existing protected-fingerprint and path scan.

The Phase 3.5 and early Phase 4 public 404 was a real outage. The Git deployment had used the Other preset and served `public/` assets while missing the static HTML. At the Phase 4.5 baseline, the production alias resolved to a newer READY Git deployment, `dpl_3o1MXgo2wrg33hcWwfn3xjfAZfF3`, from `54d9d8c` using the Next.js preset. All seven intended pages returned HTTP 200. The test miss returned HTTP 404 with HTML. The existing project reports Hobby, Node 26.x and Standard Deployment Protection. No production settings were changed.

### Cover checkpoint

The desktop name and assembly now occupy a common ruled field, with the last letters overlapping the sculpture and the Work action on a separate lower register. On the emulated 390 px viewport the artwork stage fell from 291 to 218 CSS px. The two phone captures retained the full four-state control strip. The responsive poster and display font have explicit preload hints, and the Core CSS is now delivered in the main stylesheet. WebGL startup waits for page load, print decoding and idle scheduling. The interactive renderer reads canvas dimensions on resize and caps DPR at 1.25 on compact scenes and 1.55 above that breakpoint.

The same Lighthouse configuration yielded 74–99 and 1.81–3.51 s LCP across three local baseline runs, with identical transfer bytes. The archived comparison remains 76 and 3.61 s. Instrumentation in headless Chrome identified context acquisition as a long task with the software renderer. Shader linking itself measured below the timer resolution. The phone backing buffer fell from 497 × 407 to 444 × 272. Physical GPU utilization remains unverified. See the ignored Phase 4.5 observations for raw values.

Next action is the navigation, exhibition and Lab finishing pass. After checking those changes in the browser, rerun the full suite and privacy audit, measure the completed export and stage the audited artifact.

### Local review checkpoint

The cover checkpoint is `69b03b6`. The mobile disclosure now opens a numbered index with large destinations, a visible Close label and a bounded scroll area. Cursor cleanup clears the magnetic offset on keyboard input, reduced motion, resize and page exit. The controlled overlap retains a dark stroke behind the surname. The project openings and their simulations share oxide and manila surrounds. SlothSort's intake still is larger in the gallery. The Lab shares one instrument frame and a direct index for the plotter and Switchyard. Route-specific CSS keeps the instrument rules out of the homepage stylesheet.

`npm run check` passed type checking, zero-warning lint, the 7 unit and 25 Chromium tests, and the production build with the link check. The six-width matrix passed for all seven routes and the branded 404. Tested axe states reported zero violations. The suite covered keyboard, touch emulation, reduced motion, absent and lost WebGL, no-script navigation, cursor cleanup, and the Lab controls. The export audit checked all 81 files. The original résumé, verification manifest and 26 reference screenshots matched their baseline fingerprints. Dependencies, licenses, and public asset files are unchanged. The delivery still uses the existing original renders and revision-pinned captures. [Asset provenance](ASSET_PROVENANCE.md)

Lighthouse 13.7.0 used Headless Chrome 158 on Windows with simulated mobile throttling and the same uncompressed local preview. Each Phase 4.5 column reports the median of three runs. The earlier Phase 4 figure is an archived single run.

| Mobile lab metric | Phase 3 archive | Phase 4 archive | Phase 4 fresh | Phase 4.5 |
| --- | ---: | ---: | ---: | ---: |
| Performance | 95 | 76 | 97 | 94 |
| LCP | 1.23 s | 3.61 s | 1.81 s | 1.81 s |
| Total Blocking Time | 241 ms | 555 ms | 178 ms | 268 ms |
| Accessibility | 100 | 100 | 100 | 100 |
| CLS | 0.0042 | 0 | 0.0015 | 0.0002 |
| Transfer | 625,625 B | 728,061 B | 728,061 B | 727,912 B |

All three finished runs met the 85 and 2.5 s targets. The scores ranged from 89 to 97. LCP stayed between 1.812 and 1.815 s. The controlled comparison shows stable LCP, higher median blocking time and lower layout shift. The original 76 was reproducible as a low result on the baseline, which ranged from 74 to 99 without changes to bytes. The lab does not establish a field speedup. The cover and navigation captures, instrument states, and raw samples are in the ignored Phase 4.5 evidence folder.

Next action is the authenticated staged HTTPS review and a read-only recheck of the production alias. Focused Firefox and WebKit checks depend on the availability of their Playwright browser binaries.

### Staged review gate

**READY FOR STAGED REVIEW.** The staged candidate contains revision `348c3ec6b973dc7c17d17be7a7f714b4e4a3d66c`, deployment `dpl_572uSpiP1VY4bfTDfDgbs7fmhgKM`. The existing `shreyasgn` Hobby project accepted the checksum-matched prebuilt archive of 81 static files and one routing file through Vercel CLI 68.5.0. The deployment reports READY with an empty alias list. [Protected review URL](https://shreyasgn-kjy9rs6ha-shrguhaneogi-pixels-projects.vercel.app/) · [Deployment details](https://vercel.com/shrguhaneogi-pixels-projects/shreyasgn/572uSpiP1VY4bfTDfDgbs7fmhgKM)

| Staged check | Result |
| --- | --- |
| HTTPS and routing | Seven HTML documents, robots, sitemap and 34 visual, font and code assets matched the audited bytes. Six slash redirects returned 308. Nine probes returned the branded HTTP 404, including private paths and both held case-study routes. |
| Hosted Chromium | Seven direct routes loaded at the 390 px touch-emulated viewport. Core state taps, the menu and the two Lab controls worked with no unexpected page errors or external runtime requests. The private recording is `phase-4-5/staged-interaction-390.webm` under the evidence directory. |
| Focused Firefox and WebKit | Playwright Firefox 159 and WebKit 27.2 passed the Core selection, reduced-motion print, keyboard menu, fold, plotter and circuit checks at 390 px on Windows. Firefox used WebGL2. WebKit displayed the static print in the sampled run. |
| Protection | Signed-out requests to the candidate redirect to Vercel Authentication. Authorized verification used a temporary automation entry, which was revoked and confirmed absent. Standard project protection remains active. |
| Stable production | The public alias stayed on `dpl_3o1MXgo2wrg33hcWwfn3xjfAZfF3`. SHA-256 hashes matched before and after for seven HTML routes, the branded 404, robots and sitemap. |

The comparison sheets are `comparison-1440.jpg`, `comparison-390.jpg` and `exhibits-review.jpg` in the ignored evidence directory. **UNVERIFIED.** Physical phones, hardware GPU utilization, Safari on Apple hardware, full WCAG conformance, screen readers, field Web Vitals and remote CI. Review the protected candidate while signed into Vercel. A promotion decision and Phase 5 require separate owner approval.
