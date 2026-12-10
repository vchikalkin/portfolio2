# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: HR / recruiters and hiring managers evaluating a Senior Frontend / Fullstack candidate (fintech and enterprise background).

Secondary: peers and colleagues who need a short project list and general profile info.

## Product Purpose

Personal portfolio for Vladislav Chikalkin (vchikalkin.dev). Presents role, experience, stack, projects, and contact paths so a visitor can decide to reach out or keep the profile for hiring.

Success for a visit: the visitor messages on Telegram, or downloads the resume. The resume control must stay noticeable and easy to find, but must not outrank the name/role or compete as the first-read focal point.

## Positioning

A compact bilingual (ru/en) personal card for a practicing Senior Frontend / Fullstack engineer, not a marketing landing or agency site. Content is factual career inventory: real employers, real projects, real contact channels.

## Operating Context

- Locales: Russian default (`/`), English (`/en`)
- Themes: light / dark / system (dark default in product)
- Static-friendly Next.js portfolio; optional resume URL via env
- Evaluation happens in a short scan: name and role first, then lists, then contact

## Capabilities and Constraints

- One primary surface: home card (no separate case-study routes today)
- Must keep: tech stack list, employment list, projects list, footer contacts
- Name and profession stay large and leading in the composition
- Blocks may be refreshed or rearranged; list form of content should remain
- Do not fabricate employers, projects, metrics, testimonials, or case narratives
- Resume download depends on `NEXT_PUBLIC_RESUME_URL` when set

## Brand Commitments

- Person: Vladislav Chikalkin / Владислав Чикалкин
- Role framing: Senior Frontend / Fullstack
- Site: https://vchikalkin.dev
- Contact: email, Telegram, GitHub, LinkedIn (and related handles in `config/site.ts`)
- Voice: direct, professional, short; no marketing buzzwords

## Evidence on Hand

- Experience entries in `data/experience.ts` + copy in `messages/{ru,en}.json`
- Project links in `data/projects.ts` + titles in messages
- Skills in `data/skills.ts` + labels in messages
- Contact URLs in `config/site.ts`
- No case-study writeups, testimonials, or performance claims on hand; do not invent them

## Product Principles

1. Hire/contact path first: Telegram and resume beat decorative browsing; resume is visible secondary chrome, not the hero.
2. Truth over theater: only real roles, projects, and links.
3. Scanable inventory: lists stay lists; hierarchy starts with name and role.
4. Bilingual parity: ru and en carry the same facts.
5. Chrome serves the person: locale/theme controls stay secondary to the profile.

## Accessibility & Inclusion

Aim for WCAG AA on the live card (contrast, keyboard focus, text resize). No product-specific assistive requirement beyond that was stated.
