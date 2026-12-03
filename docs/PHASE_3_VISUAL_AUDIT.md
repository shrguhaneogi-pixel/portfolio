# Phase 3 visual audit

## Accepted release

On 3 December 2026, the clean local baseline was 8d96712. Vercel inspection resolved the production alias to dpl_HSZi68LMFFCLJg3dkNERWzAoefBR, the accepted export of 1a6080d. Chrome rendered the seven pages and the custom 404 on production. Main text matched the local export on all eight. The release and rollback procedure are in the [runtime guide](../README.md).

The review used the three Phase 2.5 homepage captures, the Phase 2 case-study captures, a fresh desktop view of every route, the 26 private reference captures and the four owner-supplied direction images. Seven reference sites had inspectable screens. Four captures show access notices for the two inaccessible listings. The owner’s industrial-design illustration suggests a documentation approach. It supplies no evidence about either restricted listing. [Reference matrix](research/reference-matrix.md)

## Priorities before implementation

| Priority | Observed on the accepted site | Change and reference principle | Intended benefit |
| --- | --- | --- | --- |
| High · project selection | The Work index has two text rows with the same proportions. On Home the monogram is the only illustrated subject. A reader has to click before seeing even a process diagram. | Give the current Skardela selector a real application plate. Give the SlothSort workflow a separately drawn plate. Use Propagande’s allocation of space to the work and Likely Story’s image-to-title pairing. | Readers can distinguish the projects and decide which case to open by sight. |
| High · case-study openings | At 1440 px both titles lead into the same wide black rectangle with three labels. The file organizer graphic omits the boundary between approval and a filesystem check. Neither opening shows the application. Eight nearly identical horizontal chapter strips follow each. | Lead with the artifact, put a dated revision in the caption, place technical explanation alongside its evidence and regroup chapters in their existing reading order. Use an annotated industrial drawing for the process. | The image introduces the actual decision, and its source is within reach. |
| High · first impression | The name and Work action are readable immediately. The hero repeats the masthead initials at large scale. The bright 27 below it outweighs the technical examples further down. On phone the figure and count use much of the distance before Work. | Pair the name with a static mathematical print and a more compact phone composition. Set the record as small dated type beside links into the work and writing. Fine Thought informs the figure’s registration and Honey the headline’s scale. | Visitors see personal identity first and can reach verifiable work without reading the entire page. |
| Medium · narrative and density | The practice band repeats the About capability list. Two equal columns introduce Lab and Writing with the same headline size and very different amounts of material. All lower Home sections rely on text. | Tie the philosophy to one concrete approval sequence. Give the historical Lab entry a dated specimen treatment and the writing a journal index with aligned dates. | Each section offers a different reason to continue reading. |
| Medium · routes and contact | About, Lab and the 404 begin with the same small label, heading and broad paper field. The footer email is easy to find but has about the same emphasis as a project link. | Organize About around education and examples, Lab around one historical study, and 404 around recovery actions. Give the contact address room to close the page. Keep the simple link paths observed in Raunak and the compact chronology from Ranit. | A recruiter can locate education, work, writing or contact by both content and composition. |
| Preserve · access and cost | The native menu, skip target, one main landmark and direct document links already work. Most routes have very little media. The original static figures reserve their space. | Keep the shell behavior, visible focus, high-contrast palette and self-hosted type. Reserve media dimensions and defer offscreen pictures. Andrew Reff’s optional interaction remains a later decision. | Visual changes retain the accepted navigation and delivery properties. |

## Comparison method

The same reviewer scores both versions using the owner’s seven weights. Scores describe editorial judgment. Browser assertions and measured performance are recorded separately. Full-page captures are useful for rhythm and route comparisons. Actual-size crops and browser inspection establish phone legibility and link visibility.

| Criterion | Before | Reason |
| --- | ---: | --- |
| Visual identity and originality | 12 / 20 | Original wordmark and drafting plate give the opening an identity. Little of that graphic language reaches the work itself. |
| Typography and hierarchy | 11 / 15 | Strong name and legible controls. The same display weight and scale recur across unrelated lower sections. |
| Editorial composition | 8 / 15 | Consistent alignment, but repeated two-column arrangements flatten the sequence from selection to evidence. |
| Project presentation | 7 / 20 | Both cases have credible source links and captions. Neither has a product view or a subject-specific drawing. |
| Responsive visual quality | 7 / 10 | Phone reading order works. The figure and credibility strip delay the work, and the case openings lose their horizontal relationships. |
| Professional and recruiter usability | 8 / 10 | Direct navigation, contact, role statements and evidence are already clear. Comparing the work takes an extra click. |
| Design consistency | 8 / 10 | Type, spacing and color are disciplined across the routes. Neither project has an identifiable secondary treatment. |
| **Total** | **61 / 100** | Baseline editorial assessment. |

## Local result

| Criterion | Before → after | Evidence for the second assessment |
| --- | ---: | --- |
| Visual identity and originality | 12 → 16 / 20 | The custom ribbon, the flat-cut SGN and the two distinct project plates carry a recognizable drawing language from the header into the work. The journal uses type alone. |
| Typography and hierarchy | 11 → 12 / 15 | The name, case title and contact address carry the largest type. Technical labels, dates and source revisions remain subordinate and readable. The evidence tables still demand close reading on a phone. |
| Editorial composition | 8 → 12 / 15 | Alternating spreads lead into an approval example, a historical specimen and a dated journal. The case-study outline gives the longer reading column a stable reference point. |
| Project presentation | 7 → 17 / 20 | The actual CSS selector identifies current Skardela. SlothSort shows an illustrated approval boundary and its real intake screen, including a separately captured phone view. The material supports the pre-scan state only. |
| Responsive visual quality | 7 → 8 / 10 | Both project titles precede their figures on phones. The recorded 390 px frame reaches the paper Work section 156 px sooner. Figures and explicit source links add vertical length to the full page. |
| Professional and recruiter usability | 8 → 9 / 10 | Work still names the individual change beside each project. Education has a dedicated dated entry, the case outline links to tests and the footer email is visible at display scale. Recruiter task completion was not measured. |
| Design consistency | 8 → 9 / 10 | The same fonts, gutters, focus treatment and source-caption convention tie the routes together. The project accent stays within its subject. |
| **Total** | **61 → 83 / 100** | One reviewer using the original weights. |

### Screen evidence

At 390 / 768 / 1440 px, the Work surface starts at 941 / 590 / 738 px in the accepted home captures and 785 / 577 / 714 px in the local version. The complete local page measures 3910 / 2671 / 3760 px tall, versus 2921 / 1900 / 2523 px before. These are screenshot coordinates at the recorded viewport sizes. The primary Work and Contact links stay in reach before the project pictures.

The six-width browser matrix checks bounds, short source revisions, image decoding and local requests. The native disclosure, current Work state on both case routes, visible skip link and focus restoration were retained. Actual-size phone review prompted a separate SlothSort capture and a single-line revision column. Layout-shift and load measurements appear in the [progress log](PROGRESS.md).

Private side-by-side views are available for the [desktop opening](../private/evidence/phase-3/compare-home-desktop.jpg), [phone opening](../private/evidence/phase-3/compare-home-phone.jpg), [full homepage sequence](../private/evidence/phase-3/compare-home-sequence.jpg), [Skardela](../private/evidence/phase-3/compare-skardela.jpg) and [SlothSort](../private/evidence/phase-3/compare-slothsort.jpg). Full-page PNGs for Home, Work, both cases, About, Lab, Writing and the 404 at 390, 768 and 1440 px are in the same ignored directory.
