# Portfolio delivery plan

The first release is a static-first portfolio for internship recruiters, engineers and collaborators. The four case-study routes are reserved. Publication depends on the available evidence for each project. All phases after Phase 0 require an explicit owner instruction.

## Phase 0 · Research and content verification

Inspect the private résumé in place, public source repositories, DEV, LinkedIn and nine design references. Separate attributable history from current implementation. Record candidate copy, sources, version, verification status and release eligibility. Write the visual system and project instructions.

**Accept when** every reference has an access result, observations or explicit limits, and private screenshot paths where available. Each candidate claim has a source, date, status, limitations and publication decision. The inventory gives conservative wording for conflicts. The seven requested documents exist, privacy exclusions work and the tracked commit contains research, instructions and planning only.

## Phase 1 · Foundation and design system

1. Check current stable compatibility and licenses against the official Next.js, React, TypeScript, Tailwind v4, Motion and testing documentation. Choose a supported Node version and package manager, record them and lock the minimum dependencies needed for this phase.
2. Create the static App Router foundation, strict types, local font assets with their license notices, CSS variables and responsive 12/8/4-column layouts. Draw the original SGN monogram and verify that it works at favicon size.
3. Define typed content records and an explicit allowlist of eligible claims and links. Start with a static hero, one verified project entry, ordinary work and contact links, a skip link and a keyboard-operable compact navigation. Show route links as their destinations become available. Wire direct résumé access after approval of a public copy.
4. Add working development, typecheck, lint, unit-test and production-build scripts. Set up a local browser smoke check. Reserve the heavier interaction for Phase 4.

**Accept when** the documented commands work on a clean install, the static output contains only intended assets, the navigation reaches real destinations using a keyboard, and the shell reflows at 390, 768 and 1440 px without horizontal overflow. Text and controls render before optional effects. Record one viewport capture per tested size, automated results, font licenses and the verified revision in the progress log.

## Phase 2 · Static site and case studies

| Route | Primary content or action |
| --- | --- |
| `/` | Hero, verified credibility strip, four selected works, philosophy and capabilities, Lab index, featured writing, contact |
| `/work` | A short work index with evidence, role and available destination for each entry |
| `/work/skardela` | Daily puzzles, with dated cube experiment distinct from the current selector |
| `/work/scopeshield` | Evidence validation for proposed scope classifications, with the legal-advice boundary |
| `/work/animas` | Archival prototype, with retrieval and evaluation descriptions tied to an approved revision |
| `/work/slothsort` | Local classification, approval and tested filesystem checks. Source and local-run instructions. |
| `/about` | Profile, branch-neutral education, specific upstream contribution and contact |
| `/lab` | Eligible experiments with Shreyas’s role and release state |
| `/writing` | Verified DEV bylines, dates and durable links |
| Custom 404 | Helpful navigation to Home and Work |

Each case study opens with a real capture or labeled diagram and a short description. Cover the problem, **Shreyas’s actual contribution**, architecture, decisions and reasons, implementation difficulty, trade-offs, tests or evaluation, limitations and learning outcomes confirmed by the owner. Link the inspected source revision, a matching demo where one exists, and related writing. Readers should be able to go straight from a claim to its evidence.

**Accept when** all routes work locally, every displayed statement maps to an eligible manifest entry, and every link opens the intended content. Verify contact and the reviewed résumé via keyboard. For missing public source, role or version evidence, hold the affected case study from release and record the exact missing item. A verified writing link can still appear independently. Use ordinary document navigation without WebGL or client animation.

## Phase 3 · Original visuals and editorial refinement

Capture authorized project builds with synthetic data. Caption the revision, action and result. Where a build is unavailable, draw an original architecture illustration of supported behavior. Add project-specific accents, responsive image sizes, page titles and the original social identity.

**Accept when** each published featured project has an identifiable visual, caption, meaningful alternative and provenance. Version-labeled historical visuals match their text. Check image crops and text measure on phone and desktop. Audit the public asset list for reference captures, sensitive text, external artwork and unnecessary media weight.

## Phase 4 · Motion and Computational Core

Build the static SVG/CSS assembly and four ordinary DOM controls first. Add pointer and touch selection, corresponding case links and selective reveals. Introduce a lazy Three.js/React Three Fiber scene only if it meets the same navigation, accessibility and performance requirements. Use one animation library.

**Accept when** pointer, touch and keyboard reach the same four explanations and eligible destinations. Reduced motion renders a stable frame. Test absent and lost WebGL, offscreen and hidden-tab suspension, unmount disposal and return navigation. Work, résumé and contact remain directly usable through the static page. Verify native scrolling and text input cursors.

## Phase 5 · Accessibility, performance and test hardening

Run typecheck, lint, Vitest, production build, Playwright navigation and interaction coverage, and automated axe checks. Perform manual keyboard, reading order, focus, contrast and alternative-text checks against WCAG 2.2 AA. Test **360, 390, 768, 1024, 1440 and 1920 px** and document the browser, viewport and revision.

**Accept when** critical accessibility issues are resolved and the test matrix has recorded results. Target mobile Lighthouse performance ≥90 and accessibility ≥95 on a documented production build, device and throttling profile. Target LCP ≤2.5 s and CLS ≤0.1. Assess INP ≤200 ms where representative field data exists. Label lab interaction results separately and mark unavailable field data UNVERIFIED. Confirm reading, navigation and work links with animation disabled and WebGL unavailable. Fix regressions and record remaining limitations.

## Phase 6 · Release preparation

Prepare reviewed résumé access, per-page metadata and Open Graph images, sitemap, robots, favicon, canonical URLs and conservative Person structured data. Check the built export for secrets, private paths, research files, reference imagery and personal data. Document local operation, CI and the static release procedure.

**Accept when** the approved domain, contacts, contribution credits and canonical URLs match the owner’s choices. All published routes and links pass a signed-out smoke check. The production artifact is reproducible and its private-file audit is clean. Attach the local quality report, unresolved limitations and owner review record. Publishing, pushing and merging remote branches each require explicit authorization.

## Owner decisions needed

| Decision | Default pending owner input |
| --- | --- |
| Academic branch | Use “B.Tech, Netaji Subhash Engineering College, 2025–2029 (expected)”. GitHub and DEV disagree on the branch. |
| Availability | Omit the availability statement until its scope and timing are confirmed. |
| Résumé publication | Review and redact the separate public PDF, including its links and stale repository count. Keep the original private. |
| Canonical live URLs | Confirm which Skardela build visitors should see. Both Netlify pages declare the README host as canonical and show different landing pages. Supply public links or approve article-only treatment for ScopeShield and Ánimas. SlothSort runs locally. Confirm Lab deployment ownership and preferred LinkedIn URL. |
| Repository count | The public API and owned-repository list agree on 28 including forks. Decide whether a dated count is worth maintaining. Omit by default. |
| Project contribution and release status | Confirm role, teammates, specific artifacts and permission to show each project. All three Lab entries have attributable changes. SkillChain’s judging prototype and root simulation have distinct author histories. Confirm final role and maturity wording. |
| Ánimas evidence | Identify the publicly shareable revision for BM25 or vector retrieval and the synthetic fixture and evaluation files. Hold architecture and counts until resolved. |
| Skardela case-study version | Use the dated WebGL2 cube and current CSS selector as distinct examples. Review the intended live destination and any React Three Fiber claim against actual imports. |
| Production domain | Defer absolute portfolio canonicals, sitemap origin and social image URLs until the domain is supplied. |

At each phase boundary, record intended changes, checks actually run, browser observations, fixes, source versions and open issues. Update [the progress log](PROGRESS.md), make one verified local commit and wait for the next phase instruction.
