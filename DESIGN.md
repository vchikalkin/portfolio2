---
name: vchikalkin.dev
description: Clean engineer calling card — name and role first, scannable lists, no distraction
colors:
  background-light: "#f2f3f5"
  foreground-light: "#15171a"
  background-dark: "#09090b"
  foreground-dark: "#fafafa"
  primary: "#5c1285"
  primary-dark: "#9b35e8"
  primary-foreground-light: "#faf5ff"
  primary-foreground-dark: "#09090b"
  accent-light: "#5c1285"
  accent-dark: "#9b35e8"
  secondary-light: "#e8eaed"
  secondary-dark: "#18181b"
  muted-foreground-light: "#5c6370"
  muted-foreground-dark: "#a1a1aa"
  border-light: "#d7dbe0"
  border-subtle-light: "rgba(21, 23, 26, 0.12)"
  border-subtle-dark: "rgba(255, 255, 255, 0.1)"
  destructive: "#b42318"
  surface-light: "#ffffff"
  surface-dark: "#18181b"
  ring: "#5c1285"
  ring-dark: "#9b35e8"
typography:
  display:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "IBM Plex Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.25
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
rounded:
  sm: "0.125rem"
  md: "0.375rem"
spacing:
  page-x: "1.25rem"
  section-gap: "2rem"
  list-gap: "1rem"
components:
  toggle-active:
    backgroundColor: "{colors.foreground-light}"
    textColor: "{colors.background-light}"
    rounded: "{rounded.md}"
  link-accent-hover:
    textColor: "{colors.primary}"
---

# Design System: vchikalkin.dev

## Overview

**Creative North Star: "Чистая визитка инженера"**

This site is a personal calling card for a Senior Frontend / Fullstack engineer. An HR visitor of any technical depth should understand who this is, what they do, and where to click within the first seconds. Orientation should feel familiar and calm: home, not a showroom.

Craft shows in typography pairing, spacing, and a quiet purple accent on interaction: link text shifts to solid purple on hover, never neon fills or gradient effects. Density stays low; lists stay lists; chrome (locale, theme) recedes behind the person.

**Key Characteristics:**
- Name and profession lead at large display scale
- Accent is a solid purple on hover with a plain underline
- Flat surfaces; depth via contrast and borders, not shadows
- Bilingual, light/dark parity
- No distractors: no fake stats, no hero collage, no motion noise

## Colors

Cool neutrals with a restrained purple accent on interactive text. Light and dark themes share roles; values swap. No gradients, cyan, sunsets, or glow fills.

### Primary
- **Purple accent:** light `#5c1285`, dark `#9b35e8` — applied to link text on hover/focus via `text-accent`, with underline only in that state.
- Focus ring uses the same purple in each theme.

### Neutral
- **Cool Paper** (`#f2f3f5`): light page background
- **Ink** (`#15171a`): light primary text
- **Near Black** (`#09090b`): dark page background
- **Snow** (`#fafafa`): dark primary text
- **Mist Label** (`#5c6370` / `#a1a1aa`): secondary copy, section labels
- **Hairline** (subtle borders ~12% ink / 10% white): dividers between inventory blocks

### Named Rules
**The Quiet Accent Rule.** The purple accent appears only on hovered/focused link text. No large fills, sunsets, neon grids, or gradients. If the accent dominates a viewport, pull it back.

**The Instant Read Rule.** Color must never compete with the name/role block or bury the contact path (Telegram / resume).

## Typography

**Display Font:** Source Serif 4 (Georgia fallback)  
**Body Font:** IBM Plex Sans (system-ui fallback)  
**Mono Font:** IBM Plex Mono (dates and tabular bits)

**Character:** Editorial serif for the person; industrial sans for the inventory. The pairing is the identity motif — restrained, professional, slightly warmer than pure tech-mono sites.

### Hierarchy
- **Display** (medium, ~3–4rem → up to ~6rem on md+, line-height 1): the name only
- **Body** (regular, 1rem–1.125rem, relaxed leading): tagline / profession under the name
- **Title** (medium, ~0.875rem): list item titles (employer, project)
- **Label** (medium, 0.75rem, muted): section headings (Experience, Stack, Projects)
- **Mono label** (0.75rem, muted, tabular-nums): employment periods

### Named Rules
**The Name First Rule.** Nothing in the first viewport outranks the display name and profession line in size or weight.

## Layout

Single-column on small screens; on `md+` a three-column inventory grid (Experience / Stack / Projects) under a hairline divider. Page uses horizontal padding (`px-5` → `sm:px-8` → `lg:px-12`), safe-area insets, and a centered `max-w-5xl` main column. Desktop currently locks to viewport height (`lg:h-dvh`); refinement may prefer scroll over clip when content overflows.

Density is airy: large type, modest list gaps, footer separated by another hairline. Header chrome stays top-leading (locale + theme); contact lives in the footer list.

## Elevation & Depth

Flat by default. No shadow vocabulary. Separation comes from background vs surface tokens, muted labels, and `border-subtle` rules. Active toggle state inverts foreground/background for a hard, readable selected chip — not a lifted card.

### Named Rules
**The Flat-By-Default Rule.** Do not introduce ambient shadows, glow, or glass to “add depth.” If elevation is needed later, it must be a deliberate state, not a default.

## Shapes

Small radii only: roughly `rounded-sm`–`rounded-md` on toggles and skill chips. No pills-as-identity, no oversized rounded cards. Borders are 1px hairlines using subtle tokens.

## Components

### Segment toggles (locale / theme)
- **Shape:** compact control group, `rounded-md` shell, `rounded-sm`/`md` items, tight gap
- **Active:** inverted ink/paper (`.toggle-active`)
- **Inactive:** muted text; soft secondary hover fill
- **Feel:** restrained segments; icon-only theme buttons need clear accessible names (already present)

### Skills
- **Style:** plain muted text in a wrap row — inventory labels, not chips or buttons

### Text links (projects, contact, experience)
- **Default:** inherit / foreground weight
- **Hover / focus:** solid purple (`text-accent`) + plain underline
- **Hit area:** padding + matching negative margin so targets grow without changing list gaps

### Page chrome
- Header: locale + theme; resume link (when env provides URL) as visible secondary action — clear weight/underline affordance, never larger or louder than the display name
- Footer: email, Telegram, GitHub, LinkedIn as a simple wrap row

## Do's and Don'ts

### Do:
- **Do** lead with large name + profession before any inventory.
- **Do** keep Experience, Stack, Projects, and footer as clear lists.
- **Do** preserve bilingual parity and working light/dark themes.
- **Do** use the purple accent sparingly for interaction feedback.
- **Do** make Telegram and resume easy success paths when present; resume stays clearly findable without stealing the first-read focus from name/role.

### Don't:
- **Don't** stack distractors (stats strips, fake testimonials, decorative grids, glass, glow).
- **Don't** bury contact under secondary marketing sections.
- **Don't** replace list inventory with card grids or bento for their own sake.
- **Don't** outshine the person with chrome, motion, or ornamental UI.
- **Don't** invent case studies, metrics, or claims not in product evidence.
