---
name: Jayson Caburatan Portfolio
description: A spec sheet for decisions; shipped products and the trade-offs behind them, on deep navy with one gold signal.
colors:
  navy-ground: "#0b0f17"
  navy-band: "#0d121b"
  navy-panel: "#111622"
  navy-panel-raised: "#161c2a"
  hairline: "rgb(243 239 230 / 0.08)"
  hairline-strong: "rgb(243 239 230 / 0.16)"
  bone-ink: "#f3efe6"
  slate-body: "#a3acba"
  slate-muted: "#7d8798"
  steel-vs: "#7f95b5"
  signal-gold: "#e2b93b"
  signal-gold-hover: "#ecc650"
  signal-gold-ink: "#0b0f17"
  nav-glass: "rgb(17 22 34 / 0.78)"
  paper-ground: "#f4f1ea"
  paper-band: "#efebe2"
  paper-panel: "#fbf9f4"
  paper-panel-raised: "#f1ede4"
  paper-hairline: "rgb(11 15 23 / 0.1)"
  paper-hairline-strong: "rgb(11 15 23 / 0.2)"
  paper-ink: "#0f141e"
  paper-body: "#475163"
  paper-muted: "#5f697a"
  paper-vs: "#5a7090"
  paper-gold-hover: "#d6ab2a"
  paper-gold-text: "#8a6610"
  paper-nav-glass: "rgb(251 249 244 / 0.82)"
typography:
  display:
    fontFamily: "Archivo, Geist, sans-serif"
    fontSize: "clamp(3rem, 5.6vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 75"
  headline:
    fontFamily: "Archivo, Geist, sans-serif"
    fontSize: "clamp(2.5rem, 5.2vw, 4rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 75"
  title:
    fontFamily: "Archivo, Geist, sans-serif"
    fontSize: "clamp(1.6rem, 2.8vw, 2.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 75"
  role:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  body-lead:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'ss01', 'cv11'"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'ss01', 'cv11'"
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
  caption:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "'tnum'"
rounded:
  focus: "6px"
  tile: "12px"
  frame: "16px"
  panel: "20px"
  card: "24px"
  portrait: "28px"
  pill: "9999px"
spacing:
  gutter-mobile: "20px"
  gutter: "32px"
  container: "76rem"
  section-mobile: "96px"
  section: "128px"
  rail-gap: "20px"
components:
  button-primary:
    backgroundColor: "{colors.signal-gold}"
    textColor: "{colors.signal-gold-ink}"
    rounded: "{rounded.pill}"
    padding: "0 28px"
    height: "48px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.signal-gold-hover}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-link-pill:
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "36px"
  icon-button:
    textColor: "{colors.slate-body}"
    rounded: "{rounded.pill}"
    size: "40px"
  tech-pill:
    backgroundColor: "{colors.navy-panel-raised}"
    textColor: "{colors.slate-body}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
    height: "28px"
    typography: "{typography.caption}"
  tech-pill-md:
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "36px"
    typography: "{typography.label}"
  card:
    backgroundColor: "{colors.navy-panel}"
    rounded: "{rounded.card}"
    padding: "28px"
  nav-pill:
    backgroundColor: "{colors.nav-glass}"
    rounded: "{rounded.pill}"
    height: "60px"
    width: "76rem"
---

# Design System: Jayson Caburatan Portfolio

## Overview

**Creative North Star: "The Decision Spec Sheet"**

The page reads like an engineer's specification sheet: a deep navy ground, raised panels drawn with single hairlines, and condensed uppercase headings set like stamped part labels. Everything is quiet and measured so the content (live products, dated roles, and the trade-offs behind them) carries the weight. One gold signal marks the action to take and the role held now; nothing else is allowed to be gold.

Depth comes from tone and hairlines, not from decoration. Panels step up one shade from the ground, borders are translucent bone at 8% or 16%, and a single soft drop keeps cards seated without lifting them into a "floating card" aesthetic. Illustrations are line-drawn wireframe diagrams in `currentColor`, so they inherit the panel's ink and work identically in both themes.

The world rejects the generic gradient-hero developer template: no gradient text, no glowing blobs, no neon accents, no emoji. A paper light theme (warm off-white ground, near-black ink) mirrors the dark world token for token; dark is the default.

**Key Characteristics:**
- Deep navy ground with one-shade-up panels and translucent bone hairlines.
- Condensed (75% width) weight-800 uppercase Archivo for every heading; Geist for everything you read.
- One gold signal: primary pills, the current-role dot, selection, and focus rings.
- Pills everywhere you click; large soft radii on panels.
- Line-drawn `currentColor` diagrams, monochrome tech marks.
- Motion is one load stagger and one scroll reveal, both with an expo ease-out, both disabled under reduced motion.

## Colors

A near-monochrome navy-and-bone palette with a single warm gold signal.

### Primary
- **Signal Gold** (#e2b93b): Primary action pills ("Contact me", "Email me"), the current-role timeline dot, text selection, and the focus ring. Hovers to #ecc650 on dark and #d6ab2a on paper. Text on gold is always navy (#0b0f17), in both themes.
- **Gold Text on Paper** (#8a6610): The darkened gold used when gold must be read as text on the light theme (email hover, the "Copied" check), because #e2b93b fails contrast on paper.

### Secondary
- **Steel "vs"** (#7f95b5 dark, #5a7090 paper): Reserved for the word "vs" between the passed-over and chosen option in Engineering Decisions titles. It is the only cool tint in the type system.

### Neutral
- **Navy Ground** (#0b0f17): The page.
- **Navy Band** (#0d121b): Alternating full-width section bands (Decisions, Skills), separated from the ground by hairlines top and bottom.
- **Navy Panel** (#111622): Cards, the contact list, the experience preview.
- **Navy Panel Raised** (#161c2a): Elements nested inside a panel: the chosen diagram tile, row hover, tech pill fill (at 60%).
- **Hairline** (bone at 8%) / **Hairline Strong** (bone at 16%): Every border. Strong is the hover state and the marker for "selected" or "chosen".
- **Bone Ink** (#f3efe6): Headings, names, primary link text.
- **Slate Body** (#a3acba): Running text.
- **Slate Muted** (#7d8798): Meta lines, captions, dates, inactive icons.
- **Paper theme**: Ground #f4f1ea, band #efebe2, panel #fbf9f4, raised #f1ede4, hairlines in navy at 10% and 20%, ink #0f141e, body #475163, muted #5f697a.

### Named Rules
**The One Signal Rule.** Gold appears only on the primary action, the current-role dot, selection, and focus. If a second element on screen is gold for decoration, it is wrong.

**The Hairline Rule.** Borders are always 1px and always translucent ink (8% resting, 16% hover or chosen); never a solid gray, never thicker.

## Typography

**Display Font:** Archivo variable (width axis), fallback Geist, sans-serif. Always set through `.font-display`: width 75%, weight 800, uppercase, tracking -0.012em, balanced wrapping, ink color.
**Body Font:** Geist, fallback ui-sans-serif, system-ui. Stylistic sets `ss01` and `cv11` on globally.
**Mono Font:** Geist Mono, with tabular numerals. Used only for figures that tick or align: job dates, the rail counter ("01 / 07"), and the live local time.

### Hierarchy
- **Display** (800, clamp 3rem to 5.25rem, line-height 0.92): The hero's two-line role headline only.
- **Headline** (800, clamp 2.5rem to 4rem, line-height 0.95): Section titles, each sitting above the split section rule.
- **Title** (800, clamp 1.6rem to 2.25rem, line-height 1.02): Decision card titles; project names at 1.75rem to 2rem with line-height 1; skill group labels at 1.25rem to 1.5rem; the email address (the one sentence-case use of the display face, at clamp 1.6rem to 3.25rem).
- **Role** (Geist 600, 1.375rem to 1.625rem, tracking -0.01em): Experience role lines, with the company in regular weight body color.
- **Body Lead** (Geist 400, 1.0625rem to 1.125rem, line-height 1.625, max 30 to 44rem): Hero intro, experience overviews, contact pitch.
- **Body** (Geist 400, 0.9375rem, line-height 1.625, max about 38rem): Card descriptions, decision explanations, bullet points.
- **Label** (Geist 500 to 600, 0.8125rem): Nav links, pill buttons, meta lines.
- **Caption** (Geist 400, 0.75rem): Small tech pills, "Passed over" and "Chosen", contact row labels.

### Named Rules
**The Stamped Label Rule.** Every heading, from the hero to a skill group, uses the condensed uppercase display face; nothing a visitor reads as prose ever does.

**The Ticking Figures Rule.** Mono is for numbers that count or align (dates, counters, clocks), never for labels or decoration.

## Layout

A single centered container (max 76rem) with 20px gutters on mobile and 32px from 640px. Sections breathe at 96px vertical padding, 128px from 640px, and are divided by full-width hairlines; two sections (Decisions, Skills) sit on the band tone for rhythm.

The hero is a 12-column grid at 1024px and up: copy spans 8 columns, the portrait 4. Section headings put the title left and an optional aside (rail controls or a one-line description) right, aligned to the baseline, above a two-tone rule: a full hairline with a strong segment over its first 36% (max 24rem).

Selected Work breaks the container. At 1024px+ (viewport at least 760px tall, motion allowed) the section pins to the viewport and vertical scroll drives the card track sideways until the last card meets the right gutter, then releases. Elsewhere it is a horizontal scroll-snap rail. Side padding aligns the first card to the container edge, cards at 88vw on mobile, 34rem at 640px, 38rem at 1024px, gaps of 16px rising to 20px. Experience is a left-ruled timeline (11px dots on a strong hairline). Skills is a definition list with a 16rem label column at 1024px. Contact splits 7/5.

Anchor scrolling clears the floating nav with a 6.5rem scroll padding. Breakpoints in use: 640px (`sm`) and 1024px (`lg`).

## Elevation & Depth

Depth is tonal first: ground, band, panel, raised panel, each one step lighter, each edged with a hairline. A single shared shadow seats panels and the nav.

**Shadow Vocabulary**
- **Seat** (dark: `0 1px 0 rgb(255 255 255 / 0.03) inset, 0 24px 48px -24px rgb(0 0 0 / 0.6)`; paper: `0 1px 0 rgb(255 255 255 / 0.6) inset, 0 24px 48px -28px rgb(15 20 30 / 0.25)`): Nav pill, cards, contact list, portrait, phone frames in previews. A faint top highlight plus a long, tight-spread drop.
- **Stack lip** (`--shadow-stack`: `0 -12px 40px -20px rgb(0 0 0 / 0.45)` dark, `0 -12px 32px -20px rgb(15 20 30 / 0.18)` light, layered over Seat): Engineering Decision cards only, so each sticky card visibly overlaps the one beneath it.

The nav and mobile menu add a heavy backdrop blur over translucent panel color.

### Named Rules
**The Seated, Not Floating Rule.** There is one shadow, and it seats an element on the ground; depth beyond that comes from tone, never from stacking more or darker shadows.

## Shapes

Soft, generous rounding. Everything clickable is a full pill (buttons, nav, tech pills, icon buttons, tabs). Containers step down in radius as they nest: portrait 28px, cards and the contact list 24px, the experience preview 20px, preview frames 16px, inner tiles 12px. Focus outlines round at 6px with a 3px offset. Product screenshots sit in a frame inset 24px from the top and sides, with the top corners rounded and the bottom edge bleeding off the frame like a device rising into view.

## Components

### Buttons
Calm, round, and decisive.
- **Primary** (gold pill, 48px high, 28px side padding, 15px semibold navy text): one per region. Hover lightens the gold; active scales to 0.98. In the nav it shrinks to 40px high with 13px text.
- **Outline** (48px pill, 1px strong hairline, ink text, 15px medium): secondary action next to a primary ("Copy email"). Hover turns the border to ink.
- **Link pill** (36px pill, strong hairline, 13px medium ink, leading and trailing icon): "Live" and "GitHub" on project cards. Hover turns the border to ink.
- **Icon button** (40 to 44px circle, hairline border, body-colored icon at 15px): theme toggle, socials, rail arrows. Hover strengthens the border and inks the icon; disabled drops to 35% opacity.
- **Text links**: "Selected work" with an arrow that nudges diagonally on hover; underlined links use a strong-hairline underline (1px, 5px offset) that turns gold on hover.

### Navigation
A floating glass pill, 12 to 16px from the top, max 76rem, 56px high (60px from 640px). Name in the display face on the left, section links at 13px body color in the middle (ink when hovered or when their section is in view), theme toggle and gold "Contact me" on the right. Below 1024px a menu button opens a 24px-radius glass panel listing sections in the display face at 1.5rem.

### Tech Pills
Small 28px pills (12px text, 11px mark) or medium 36px pills (13px text, 13px mark) with a hairline border and raised-panel fill at 60%. Brand marks are monochrome muted by default; on Experience they may take their brand color, unless that color is too dark or too light to read.

### Cards
- **Project card** (24px radius, panel fill, hairline, Seat shadow, 20px padding rising to 28px): display-face name, link pills, a muted domain line, description, tech list, and a 16:10 screenshot frame at the foot. Hover strengthens the border and raises the screenshots.
- **Decision card** (same shell, 32px padding from 640px): title "X vs Y", a pair of diagram tiles (passed over: hairline, muted; chosen: strong hairline, raised fill, ink, with a check), and the context, explanation, and tech list on the right. On desktop the cards stick and stack with a 3.25rem offset per card.

### Contact List
A 24px-radius panel of rows divided by hairlines: a 40px circular icon, a 12px muted label over a 15px ink value, and a trailing arrow or download icon that nudges on hover; rows take the raised fill on hover. The last row carries the timezone and a live mono clock.

### Signature Components
- **Work Rail**: the scroll-snap project rail with a mono "01 / 07" counter and circular arrow buttons in the section heading.
- **Section Rule**: the two-tone rule under every section title.
- **Experience Timeline**: a strong hairline spine with 11px dots; the current role's dot is solid gold, past roles are hollow muted rings.
- **Wireframe Diagrams**: 160 by 96 line drawings at 1.25 stroke, round caps, `currentColor`, secondary strokes at 60% opacity.

## Do's and Don'ts

### Do:
- **Do** set every heading through `.font-display` (Archivo at 75% width, weight 800, uppercase, -0.012em).
- **Do** keep gold (#e2b93b) to primary pills, the current-role dot, selection, and focus; use #8a6610 when gold must be read as text on paper.
- **Do** draw every border as a 1px translucent hairline (8% resting, 16% hover or chosen).
- **Do** put text on gold in navy #0b0f17 in both themes.
- **Do** use Geist Mono with tabular numerals only for dates, counters, and clocks.
- **Do** make interactive elements full pills or circles, and step container radii down as they nest (28, 24, 20, 16, 12px).
- **Do** draw illustrations as line diagrams in `currentColor` so they follow the theme.
- **Do** define every color as a token with both a dark and a paper value; never hard-code a theme color in a component.
- **Do** wrap all motion in the expo ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) and turn it off under `prefers-reduced-motion`.

### Don't:
- **Don't** use gradient text, glowing blobs, neon accents, or the gradient-hero developer template.
- **Don't** add a second accent color or tint sections with gold.
- **Don't** stack heavier or extra shadows; the Seat shadow is the only elevation (plus the stack lip on Decision cards).
- **Don't** set prose, buttons, or labels in the display face; it is for headings, the brand name, and the email address only.
- **Don't** put small uppercase labels or kickers above section titles; the title and its rule open each section.
- **Don't** show brand marks in full color outside the Experience stacks.
