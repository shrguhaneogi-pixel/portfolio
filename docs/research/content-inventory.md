# Content inventory

Research date **2 December 2026** in Kolkata. Use the dated revision and exact scope beside each project. The original one-page résumé was inspected in place. The attached strategy supplied design direction and candidate claims. The private ledger holds the row-level publication decisions.

## Profile and credibility

| Item | Recommended treatment | Evidence |
| --- | --- | --- |
| Identity | Shreyas Guha Neogi, based in Kolkata, India. | Résumé p. 1, [GitHub account][gh], [DEV profile][dev] |
| Education | B.Tech, Netaji Subhash Engineering College, 2025–2029 (expected). | Résumé p. 1, Education. GitHub profile README says Electronics and Communication. DEV says CSE. |
| Positioning | “Software Developer & Creative Technologist” is the owner’s editorial title. Applied AI, Interactive Web and Reliable Software are the three editorial themes. | Owner brief, résumé summary and selected work below |
| Contact | The owner-specified email agrees with the résumé and DEV. GitHub and DEV are verified destinations. The résumé and brief list the LinkedIn slug `shreyasgn`. Signed-out Chrome reached LinkedIn’s auth wall with HTTP 999. GitHub lists a different slug. Confirm the preferred link. | Résumé p. 1, [DEV][dev], [GitHub social links][social], [requested LinkedIn profile][li] |
| Availability and résumé | Hold availability copy for confirmation. The résumé has been read privately. Review a separate public edition and its contact details before linking it. | Owner brief and private résumé |
| Repository count | GitHub returned **28 public repositories**, including forks. The public owner listing contained 28 items, including six marked as forks. The résumé and an older indexed GitHub page show 36. Favor a specific contribution over a changing count. | [Public account API][api], [public owner listing][list] |
| Writing and recognition | Six published DEV posts. The DEV profile displays the **Hacktoberfest 2026 Completionist** badge. Use the badge’s own title. | [DEV profile][dev], [published article index][articles] |
| Open source | Shreyas authored the accessibility skip-link PR merged into Bindu on 2 March 2026. The upstream changes touch the frontend layout, modal and styles. Link the upstream PR. | [Merged Bindu PR #305][bindu] |

The primary tagline is “Built with curiosity. Engineered with intent.” The secondary is “Where intelligent systems meet thoughtful interfaces.” Both are owner-supplied copy. Support skills with an example such as the TypeScript puzzle selector, Python execution checks or a merged accessibility change. Omit résumé skill lists that would imply measured proficiency. No employment, internship, seniority, user-count or business-impact claim is approved in this inventory.

## Featured work

### Skardela · Daily puzzles and a dated 3D experiment

**Current candidate.** A browser puzzle collection with a draggable six-face CSS selector, keyboard controls, deterministic selections for the visitor’s local calendar day and Vitest checks. The selector sets CSS rotations, uses pointer capture and exposes pressed states and a live announcement. The current router has a home index, a puzzle detail pattern and a catch-all. The stack evidenced here is React, TypeScript, Vite and Vitest. [Selector source][sk-selector] · [Controls][sk-controls] · [Daily selection][sk-daily] · [Loader][sk-loader] · [Router][sk-router] · [Interaction tests][sk-tests]

**Historical candidate.** An early-November revision contains a 54-facelet Rubik’s Cube with raycast picking, a spring that snaps layers to quarter turns, Singmaster notation and tests for move state and spring behavior. The linked owner-authored change introduced the cube interface. The renderer exercised in source is a custom WebGL2 canvas. Even the component named `RubiksCubeR3F` delegates to that canvas. Credit React Three Fiber only if a different revision supplies an actual implementation. [Owner’s feature commit][sk-author] · [Historical cube and tests][sk-old] · [Renderer wrapper][sk-wrapper]

**Version limits.** Ten documented application routes and a GitHub Actions-to-Netlify deployment workflow belong to the earlier revision. The old code contains both local-day selection and UTC date comparisons. Use “deterministic daily puzzles” without promising a universal UTC rollover. Current main contains Netlify build configuration and a GitHub Actions CI workflow. GitHub records a successful CI run for the exact inspected revision. The current deployment mechanism and full accessibility conformance are UNVERIFIED. [Historical routes][sk-oldroutes] · [Historical loader][sk-oldloader] · [Historical deploy workflow][sk-olddeploy] · [Current CI][sk-ci] · [Matching CI run][sk-run]

**Live link.** The current README points to `skardela.netlify.app` and the repository About field points to `skardelame.netlify.app`. Both returned 200, identified themselves as Skardela and declared `https://skardela.netlify.app/` as their HTML canonical. They presented different headings. The README host is the observed canonical candidate. Neither landing screen established which revision was deployed or demonstrated the historical cube. Confirm which build belongs beside the case study. [README][sk-readme] · [Repository metadata][sk-meta] · [README destination][sk-live] · [About destination][sk-alt]

### ScopeShield · Reliable applied AI

**Eligible as writing.** Shreyas published a walkthrough describing a contract-scope tool that checks model-proposed quotes against the contract and marks unsupported evidence ambiguous. The article and résumé describe Mastra orchestration, Zod validation and Gemma-compatible inference. The résumé also describes trusted TypeScript verdict generation and a credential-free mock mode. The article uses multiple Gemma version names. Use model-family wording for the write-up. Frame the tool as informational, with a “Not legal advice” note. [DEV walkthrough][scope-article]

**Publication gate.** The source URL returned 404 in the unauthenticated API and signed-out browser. An older indexed repository page was available. The Render hostname printed in the article returned 404, and its Markdown link actually points at a search URL. Do not publish a source or demo button for either. Hold current implementation, mock-mode behavior, test results, license and precise contribution claims until there is shareable revision evidence. [Source access check][scope-api] · [Article-listed host][scope-live]

### Ánimas · Experimental computing

**Eligible as writing.** Shreyas published a write-up about an offline-first 3D memorial archive and retrieval-grounded answers. Describe the prototype as the subject of that article. Use synthetic memories in any illustration. [DEV walkthrough][an-article]

**Publication gate.** The résumé describes BM25, 15 synthetic memory fixtures and 30 evaluation cases. The article describes a Python/FastAPI backend and sqlite-vec embeddings. Both the article and the résumé point to the repository named `-NIMAS`. Its current public API and browser URL returned 404. The article’s demo redirected to Google sign-in. Current architecture, counts, evaluation results and public demo are UNVERIFIED. Preserve both accounts separately and ask for a shareable revision and evaluation artifacts. [Article][an-article] · [Source access check][an-api]

### SlothSort · Local-first file organization

**Current candidate.** A local Python and Streamlit tool proposes file moves from names and extensions. The classifier prompts with that metadata and checks the result against seven categories. The adapter targets local Ollama and defaults to Gemma 3 1B. The review table starts each row unapproved. Execution filters to approved rows. Planning checks root containment and resolves name collisions, and execution rechecks destinations and symlink components. [Classifier][sl-class] · [Categories][sl-config] · [Local model adapter][sl-model] · [Review interface][sl-ui] · [Planner][sl-plan] · [Executor][sl-exec]

**Evidence and limits.** Public pytest files cover classification, scanning, planning, existing destinations and symlinks. The owner account authored the safe-execution change. This audit inspected source and test definitions. A local model, filesystem moves and test execution were outside this research run. Use “includes pytest tests” and “runs locally”. The README’s GIF is a placeholder. The public link should go to source or the article. [Test directory][sl-tests] · [Execution contribution][sl-author] · [Local run guide][sl-readme] · [DEV article][sl-article]

## Laboratory

All three repositories were publicly readable and reported `fork: false`. None returned a published GitHub Release. A working landing page establishes access only. Hold Lab publication until the owner confirms the team, individual role, release wording and public destination.

| Candidate | Functionality and release evidence | Individual attribution and limit |
| --- | --- | --- |
| Celebration Copilot | Event-planning prototype. Typed proposals, integer budget totals and tests are present. The deployment opened an event dashboard labeled Local Mode. A passing GitHub CI run matches the inspected revision. Hosted AI and account workflows were not exercised. [Planning engine][cc-engine] · [Proposal schema][cc-schema] · [Tests][cc-tests] · [CI run][cc-ci] · [Dashboard][cc-live] | Owner-authored change touching the engine concerns calendar-date guards and state updates. Confirm broader responsibility. [Contribution][cc-credit] |
| Marzban / agentmaxx | Merchant negotiation experiment. State and tests cover offers, thresholds and reservations. The live interface identifies Base Sepolia. The README describes typed signing and testnet escrow. A completed settlement is UNVERIFIED. [Bazaar engine][mz-engine] · [Tests][mz-tests] · [Project documentation][mz-readme] · [Landing page][mz-live] | Owner-authored change refines buyer confirmation and pricing-floor behavior. Publication wording should identify this scope and any teammates. [Contribution][mz-credit] |
| SkillChain | Browser-based, scripted workplace simulation with fictional participants, decisions and traceable feedback. Both the landing and Project Coordinator demo intro rendered. A separate judging proof of concept lives under `poc/`. The inspected root repository metadata lists no license. [Simulation engine][sc-engine] · [Engine tests][sc-tests] · [Public demo][sc-live] · [Repository metadata][sc-meta] | The owner account added the judging prototype and adjusted browser-test downloads. The inspected root simulation engine’s file history attributed its change to the `codex` account. Credit the specific owner commits pending team confirmation. [Judging prototype][sc-credit] · [Test contribution][sc-testcredit] · [Root engine history][sc-history] |

## Writing index

Public DEV API publication dates. Profile and index agreed on six entries. All six article pages or first-party article bodies were inspected. Display titles below normalize emoji, stray Markdown and spacing. Preserve the links and byline. [Author index][articles]

| Published | Article | Portfolio use |
| --- | --- | --- |
| 2026-11-01 | [Animas – Mourning the Dead][an-article] | Ánimas companion, architecture explicitly attributed to the article |
| 2026-10-26 | [SlothSort – Messy files to calm folders][sl-article] | How the author presents the local review workflow |
| 2026-10-19 | [ScopeShield – The Open-Source Scope Creep Detector for Freelancers][scope-article] | Reliable-AI writing, displayed title comes from the post. Current source/license held. |
| 2026-10-11 | [TerraScout – Offline Nature Quest][terra] | Writing archive |
| 2026-10-04 | [LocalHost Journaling With Gemma][journal] | Writing archive |
| 2026-05-30 | [Future of AI – Better Memory over Reasoning][memory] | Opinion and technical writing |

## Decisions before release

Confirm the academic branch or retain “B.Tech”, confirm availability, review a public résumé, choose the intended live project URLs and LinkedIn alias, decide whether to show the dated repository count, and identify each person’s contribution on shared work. Request shareable ScopeShield and Ánimas source, and confirm the intended Skardela case-study revision. The production domain is pending. The [phase plan](../PLAN.md) records the default for each decision.

[gh]: https://github.com/shrguhaneogi-pixel
[api]: https://api.github.com/users/shrguhaneogi-pixel
[list]: https://api.github.com/users/shrguhaneogi-pixel/repos?type=owner&per_page=100
[social]: https://api.github.com/users/shrguhaneogi-pixel/social_accounts
[li]: https://www.linkedin.com/in/shreyasgn
[dev]: https://dev.to/crimsoncodie09
[articles]: https://dev.to/api/articles?username=crimsoncodie09&per_page=100
[bindu]: https://github.com/GetBindu/Bindu/pull/305
[sk-selector]: https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/src/app/pages/home/useCubeRotation.ts
[sk-controls]: https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/src/app/pages/home/SculptureControls.tsx
[sk-daily]: https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/src/app/daily.ts
[sk-loader]: https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/src/app/puzzles.ts
[sk-router]: https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/src/app/routes.tsx
[sk-tests]: https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/src/app/pages/home/PuzzleSculpture.test.tsx
[sk-author]: https://github.com/shrguhaneogi-pixel/skardela/commit/d47de86fbc1fbf5587fb7800f6074e12a780311a
[sk-old]: https://github.com/shrguhaneogi-pixel/skardela/tree/6830659ead18080d84eefb66a0c70bd3d21318fa/src/shared/rubiks-3d
[sk-wrapper]: https://github.com/shrguhaneogi-pixel/skardela/blob/6830659ead18080d84eefb66a0c70bd3d21318fa/src/shared/rubiks-3d/RubiksCubeR3F.tsx
[sk-oldroutes]: https://github.com/shrguhaneogi-pixel/skardela/blob/6830659ead18080d84eefb66a0c70bd3d21318fa/src/app/routes.tsx
[sk-oldloader]: https://github.com/shrguhaneogi-pixel/skardela/blob/6830659ead18080d84eefb66a0c70bd3d21318fa/src/app/puzzles.ts
[sk-olddeploy]: https://github.com/shrguhaneogi-pixel/skardela/blob/6830659ead18080d84eefb66a0c70bd3d21318fa/.github/workflows/deploy-netlify.yml
[sk-ci]: https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/.github/workflows/ci.yml
[sk-run]: https://github.com/shrguhaneogi-pixel/skardela/actions/runs/43668753679
[sk-readme]: https://github.com/shrguhaneogi-pixel/skardela/blob/c95a11668cd6f8fb023a2f41e58fac4d2b51fd57/README.md
[sk-meta]: https://api.github.com/repos/shrguhaneogi-pixel/skardela
[sk-live]: https://skardela.netlify.app/
[sk-alt]: https://skardelame.netlify.app/
[scope-article]: https://dev.to/crimsoncodie09/scopeshield-the-open-source-scope-creep-detector-for-freelancers-32l6
[scope-api]: https://api.github.com/repos/shrguhaneogi-pixel/ScopeShield
[scope-live]: https://scopeshield-app.onrender.com/
[an-article]: https://dev.to/crimsoncodie09/animas-mourning-the-dead-1hmn
[an-api]: https://api.github.com/repos/shrguhaneogi-pixel/-NIMAS
[sl-class]: https://github.com/shrguhaneogi-pixel/SlothSort/blob/cc2596ad7b205fb433be303325f247a85137fd78/slothsort/classifier.py
[sl-config]: https://github.com/shrguhaneogi-pixel/SlothSort/blob/cc2596ad7b205fb433be303325f247a85137fd78/slothsort/config.py
[sl-model]: https://github.com/shrguhaneogi-pixel/SlothSort/blob/cc2596ad7b205fb433be303325f247a85137fd78/slothsort/ollama_client.py
[sl-ui]: https://github.com/shrguhaneogi-pixel/SlothSort/blob/cc2596ad7b205fb433be303325f247a85137fd78/app.py
[sl-plan]: https://github.com/shrguhaneogi-pixel/SlothSort/blob/cc2596ad7b205fb433be303325f247a85137fd78/slothsort/planner.py
[sl-exec]: https://github.com/shrguhaneogi-pixel/SlothSort/blob/cc2596ad7b205fb433be303325f247a85137fd78/slothsort/executor.py
[sl-tests]: https://github.com/shrguhaneogi-pixel/SlothSort/tree/cc2596ad7b205fb433be303325f247a85137fd78/tests
[sl-author]: https://github.com/shrguhaneogi-pixel/SlothSort/commit/9a286c4b2514d53d1144e40cb72467396ff425e3
[sl-readme]: https://github.com/shrguhaneogi-pixel/SlothSort/blob/cc2596ad7b205fb433be303325f247a85137fd78/README.md
[sl-article]: https://dev.to/crimsoncodie09/slothsort-messy-files-to-calm-folders-3ei9
[cc-engine]: https://github.com/shrguhaneogi-pixel/celebrationCopilot/blob/a452490fce9fc0c97e35f87b1da67a1b2682d15f/src/domain/planning-engine.ts
[cc-schema]: https://github.com/shrguhaneogi-pixel/celebrationCopilot/blob/a452490fce9fc0c97e35f87b1da67a1b2682d15f/src/domain/proposal.schema.ts
[cc-tests]: https://github.com/shrguhaneogi-pixel/celebrationCopilot/blob/a452490fce9fc0c97e35f87b1da67a1b2682d15f/tests/domain.test.ts
[cc-ci]: https://github.com/shrguhaneogi-pixel/celebrationCopilot/actions/runs/45058808725
[cc-live]: https://celebration-opal.vercel.app/
[cc-credit]: https://github.com/shrguhaneogi-pixel/celebrationCopilot/commit/0451521cae82be273aba837904511199d0894551
[mz-engine]: https://github.com/shrguhaneogi-pixel/agentmaxx/blob/d1135fa7b272ec32a1262c826e75b0608d6e3009/my-agent/agent/bazaar.ts
[mz-tests]: https://github.com/shrguhaneogi-pixel/agentmaxx/blob/d1135fa7b272ec32a1262c826e75b0608d6e3009/my-agent/tests/bazaar.test.ts
[mz-readme]: https://github.com/shrguhaneogi-pixel/agentmaxx/blob/d1135fa7b272ec32a1262c826e75b0608d6e3009/README.md
[mz-live]: https://agentmaxx-two.vercel.app/
[mz-credit]: https://github.com/shrguhaneogi-pixel/agentmaxx/commit/0b7579c8e444e2c478e4f732348b955f9b661a07
[sc-engine]: https://github.com/shrguhaneogi-pixel/skillchain/blob/1457e17cad1327fc6a768c059bbecbf6d3bd8b2d/lib/engine.ts
[sc-tests]: https://github.com/shrguhaneogi-pixel/skillchain/blob/1457e17cad1327fc6a768c059bbecbf6d3bd8b2d/tests/engine.test.ts
[sc-live]: https://skillchain-iota.vercel.app/demo/
[sc-meta]: https://api.github.com/repos/shrguhaneogi-pixel/skillchain
[sc-credit]: https://github.com/shrguhaneogi-pixel/skillchain/commit/1b0ecefe5f32bacfbbb262a67afe7d439021b3af
[sc-testcredit]: https://github.com/shrguhaneogi-pixel/skillchain/commit/24204906e6ecd27289d173d630b59a4d853c4c75
[sc-history]: https://github.com/shrguhaneogi-pixel/skillchain/commits/1457e17cad1327fc6a768c059bbecbf6d3bd8b2d/lib/engine.ts
[terra]: https://dev.to/crimsoncodie09/terrascout-offline-nature-quest-1en6
[journal]: https://dev.to/crimsoncodie09/localhost-journaling-with-gemma-59f9
[memory]: https://dev.to/crimsoncodie09/future-of-ai-better-memory-over-reasoning-1h2l
