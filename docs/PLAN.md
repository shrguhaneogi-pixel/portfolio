# Portfolio delivery plan

The first release is a static-first portfolio for internship recruiters, engineers and collaborators. Phase 0 was accepted and Phase 1 authorized on 2 December 2026. The subsequent owner decision updates the initial four-project proposal in the research and design documents. Future case studies are limited to Skardela and SlothSort. Each later phase requires an explicit owner instruction.

## Phase 0 · Research and content verification

Inspect the private résumé in place, public source repositories, DEV, LinkedIn and nine design references. Separate attributable history from current implementation. Record candidate copy, sources, version, verification status and release eligibility. Write the visual system and project instructions.

**Accept when** every reference has an access result, observations or explicit limits, and private screenshot paths where available. Each candidate claim has a source, date, status, limitations and publication decision. The inventory gives conservative wording for conflicts. The seven requested documents exist, privacy exclusions work and the tracked commit contains research, instructions and planning only.

## Phase 1 · Foundation and design system

1. Check current stable compatibility and licenses against the official Next.js, React, TypeScript, Tailwind v4, Motion and testing documentation. Choose a supported Node version and package manager, record them and lock the minimum dependencies needed for this phase.
2. Create the static App Router foundation, strict types, local font assets with their license notices, CSS variables and responsive 12/8/4-column layouts. Draw the original SGN monogram and verify that it works at favicon size.
3. Define typed content records and an explicit allowlist of eligible claims and links. Start with a static hero, one verified project entry, ordinary work and contact links, a skip link and a keyboard-operable compact navigation. Show route links as their destinations become available. Wire direct résumé access after approval of a public copy.
4. Add working development, typecheck, lint, unit-test and production-build scripts. Set up a local browser smoke check. Reserve the heavier interaction for Phase 4.

**Accept when** the documented commands work on a clean install, the static output contains only intended assets, the navigation reaches real destinations using a keyboard, and the shell reflows at 360, 390, 768, 1024, 1440 and 1920 px without horizontal overflow. Text and controls render before optional effects. Keep representative captures at 390, 768 and 1440 px. Record browser and accessibility results, font licenses, privacy checks and the local revision in the progress log.

## Phase 2 · Static site and case studies

| Route | Primary content or action |
| --- | --- |
| `/` | Hero, dated credibility strip, approved selected works, philosophy and capabilities, Lab index, featured writing, contact |
| `/work` | A short work index with evidence, role and available destination for each entry |
| `/work/skardela` | Daily puzzles, with dated cube experiment distinct from the current selector |
| `/work/slothsort` | Local classification, approval and tested filesystem checks. Source and local-run instructions. |
| `/about` | Profile, owner-confirmed education and contact. Contribution content awaits the owner. |
| `/lab` | Eligible experiments with Shreyas’s role and release state |
| `/writing` | Verified DEV bylines, dates and durable links |
| Custom 404 | Helpful navigation to Home and Work |

Each case study opens with a real capture or labeled diagram and a short description. Cover the problem, **Shreyas’s actual contribution**, architecture, decisions and reasons, implementation difficulty, trade-offs, tests or evaluation, limitations and learning outcomes confirmed by the owner. Link the inspected source revision, a matching demo where one exists, and related writing. Readers should be able to go straight from a claim to its evidence.

**Accept when** all approved routes work locally, every statement maps to eligible evidence or a subsequent owner decision, and every link opens its intended destination. Verify contact and any approved public résumé via keyboard. For missing public source, role or version evidence, hold the affected case study from release and record the missing item. A verified writing link can appear independently. Use ordinary document navigation without WebGL or client animation.

**Phase 2 gate: READY.** Delivery includes both revision-pinned studies, seven public pages and a custom 404. The [verification log](PROGRESS.md) records the release gate and the [owner checklist](OWNER_CHECKLIST.md) records future publication inputs.

## Phase 2.5 · Initial static publication

**Phase 2.5 gate: READY.** The same verified, staged deployment now serves the assigned public production hostname. The seven canonical and Open Graph URLs, sitemap and robots file use that origin. The [verification log](PROGRESS.md) records the deployment identity and checks.

## Phase 3 · Visual art direction and editorial refinement

The 3 December owner decision authorizes a local editorial pass across Home, Work, the two cases, About, Lab, Writing, the custom 404 and the shared navigation and footer. Lead with revision-matched project captures and clearly identified original drawings. Compare all surfaces with the accepted deployment, the established references and the same weighted visual rubric. Production publication requires a separate decision.

**Accept when** each published featured project has an identifiable visual, caption, meaningful alternative and provenance. Version-labeled historical visuals match their text. Check image crops and text measure on phone and desktop. Audit the public asset list for reference captures, sensitive text, external artwork and unnecessary media weight.

**Local gate READY, 3 December 2026.** The 24 responsive evidence captures, seven unit tests, 15 Chromium tests, full export scan and read-only production comparison cover the approved scope. The visual assessment and component-level measurements are in the [visual audit](PHASE_3_VISUAL_AUDIT.md) and [progress log](PROGRESS.md).

## Phase 3.5 · Runtime and infrastructure alignment

Use the exact Node 26 LTS release in `.nvmrc` and its bundled npm in local development and verification. Run the complete suite from the existing lockfile. Keep source builds on the Next.js static-export preset and preserve the prebuilt routing contract. Verify the live deployment independently from the local build.

The commit that records the [Phase 3.5 verification](PROGRESS.md#2026-12-03--phase-35--runtime-and-infrastructure) is the local baseline for Phase 4. Production currently points to a separate Git-built artifact with a routing failure. Production remediation and Phase 4 require separate owner authorization.

## Phase 4 · Experimental Interface, Edition 01

The owner approved the expanded creative direction. Compare rendered procedural prototypes and build the four-discipline Core, an oversized kinetic cover, two project exhibitions, the contextual reticle and two playable Lab instruments. Maintain existing article and case-study evidence. See the [creative direction](PHASE_4_CREATIVE_DIRECTION.md) and [interaction research](PHASE_4_REFERENCES.md).

**Accept when** real browser inspection confirms the four selectable shapes, cursor and magnetic feedback, native scroll choreography, full-document transitions, distinctive project exhibits and playable instruments. Verify keyboard and touch, static fallbacks, lost and absent WebGL, suspended rendering, GPU cleanup and reduced motion. The original content, direct links, privacy, static routing and production deployment remain protected. Record visual comparisons, creative assessment and measured performance before the local review gate.

**Local gate READY FOR CREATIVE REVIEW, 4 December 2026.** The local build passed all route, interaction, responsive and export privacy checks. The performance cost of the richer opening is logged alongside the before-and-after visual evidence. [Phase 4 verification](PROGRESS.md#creative-review-checkpoint)

## Phase 4.5 · Finishing and staged review

The owner conditionally accepted Phase 4 at `54d9d8c` and authorized a staged Vercel candidate. Refine the existing interface, measure the build using a repeatable mobile lab configuration and stage the audited static bytes on a deployment-specific HTTPS URL. The stable production alias remains assigned to its existing deployment. Creative approval and production promotion are separate owner decisions. [Phase 4.5 checkpoint](PROGRESS.md#2026-12-04--phase-45--finishing-and-staged-review)

**Gate READY FOR STAGED REVIEW, 4 December 2026.** Revision `348c3ec` is staged behind Vercel Authentication. The local performance targets and functional checks passed, the hosted artifact was verified, and the stable production deployment retained its existing identity and bytes. [Staged review results](PROGRESS.md#staged-review-gate)

## Phase 5 · Accessibility, performance and test hardening

Run typecheck, lint, Vitest, production build, Playwright navigation and interaction coverage, and automated axe checks. Perform manual keyboard, reading order, focus, contrast and alternative-text checks against WCAG 2.2 AA. Test **360, 390, 768, 1024, 1440 and 1920 px** and document the browser, viewport and revision.

**Accept when** critical accessibility issues are resolved and the test matrix has recorded results. Target mobile Lighthouse performance ≥90 and accessibility ≥95 on a documented production build, device and throttling profile. Target LCP ≤2.5 s and CLS ≤0.1. Assess INP ≤200 ms where representative field data exists. Label lab interaction results separately and mark unavailable field data UNVERIFIED. Confirm reading, navigation and work links with animation disabled and WebGL unavailable. Fix regressions and record remaining limitations.

## Phase 6 · Release preparation

Prepare reviewed résumé access, per-page metadata and Open Graph images, sitemap, robots, favicon, canonical URLs and conservative Person structured data. Check the built export for secrets, private paths, research files, reference imagery and personal data. Document local operation, CI and the static release procedure.

**Accept when** the approved domain, contacts, contribution credits and canonical URLs match the owner’s choices. All published routes and links pass a signed-out smoke check. The production artifact is reproducible and its private-file audit is clean. Attach the local quality report, unresolved limitations and owner review record. Publishing, pushing and merging remote branches each require explicit authorization.

## Current owner decisions · 2 December 2026

| Subject | Approved Phase 1 handling |
| --- | --- |
| Education and availability | “B.Tech in CSE, Netaji Subhash Engineering College, 2025–2029.” “Available for Internships and Collaboration.” These owner-supplied decisions supersede earlier holds. |
| Résumé | Preserve the original privately. Support a link in the data model. Keep the control absent until a separate public PDF is approved. No résumé subpage. |
| Skardela | The owner selects `https://skardelame.netlify.app/`. Describe the current six-face CSS selector and the dated WebGL2 cube separately. |
| ScopeShield and Ánimas | Article links only. Exclude project records, case-study routes, demos and disputed implementation details. |
| Repository count | Feature the dated GitHub snapshot and refresh it at each verification. The Phase 2 account and owner-list checks both returned 27 on 2 December 2026. |
| Contribution and Lab credits | Keep the public contribution collection empty until the owner provides information. Wider team credits and permission to feature other Lab candidates remain pending. |
| LinkedIn | Use the owner’s `https://www.linkedin.com/in/shreyasgn` as a contact destination only. |
| Production domain | The Phase 2.5 approval uses the Vercel-assigned hostname for production metadata. A custom domain requires a separate owner decision. |

At each phase boundary, record intended changes, checks actually run, browser observations, fixes, source versions and open issues. Update [the progress log](PROGRESS.md), commit verified increments locally and wait for the next phase instruction.
