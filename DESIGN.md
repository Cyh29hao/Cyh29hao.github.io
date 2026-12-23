# Design

## Source of truth
- Status: Active
- Last refreshed: 2026-08-26
- Primary product surface: `https://cyh29hao.github.io/`
- Evidence reviewed: the previous site; local writing-profile notes and resume summary; project screenshots; public homepages by Anthony Fu, Evan You, Kailash Nadh, Lee Robinson, Rauno Freiberg, and computer-engineering student Connor Hohlen.

## Brand
- Personality: a student who builds things, writes down what happened, and keeps the useful parts public.
- Trust signals: direct repository links, working live pages, real screenshots, specific tools, and honest limits.
- Avoid: portfolio slogans, numbered sections, status lights, capability matrices, inflated adjectives, fake telemetry, giant type, all-caps metadata, and phrases such as “可复查”“能力与证据”“持续整理中”.

## Product goals
- Goals: let a visitor understand GVC’s work and interests, open the strongest projects, and browse all public repositories without digging through GitHub.
- Non-goals: sell a personal brand, reproduce a resume, turn every repository into a case study, or make the page look like a technical dashboard.
- Success signals: the first screen sounds like a person; project images and links are easy to find; the two live websites open directly; Chinese and English are equally usable.

## Personas and jobs
- Primary personas: internship and research reviewers, classmates, collaborators, and people arriving from the GitHub profile.
- User jobs: get the short introduction, look at recent work, open code or live pages, search the archive, and find the GitHub project entry.
- Key contexts of use: a desktop review, a mobile link shared in chat, and browsing from a GitHub profile.

## Information architecture
- Primary navigation: Projects, All work, About.
- Core route: one static page with section anchors.
- Content hierarchy: short introduction; one interactive spotlight for four recent projects; progressively disclosed repository archive; tools actually used; brief background; contact.

## Design principles
- Write the way a person introduces their own work. Use first person, concrete nouns, and ordinary sentences.
- Let projects carry the page. Screenshots, names, and links come before claims about skill.
- Keep the frame quiet. Navigation and controls should help reading, not become the visual subject.
- Keep one small personal detail or opinion where it is true; remove generic professional language.
- Use progressive disclosure for depth. The first pass stays short; project switching, expansion, search, and random exploration reveal more only when requested.
- Prefer immediate visual clarity over novelty. Selected controls, section boundaries, project titles, and primary links must be identifiable without relying on hover or careful reading.
- Tradeoff: the page gives less “portfolio spectacle” in exchange for a clearer sense of who maintains it.

## Visual language
- Color: neutral paper-white and charcoal; muted green for links and focus; a restrained rust color for occasional secondary emphasis. Dark mode uses the same hierarchy.
- Typography: system sans-serif for dependable Chinese and English rendering. Monospace appears only for compact technical lists.
- Spacing/layout rhythm: 8px base rhythm, 1040px maximum width, 64-72 character reading measure, clear section boundaries, and generous separation between projects.
- Shape/radius/elevation: 6px or less; thin borders; no decorative shadows.
- Motion: 160-200ms for hover, project switching, expansion, and theme state; no parallax, scroll choreography, or automatic carousel.
- Imagery/iconography: real project screenshots. Utility icons follow Lucide stroke geometry.

## Components
- Existing components to reuse: project data, four screenshots, repository and live URLs, search, filters, language preference, and theme preference.
- New/changed components: plain text header; first-person introduction; keyboard-accessible project spotlight; compact archive rows; show-more control; random-project action; simple tools list; short about/contact block.
- Variants and states: Chinese/English, light/dark, visibly selected spotlight project, high-contrast active filter, compact/full archive, expanded notes, empty search, hover, focus, and pressed.
- Token ownership: CSS custom properties in `styles.css`; translations, project data, and rendering in `script.js`.

## Accessibility
- Target standard: WCAG 2.2 AA.
- Keyboard/focus behavior: all controls and links have visible focus; spotlight tabs support arrow keys; expanded project notes and the archive control expose `aria-expanded`.
- Contrast/readability: body text meets 4.5:1; boundaries and large text meet 3:1; text never depends on color alone.
- Screen-reader semantics: sequential headings, labelled controls, live search count, useful image alternatives, and a skip link.
- Reduced motion: disable smooth scrolling and transitions when requested.

## Responsive behavior
- Supported checks: 375px, 390px, 768px, 1024px, and 1440px.
- Layout adaptations: the spotlight tab list becomes a horizontal, scrollable selector above the project panel; navigation trims to essential links; archive actions wrap below titles; controls remain at least 44px high.
- Touch/hover differences: every action is visible without hover; no hover-only content.

## Interaction states
- Loading: static text paints first; images reserve a 16:9 area and lazy-load below the fold.
- Empty: archive gives one short no-results message and a reset button.
- Error: local image availability is tested before publishing; links remain independent of images.
- Success: selected language/theme/filter and expanded notes have semantic state.
- Progressive disclosure: the archive begins with seven projects, shows all matches during filtering/search, and can be expanded or collapsed manually.
- Disabled: not used.
- Offline/slow network: there are no remote fonts, libraries, analytics, or runtime API calls.

## Content voice
- Tone: direct, personal, factual, slightly informal.
- Terminology: use project names and concrete technologies; avoid umbrella labels unless they help filtering.
- Microcopy rules: prefer “我最近在做…” over positioning statements; prefer “代码 / 在线打开 / 展开” over portfolio terminology; do not repeat the same fact as overview, evidence, and capability claim.

## Implementation constraints
- Framework: dependency-free HTML, CSS, and JavaScript on GitHub Pages.
- Tokens: both themes use semantic custom properties; component CSS does not introduce new palette families.
- Performance: no external font or framework; local images declare dimensions; deferred JavaScript.
- Compatibility: valid UTF-8 Chinese and English; relative assets work at the account root.
- Verification: syntax checks, the 19-project contract test, desktop/mobile screenshots, light/dark review, no horizontal overflow, and production HTTP checks.

## Open questions
- [x] Public contact: email and GitHub only.
- [x] Language: the whole page and project descriptions switch together.
- [x] Theme: light and dark both supported.
- [x] Live work: lab website and Minesweeper appear as direct links in the introduction, projects, archive, and README.


## 2026-10-18: optional personal-story opening

The selected brief adds a separate nine-scene cosmic introduction before the existing portfolio. Its expressive light, larger headings and motion are scoped to `#journey` / `j-*`; the existing quiet portfolio keeps its design and information architecture. First visits show the opening, with an always-visible skip link. Saved visitors and deep links enter the portfolio directly; the replay button reopens the story. No automatic page turns or countdown. Chinese and English share the homepage language; reduced motion, keyboard, touch boundaries and native-dialog focus are supported.

Only existing public project descriptions, links and screenshots are used. The owner approved the new first-person copy and publication on 2026-10-18. No private chat, raw logs, source paths, unpublished experimental data or family materials are migrated. The closing choices reuse existing project filters. Storage failures must not block projects or skipping. New files are `journey.css` and `journey.js`; changes to `script.js` only protect preference reads/writes and validate saved language.
