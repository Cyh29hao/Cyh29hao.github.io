# Design

## Source of truth
- Status: Active
- Last refreshed: 2026-08-22
- Primary product surfaces: GitHub account portfolio at `https://cyh29hao.github.io/`.
- Evidence reviewed: `index.html`, `styles.css`, `script.js`, `README.md`, and `assets/previews/*`.

## Brand
- Personality: precise, curious, technically capable, understated, and evidence-led.
- Trust signals: real repository links, live deployments, project screenshots, explicit validation boundaries, and concise factual descriptions.
- Avoid: beige resume layouts, generic card grids, purple/blue AI gradients, neon HUD styling, decorative terminal text, inflated claims, and equal visual weight for every link.

## Product goals
- Goals: make Chen Yunhai's strongest engineering work understandable within ten seconds; connect every capability claim to public evidence; make live work directly accessible; support Chinese and English readers.
- Non-goals: act as a full CV, list every GitHub repository, imitate a sci-fi dashboard, or market unfinished work as production-ready.
- Success signals: visitors can identify the person, three primary technical directions, and the strongest projects in the first viewport; project and live links are obvious; mobile reading remains concise.

## Personas and jobs
- Primary personas: internship or research reviewers, engineering collaborators, lab peers, and open-source visitors.
- User jobs: understand the technical focus quickly, inspect representative work, verify claims, browse the broader repository index, and make contact.
- Key contexts of use: desktop review, mobile link sharing, GitHub profile discovery, and bilingual scanning.

## Information architecture
- Primary navigation: Work, Capabilities, Repository Index, About, and Contact; language and theme controls remain separate utilities.
- Core routes/screens: one static page with deep-linkable sections.
- Content hierarchy: identity and positioning; three visual project signals; selected case studies; evidence matrix; repository index; compact background and contact.

## Design principles
- Evidence before adjectives: show screenshots, repositories, and validation notes before broad skill labels.
- One clear action per level: a single primary hero action, restrained secondary links, and explicit repository/live actions per project.
- Editorial hierarchy over containers: use typography, rules, spacing, and image scale instead of repeated floating cards.
- Technical without costume: mathematical grid, monospace metadata, and signal colors; no neon, fake terminals, or decorative telemetry.
- Tradeoffs: favor readability and direct evidence over dense above-the-fold detail; favor native static performance over framework complexity.

## Visual language
- Color: cold white and near-black foundations; engineering blue as the primary action color; signal orange for status and small emphasis only; paired dark tokens.
- Typography: system sans stack for dependable Chinese/English rendering; system monospace for metadata and technical labels; no external font dependency.
- Spacing/layout rhythm: 8px base rhythm, 12-column desktop grid, wide editorial bands, and a maximum reading measure of roughly 72 characters.
- Shape/radius/elevation: 0-6px radius; hairline or 2px rules; minimal shadows reserved for image lift or sticky navigation.
- Motion: 150-220ms state transitions using opacity and transform only; motion communicates expansion, selection, or theme change.
- Imagery/iconography: actual project screenshots lead; small interface icons use one consistent inline stroke style; no emoji icons.

## Components
- Existing components to reuse: project dataset, filter/search behavior, project screenshots, repository links, live links, and semantic sections.
- New/changed components: compact utility header, bilingual switch, theme button, project signal rail, case-study bands, evidence matrix, repository rows, and concise contact footer.
- Variants and states: light/dark; Chinese/English; selected/expanded project; active filter; empty search; hover/focus/pressed.
- Token/component ownership: CSS custom properties in `styles.css`; content and render logic in `script.js`; semantic structure in `index.html`.

## Accessibility
- Target standard: WCAG 2.2 AA.
- Keyboard/focus behavior: every link, button, filter, theme control, language option, and expandable detail has a visible focus state and logical tab order.
- Contrast/readability: normal text at least 4.5:1; interface boundaries and large text at least 3:1; no information encoded by color alone.
- Screen-reader semantics: sequential headings, labelled navigation and controls, `aria-expanded`, live search result count, descriptive image alternatives, and accessible theme/language labels.
- Reduced motion and sensory considerations: respect `prefers-reduced-motion`; no blinking, parallax, or autoplay motion.

## Responsive behavior
- Supported breakpoints/devices: 375px, 390px, 768px, 1024px, and 1440px; current evergreen browsers.
- Layout adaptations: project signal rail becomes a single-column stack on small screens; case studies and evidence rows collapse without changing reading order; utility navigation remains compact.
- Touch/hover differences: all controls are at least 44px high; actions remain visible without hover; mobile hero keeps two primary actions only.

## Interaction states
- Loading: static first paint; images reserve aspect ratio and lazy-load below the first viewport.
- Empty: repository search shows a factual no-results message and reset action.
- Error: failed project images retain labelled fallback surfaces and links remain usable.
- Success: selected language/theme and expanded details expose semantic state.
- Disabled: not currently required.
- Offline/slow network: core text and local screenshots remain available once the static page is cached by the browser; no third-party UI dependency.

## Content voice
- Tone: concise, factual, technical, and first-person only where it improves clarity.
- Terminology: use Hardware AI, Embedded Systems, Software Tooling, Modeling and Simulation, and AI-assisted Development consistently.
- Microcopy rules: describe what exists and how it can be checked; avoid “passionate,” “cutting-edge,” “expert,” and other unsupported claims.

## Implementation constraints
- Framework/styling system: dependency-free HTML, CSS, and JavaScript deployed from the `main` branch on GitHub Pages.
- Design-token constraints: semantic custom properties must define both light and dark themes; components should not introduce ad-hoc palette families.
- Performance constraints: no framework bundle or font CDN; existing screenshots should reserve dimensions; JavaScript remains deferred.
- Compatibility constraints: Chinese and English text must remain valid UTF-8; local relative asset paths must work at the root domain.
- Test/screenshot expectations: syntax and link checks; desktop and true 390px CDP screenshots; no horizontal overflow; light and dark visual review; production HTTP checks.

## Open questions
- [x] Public contact scope: show email and GitHub only; omit telephone and WeChat from the public site.
- [x] Language scope: switch the full interface and project descriptions between Chinese and English.
- [x] Theme scope: support both light and dark themes with the same information hierarchy.
