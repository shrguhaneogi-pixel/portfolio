# The Engineering Atelier

**An interactive editorial portfolio for Shreyas Guha Neogi.** A visitor should be able to identify the developer, open a project, inspect its evidence and make contact on the first visit. Industrial Editorial × Computational Modernism appears in the alignment of a drawing, its caption and the implementation it explains.

## Voice and composition

Lead with Shreyas’s name and the editorial title “Software Developer & Creative Technologist”. Set “Built with curiosity. Engineered with intent.” beneath the name. The secondary line, “Where intelligent systems meet thoughtful interfaces.”, fits the About introduction. Give the longer engineering philosophy its own moment beside a concrete example of model output being checked.

Use Paper for reading surfaces and Obsidian for the hero and selected image plates. Place the portrait of the work first. In a case study, this could be an actual puzzle state, a contract quote paired with its validation result, or an approved move from a synthetic file list. Each caption names the version and explains one decision visible in the plate.

## Color

| Token | Value | Use |
| --- | --- | --- |
| Obsidian | `#101112` | Main ink, dark canvas, text on lime |
| Graphite | `#1C1E20` | Dark inset surface, secondary ink on Paper |
| Paper | `#F2F0E9` | Reading canvas, text on dark backgrounds |
| Signal lime | `#C4F36B` | Selected control, active diagram part, focus on dark backgrounds |
| Steel | `#91969C` | Secondary text on dark surfaces, decorative construction lines |

Calculated WCAG contrast for solid token pairs is 16.58∶1 for Paper on Obsidian, 14.66∶1 for Paper on Graphite and 14.74∶1 for Obsidian on lime. Steel text gives 6.34∶1 on Obsidian and 5.61∶1 on Graphite. On Paper, Steel is 2.61∶1 and lime is 1.12∶1. Use Graphite for secondary text, meaningful rules and the focus ring on Paper. Test real states over imagery. Contrast calculations apply only to these solid pairs. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

Limit each project spread to one secondary accent sampled from its approved imagery. Keep all four accents out of the shared navigation. Pair selection, status and validation results with words or shapes.

## Type and rhythm

| Role | Family and weight | Small → wide | Line height |
| --- | --- | --- | --- |
| Name and display | Space Grotesk 600 | 44 → 104 px | 1.00 |
| Section heading | Space Grotesk 500–600 | 32 → 64 px | 1.08 |
| Project title | Space Grotesk 500 | 26 → 44 px | 1.14 |
| Introduction | Manrope 500 | 19 → 24 px | 1.45 |
| Reading text | Manrope 400 | 16 → 18 px | 1.60 |
| Caption and control | Manrope 500–600 | 14 → 16 px | 1.45 |
| Technical label | IBM Plex Mono 400–500 | 12 → 14 px | 1.5 |

Treat these as endpoints for fluid, rem-based sizes. Allow the three-part name to wrap at word boundaries. Keep paragraphs around 55–70 characters wide. Reserve uppercase mono for short functional labels. Self-host the font files used, use system sans and monospace fallbacks, use font swap, and retain each family’s copyright and SIL OFL 1.1 notice. [Space Grotesk license](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/OFL.txt) · [Manrope license](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt) · [IBM Plex Mono license](https://github.com/google/fonts/blob/main/ofl/ibmplexmono/OFL.txt)

## Grid and spacing

| Viewport | Columns | Page inset | Gutter | Typical composition |
| --- | --- | --- | --- | --- |
| Under 768 px | 4 | 20 px, down to 16 at 360 | 12 px | Name, actions, then optional figure. Full-width project still and caption. |
| 768–1023 px | 8 | 32 px | 20 px | Five columns of copy and three of illustration when both remain readable. |
| 1024 px and up | 12 | 48–80 px | 24 px | Seven columns of hero text and five of figure. Reverse the emphasis on the first project spread. |

Center the content area and cap it at 1440 px. Use a spacing scale of 4, 8, 12, 16, 24, 32, 48, 64, 96 and 128 px. Allow 12–16 px between an image and its caption and 48–96 px between projects. Use one-pixel dividers and radii of 0, 4 or 8 px. At 1920 px use the outside margin to frame the page. At phone widths, keep the project result and the link in the same reading order.

## Components and page order

- **Masthead.** Draw an original SGN mark around a common stroke width. Test its silhouette at 16 and 32 px. Pair it with the name where identity could be ambiguous. Omit registration symbols. Use a skip link, persistent named navigation, visible current route, Work, About, Lab, Writing, contact and a direct owner-approved résumé link. The compact menu returns focus to its trigger.
- **Home.** Hero and optional Core → verified credibility strip → Skardela, ScopeShield, Ánimas, SlothSort → engineering philosophy and capabilities → Lab index → selected writing → contact and footer. Use a dated fact or an upstream contribution in the strip. Missing evidence leaves space for the next section. Use the Work link and contact action outside the figure.
- **Work.** Give Skardela a wide introductory plate with space for a version caption. Pair ScopeShield with a legible evidence example, Ánimas with a labeled archive diagram and SlothSort with a before/approval/after sequence. These are art directions. Use a diagram caption whenever the visual is an illustration. Case-study content and publication gates are in the [plan](docs/PLAN.md).
- **Lab and writing.** Use compact rows with title, purpose, contribution or byline, publication date where known and a descriptive link. Show working state and any local runtime requirement with plain text. Keep external reading links distinct from demos.
- **Buttons and links.** Use a filled action for the primary destination and underlined text for secondary destinations. Preserve native keyboard behavior. Give interactive targets a practical 44 px touch area where layout permits and an offset focus indicator with at least 3∶1 contrast. Caption graphics in the document flow.
- **About, contact and 404.** Use a short education entry, one upstream contribution and a link into the writing. Use the approved email link for contact. The 404 provides Home and Work links.

## Computational Core and motion

Plan an original four-part exploded assembly. A flat frame represents Interface, a set of query planes represents Intelligence, a closed shell represents Privacy and a reference grid represents Reliability. Selecting a part reveals a one-sentence explanation and an ordinary case-study link. Map Interface to Skardela, Intelligence to Ánimas, Privacy to SlothSort and Reliability to ScopeShield. Publish each destination only after its case study is eligible.

Start with a static diagram and four labeled DOM controls. Support keyboard selection, focus visibility, touch taps and an optional fine-pointer response. Use a responsive SVG/CSS composition as the baseline. An optional, lazy scene may enhance it after stability and performance checks. Keep a static fallback for absent or lost WebGL contexts. Suspend rendering offscreen or on hidden tabs and dispose of listeners, frames, geometry, textures and materials on unmount.

| Action | Proposed treatment |
| --- | --- |
| Link or button feedback | 120–180 ms color or underline. Retain the same visible feedback for keyboard focus. |
| Heading or project plate reveal | 180–320 ms, once. Keep content readable on first paint and when scripts fail. |
| Technical diagram | Animate a single operation after selection. Expose its result as ordinary text. |
| Pointer embellishment | Fine pointers only. Limit a magnetic offset to about 3 px around a stationary target. Preserve the system cursor on text, inputs and editable areas. |
| Reduced motion | Show the completed frame, instant selections and the same links. Disable idle rotation, magnetic displacement and stagger. |

Use native scrolling. Exclude mandatory loaders, audio, scroll capture, heavy parallax and recruiter chatbots.

## Reference influence

The percentages express the owner’s creative priorities. The observations and private capture index are in the [reference matrix](docs/research/reference-matrix.md).

| Reference | Weight | Translation for this portfolio |
| --- | ---: | --- |
| Fine Thought | 25% | Align labels and technical drawings on a visible structure. Pair restrained mono detail with an emphatic name. |
| Propagande Studio | 20% | Give one project image enough room to resolve before the next. Let motion explain the subject. |
| Raunak Saha | 15% | Offer immediate routes to work and résumé alongside individual positioning. |
| Honey | 12% | Give a concise headline its own space. Use section changes to establish reading rhythm. |
| Andrew Reff | 10% | Carry a personal interaction through to real work. Make the bypass a first-class keyboard path. |
| Likely Story | 6% | Pair a short index with a distinctive, well-captioned image for each selected project. |
| Ranit.exe | 5% | Use short, dated chapters only where material supports them. |
| Adobe Stock template | 4% | The brief proposes editorial grids and negative space. Exact template inaccessible. Treat this as owner direction. |
| Behance industrial portfolio | 3% | Reserved pending gallery access. Original explanatory diagrams may be derived from project code. |

**Do** align a claim with an artifact, show an actual decision, use one accent at a time and keep the text route short. **Avoid** proprietary artwork, copied layouts, decorative badges, percentage skill bars, generic gradients, glass panels and interchangeable card grids.

## Phase 3 editorial treatment

The masthead pairs the original SGN mark with the developer’s name and a static half-twist print. Its drawing field may accommodate a future optional interaction. A complete composition and an ordinary Work link are available in the static document.

Selected work alternates the image and description on wide screens. On phones the project title, summary and case-study link precede the figure. Skardela’s oxide field picks up the selector’s orange controls. SlothSort’s manila paper field carries the file, approval aperture and destination folder. Each opening caption identifies the visual, explains its content and links to a pinned source. An experiment receives its historical date beside its title.

Use the warm paper surface for articles and longer technical reading. Reserve Graphite for the Lab specimen and Signal lime for the masthead drawing, focus, primary action and selected parts of diagrams. The reading column keeps one-click evidence beside each chapter. The contact address closes the page at display scale. [Visual audit](docs/PHASE_3_VISUAL_AUDIT.md) · [Asset provenance](docs/ASSET_PROVENANCE.md)

## Phase 4 · Experimental Interface

The exhibition cover replaces the half-twist masthead print with a cutaway assembly of machined laminations. A lime second line of the name, column registration rules and a restrained green-black field set the cover apart from the Paper reading routes. Four discipline selectors morph the same geometry into an aperture, branch, enclosure or register. Native controls choose those shapes and their related work links on the static page. The renderer draws only while visible and settling. Reduced motion uses the matching prints.

Oxide marks puzzle geometry and manila marks file routing. Actual application captures retain their captions and revisions inside these environments. The cube net, file review and Lab instruments use original diagrams and clearly identified portfolio examples. The type scale can exceed the Phase 3 display cap on an exhibition title. About and Writing return to flat Paper, using the lime education panel and a ruled article index.

On a supported browser, the name enters through two masks, the Work plates reveal a narrow edge during native scrolling and project titles carry across full documents. The contextual reticle augments a fine mouse pointer and its labels describe actual actions. A magnetic arrow moves inside the original link hit area. Keyboard focus and touch operate the underlying controls. See the [creative direction](docs/PHASE_4_CREATIVE_DIRECTION.md) and [reference notes](docs/PHASE_4_REFERENCES.md).
