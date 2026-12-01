# Design reference matrix

Observed 2 December 2026, Asia/Kolkata. **Seven accessible, two inaccessible.** “Accessible” here means the requested page rendered for inspection. Accessibility observations below describe the particular controls and states examined.

Fresh, signed-out Chrome sessions used 1440 × 900 desktop and 390 × 844 touch-emulated viewports at 1×. Inspection covered the rendered frame, headings, controls, computed type, the first Tab stop, a sampled hover where possible, a wheel gesture and a touch swipe. Follow-up captures let opening transitions finish. The project skip link and sidebar were activated explicitly. A page whose scene moved at `window.scrollY = 0` is described accordingly. DOM media counts describe elements in the sampled page. Device benchmarks, reduced-motion compliance, full keyboard journeys and screen-reader output are UNVERIFIED. Screenshots are local research evidence in the ignored `private/reference-screenshots/` directory.

## 1 · Raunak Saha — accessible

The signed-out page returned HTTP 200 at both widths. The text reader could not retrieve the URL. [Original site](https://raunaksahahere.github.io/)

| Criterion | Observation |
| --- | --- |
| Identity, hero and color | A warm paper field, black rules, blue italic first name and a lime résumé button frame a desk illustration. The short introduction, work link and contact icons occupy the left side. |
| Typography, grid and spacing | Bricolage Grotesque headings and Geist navigation. The wide hero splits into two columns. The work entries alternate titles and images around a common margin with ample space between projects. |
| Navigation and work | Work, About, Toolbox, Activity, Blog, Contact and Résumé are visible on desktop. The first project spread pairs a product image with an explanation and action. |
| Cursor, hover and motion | The wordmark used a pointer cursor. Its sampled link styles stayed steady on hover. Animated illustration details and a horizontal text band add movement. The wheel moved the document 740 px. The scene uses illustrated elements; the sampled page contained no canvas. |
| Mobile and accessibility | The text leads, with a dedicated résumé icon and labeled menu button. A swipe advanced the document. First Tab reached a visibly outlined skip link. A main landmark was present. |
| Performance and application | The desktop DOM had 29 images and numerous SVGs. Defer offscreen media in our work index. Borrow the visibility of the working links and use original engineering material in the hero. |

[Desktop](../../private/reference-screenshots/raunak-1440.jpg) · [Selected work](../../private/reference-screenshots/raunak-1440-scroll.jpg) · [Phone](../../private/reference-screenshots/raunak-390.jpg)

## 2 · Andrew Reff — accessible

HTTP 200 at both widths. The opening transitioned from a close view of the hole to a playable course. Keyboard activation of the skip link transferred focus to the Mylow case-study link. [Original site](https://andrewreff.com/)

| Criterion | Observation |
| --- | --- |
| Identity, hero and color | A green aerial golf course is both the opening image and the interaction. Cream condensed lettering, yardage and a thin trajectory line establish the scale. |
| Typography, grid and spacing | Big Shoulders Display provides the large case titles, with Söhne and DM Mono in controls and instrument labels. Art reaches the viewport edges. Case cards sit along a horizontal course line. |
| Navigation and work | A first-tee menu, guide and skip-to-work link lead to individual cases. The landing image and printed-card treatment link the metaphor to actual work. |
| Cursor, hover, motion and 3D | The home control reported a pointer on hover. The course reveal and canvas rendering were visible. The shot control describes drag and keyboard input. A swing and score submission were not exercised. Initial wheel input left the document offset at zero. |
| Mobile and accessibility | The course recomposes vertically with a compact readout under the ball and headline. The initial touch swipe left the page offset at zero. First Tab exposed the skip link with a solid outline. Activation landed on a real case link at a document offset of about 3409 px. |
| Performance and application | Eleven canvas elements and 40 images appeared in the desktop DOM. Keep the portfolio’s optional scene isolated and make its bypass lead directly into work. |

[Desktop](../../private/reference-screenshots/andrew-1440-settled.jpg) · [Skip destination](../../private/reference-screenshots/andrew-work.jpg) · [Phone](../../private/reference-screenshots/andrew-390-settled.jpg)

## 3 · Honey — accessible

HTTP 200 at both widths. Browser output and the text version both exposed the opening and numbered service sections. [Original site](https://www.withhoney.com/)

| Criterion | Observation |
| --- | --- |
| Identity, hero and color | A dark suspended object sits above pale two-line copy. A tiny red contact action is the brightest color. The opening uses a large field of black around one message. |
| Typography, grid and spacing | The hero uses Suisse Int’l at a computed 120 px on desktop and 39 px on phone. The thin top row places actions far apart. The centered opening gives way to inset sections and much smaller captions. |
| Navigation and project presentation | The top row offers newsletter and hiring actions. A client-logo strip, numbered service chapters and large media introduce the studio’s work. A dedicated project detail page was not tested. |
| Cursor, hover, motion and 3D | The wordmark sampled as a pointer with steady link styles. The wheel moved the page 740 px into client marks and an inset section. The hero has dimensional imagery. The sampled main document contained videos and an iframe and no canvas. Its rendering technique is UNVERIFIED. |
| Mobile and accessibility | The contact action stays visible, other navigation condenses and the headline retains its two lines. Touch scrolling worked. First Tab reached the wordmark. A main landmark was absent in the sampled DOM. |
| Performance and application | The snapshot contained 42 images and three videos on desktop, 31 images and two videos on phone. Use scale and short copy to carry our section openings and reserve media for evidence. |

[Desktop](../../private/reference-screenshots/honey-1440.jpg) · [After scrolling](../../private/reference-screenshots/honey-1440-scroll.jpg) · [Phone](../../private/reference-screenshots/honey-390.jpg)

## 4 · Fine Thought — accessible

HTTP 200 at both widths. Opening the labeled sidebar exposed the profile and project navigation next to the main composition. [Original site](https://finethought.com.au/)

| Criterion | Observation |
| --- | --- |
| Identity, hero and color | Gray type on charcoal, line numbers, slash marks and a clipped wordmark make the page resemble a typeset technical drawing. A narrow top bar carries the name and two controls. |
| Typography, grid and spacing | Large, tightly spaced sans lettering sits over a fine monospace character grid. Profile labels used the computed code-saver family. Unequal columns and empty cells make the shape of the wordmark legible. |
| Navigation and work | Theme and sidebar buttons occupy the top right. The opened rail exposes profile details and project material, including a project preview. |
| Cursor, hover, motion and 3D | The theme button reported a pointer and unchanged sampled styles. Wheel input shifted the visible composition to profile copy while the document offset stayed zero. The layered scene contained text and SVG. No canvas appeared in the snapshot. |
| Mobile and accessibility | The title and technical grid reframe within a narrow column. Swipe did not change the document offset. The first focusable button had an accessible name and a computed outline of none. The dense character field merits a separate reading-order check. |
| Performance and application | The sampled page had six SVGs and no images or video. Large character grids can still carry layout and assistive-technology costs. Draw our grid as decorative structure and keep captions in ordinary text. |

[Desktop](../../private/reference-screenshots/fine-thought-1440.jpg) · [Scroll state](../../private/reference-screenshots/fine-thought-1440-scroll.jpg) · [Opened sidebar](../../private/reference-screenshots/fine-thought-sidebar.jpg) · [Phone](../../private/reference-screenshots/fine-thought-390.jpg)

## 5 · Propagande Studio — accessible

HTTP 200 at both widths. The text reader could not open the URL. A settled browser capture showed the wordmark, and a later wheel sequence reached the REJOUICE project imagery. [Original site](https://propagande.studio/)

| Criterion | Observation |
| --- | --- |
| Identity, hero and color | White type crosses a full-bleed, grainy blue-black and silver field. Small studio details occupy the top edge and the wordmark spans the frame. |
| Typography, grid and spacing | Lay-Semibold supplies short uppercase section labels around 16 px. The outer text rails leave most of the viewport for imagery. Project identifiers and a strip of small previews sit over a large image. |
| Navigation and work | A persistent project inquiry action accompanies studio, showreel, focus and recognition sections. The project sequence displayed a named work with a vehicle image and a preview strip. |
| Cursor, hover, motion and 3D | A progress intro resolved into a moving typographic reveal. The inquiry link used a pointer. Its sampled styles stayed steady on hover. Wheel gestures advanced the scene while document offset stayed zero. Canvas and video layers were present. The exact 3D engine is UNVERIFIED. |
| Mobile and accessibility | The phone places positioning at the upper left and the inquiry action at the bottom. One canvas was present on phone versus three on desktop. Tab initially reached a focusable div associated with media controls. Full playback and keyboard operation are UNVERIFIED. |
| Performance and application | Six video elements, 48 images and a visible loading sequence make media delivery a material design constraint. Use one purposeful project transition and an immediately available poster. |

[Desktop](../../private/reference-screenshots/propagande-1440-settled.jpg) · [Project view](../../private/reference-screenshots/propagande-work.jpg) · [Phone](../../private/reference-screenshots/propagande-390-settled.jpg)

## 6 · Likely Story — accessible

HTTP 200 at both widths. The black opening frame resolved to a violet studio page. Six named work links were available in the page text. [Original site](https://likely-story.co.uk/)

| Criterion | Observation |
| --- | --- |
| Identity, hero and color | Oversized black and white display words sit against saturated violet. A character and stacked dimensional forms punctuate the type. The showreel thumbnail introduces red and yellow. |
| Typography, grid and spacing | GLD Display measured about 295 px in the desktop hero and 107 px on phone. Agrandir supports navigation and work titles. Offset headline blocks give way to a two-column image and project-list area. |
| Navigation and work | About, Work and Contact are visible. The index pairs named clients with a view action. The showreel is separate from the case links. |
| Cursor, hover, motion and 3D | The sampled header anchor reported a pointer. A named project hover timed out, so its hover effect is UNVERIFIED. The content visibly advanced after wheel input despite a zero document offset. Dimensional artwork was visible. The sampled document had an iframe and no canvas. |
| Mobile and accessibility | The compact navigation persists, the hero stacks and the description sits below it. First Tab reached a logo anchor with empty text content and no computed outline. Its full accessible name was not measured. Two image elements lacked an alt attribute. |
| Performance and application | The page contained 14 images and an iframe. The initial black frame obscured the content until the intro completed. Pair each portfolio work with a distinctive approved still and keep descriptive links visible immediately. |

[Desktop](../../private/reference-screenshots/likely-story-1440-settled.jpg) · [Showreel section](../../private/reference-screenshots/likely-story-1440-scroll.jpg) · [Phone](../../private/reference-screenshots/likely-story-390-settled.jpg)

## 7 · Ranit.exe — accessible

Both anonymous viewports initially received a 403 browser check. The normal browser redirect completed and the actual portfolio returned HTTP 200 at both sizes. The captures show the portfolio itself. [Original site](https://ranit.in/)

| Criterion | Observation |
| --- | --- |
| Identity, hero and color | A pixel avatar, night skyline, green name and outlined stats establish a side-scrolling game. A bright text bubble explains the premise. |
| Typography, grid and spacing | VT323 and Press Start 2P appear in headings and controls. Desktop places the name and metrics on the left and an avatar on the right. Boxed numbers create a compact lower reading band. |
| Navigation and work | Career stages are presented as levels with named level controls. Later chapters describe services and technologies. The work is embedded in a career narrative. Individual case links were not tested. |
| Cursor, hover, motion and 3D | A sampled edge link used a pointer with steady styles. Wheel input triggered a visible rewind transition at a document offset of zero. The screen uses layered pixel scenes and canvas. A real-time 3D model is UNVERIFIED. |
| Mobile and accessibility | Metrics form a two-by-two block above the avatar. Settings and a swipe prompt fit the narrow screen. The swipe left the window offset at zero. Headings and named level buttons exist in the DOM. Keyboard completion and screen-reader parity are UNVERIFIED. |
| Performance and application | Ten canvas elements and over 50 active document animations appeared in each snapshot. Use a short, static sequence of evidence-backed education and contribution milestones in About. |

[Desktop](../../private/reference-screenshots/ranit-1440.jpg) · [Rewind state](../../private/reference-screenshots/ranit-1440-scroll.jpg) · [Phone](../../private/reference-screenshots/ranit-390.jpg)

## 8 · Behance Industrial Design Portfolio — inaccessible

Retried the exact gallery. The text reader returned HTTP 403. Desktop and phone Chrome reported a navigation failure and displayed HTTP ERROR 400. The gallery title, author, works and technical diagrams could not be inspected. [Requested gallery](https://www.behance.net/gallery/248536927/Industrial-Design-Portfolio)

All visual, typography, layout, navigation, hero, work, color, cursor, hover, motion, scroll, 3D, mobile design, accessibility and performance criteria are UNVERIFIED. The 3% influence is reserved. No gallery-specific treatment is attributed to it.

[Desktop access result](../../private/reference-screenshots/behance-1440.jpg) · [Phone access result](../../private/reference-screenshots/behance-390.jpg)

## 9 · Adobe Stock portfolio template — inaccessible

The exact listing produced HTTP 404 in the text reader. Both Chrome viewports received HTTP 403 and an Adobe Stock access restriction. The private notice captures omit lower-page network diagnostics. [Requested listing](https://stock.adobe.com/templates/minimal-graphic-design-portfolio-layout-template/633617353)

Template identity, typography, grid, spacing, hero, work and palette are UNVERIFIED. Listing navigation, cursor, hover, motion, scroll, 3D, mobile behavior, accessibility and performance could not be evaluated. The 4% editorial-grid direction comes from the owner’s brief. No template or preview was acquired for reuse.

[Desktop access notice](../../private/reference-screenshots/adobe-1440-notice.jpg) · [Phone access notice](../../private/reference-screenshots/adobe-390-notice.jpg)
