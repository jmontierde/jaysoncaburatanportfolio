---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Home (portfolio)

Scope: `app/page.tsx` and `components/*`. Mode: Experience (portfolio; the work leads, chrome recedes). Audience and proof: see PRODUCT.md.

## Direction contract

THESIS: An engineer's portfolio that reads like a spec sheet for decisions: shipped products plus the trade-offs behind them. Refuses the generic gradient-hero dev template.

OWN-WORLD: Deep navy ground #0B0F17, raised panels #111622 with 1px hairline borders, warm off-white condensed uppercase display (Archivo, wdth 78, wght 800), Geist body in muted slate, Geist Mono for dates only, one gold #E2B93B for primary pills and the current-role dot. Line-drawn wireframe diagrams in currentColor.

STORY: Visitor learns the role in one line, sees the face, scrolls real products with live links, reads three architectural choices, checks dated experience, then emails or downloads the resume.

FIRST VIEWPORT: Floating pill nav. Left 7/12: two-line display headline at max 6rem, three-line intro, gold "Contact me" pill, "Selected work" link, underlined "Download Resume", three circular icon links. Right 5/12: rounded portrait. Primary action is the gold pill.

FORM: Pinned by the user's screenshots. seed: none (pinned) "using the 4 attached screenshots as the exact visual reference for theme, typography, spacing, layout, and component structure".

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: Engineering Decisions cards stack sticky on scroll; Selected Work is a scroll-snap rail with a live counter.
