# Likhawat Website Context

Last updated: 2026-06-11
Project stage: Phase 1 in progress; scaffold and design foundation built, homepage implemented and under visual review

## Purpose

This file records durable project context and working rules. It should remain concise and current.

Every session in this repository must begin by reading these files in order:

1. `prod.md`
2. `context.md`
3. `handoff.md`

Every session that changes the product, design, code, or plan must update `context.md` when durable decisions change and update `handoff.md` before ending.

Before every Git push, review `prod.md`, `context.md`, and `handoff.md`. Update all three when their information has changed, commit the documentation with the related work, verify the repository state, and only then push. A push is not complete if the remote repository lacks the latest product decisions or handoff.

## Canonical Documents

- `prod.md`: canonical product brief, brand system, claims rules, content direction, site requirements, and execution guardrails.
- `context.md`: stable project state, approved decisions, conventions, and repository working rules.
- `handoff.md`: latest-session summary, unresolved items, queued work, and next-session plan.
- `docs/superpowers/specs/2026-06-05-likhawat-website-design.md`: approved skeleton design specification.

If these documents conflict, resolve the conflict deliberately and update all affected documents. Do not silently choose one.

## Current State

- The homepage skeleton and design direction are approved and implemented.
- Next.js 16 + TypeScript scaffold exists (app router, CSS Modules, static-renderable, no client JS).
- Full homepage sequence implemented as components under `components/`, with all copy separated into `content/site.ts`.
- Design foundation is locked: `tokens.css` (canonical OKLCH tokens at project root, imported by `app/globals.css`) and `design.md` (locked design system). `.hallmark/` holds design-tool memory.
- Production fonts: Figtree (headings/UI/body, via next/font) and Qasira (brand name only, local TTF; WOFF2 conversion still pending).
- Brand assets copied into `public/brand/`; Qasira into `app/fonts/`.
- Practitioner, testimonials, and contact CTAs render as clearly labelled dashed placeholder notes; no invented content.
- Hero contains the primary pen logo on the right and the page uses a left-biased container margin — both are provisional pending the client's visual review.
- No tests or deployment configuration exist yet.
- The live browser view used during design was a temporary brainstorming artifact under `.superpowers/` and is intentionally ignored by Git.
- The source asset folder is `/Users/manassrivastava/Desktop/Handwriting Website Assets`.

## Approved Skeleton

### Visual Direction

- Modern, accessible, clean, and minimal.
- Warm and human without wellness cliches or medical coldness.
- Approximately 60 percent warm paper, 30 percent ink indigo, and 10 percent terracotta.
- Light header, dark hero, then light explanatory content.
- Restrained glass effects only when they improve grouping or comprehension.
- Avoid excessive borders, labels, ornament, animation, gradients, and card grids.

### Header

- One minimal row.
- Enlarged primary nib-face logo and `Likhawat` wordmark on the left.
- Qasira is used only for the `Likhawat` brand name.
- Minimal navigation and a consultation action on the right.

### Hero

- Dark ink-indigo background.
- Copy column keeps the F-shaped desktop scan pattern; per user direction (2026-06-11) the primary pen logo now sits on the right, making the hero two-column on desktop. Treatment provisional pending visual review.
- Outcome-led headline: `Correct writing patterns. Build steadier habits.`
- Modern readable sans-serif heading direction, based on Avenir Next or an appropriately licensed/open-source equivalent.
- Short plain-language explanation and two actions.
- The large `All you need` glass card was removed from the hero.

### Following Section

- `How it works` follows the hero on a warm-light surface.
- Three steps: Observe, Correct, Practise.
- Pen-and-paper guidance appears here as a compact preparation note:
  `Bring a pen, plain paper, and a clear intention.`
- The circular handwriting mark may accompany this preparation note.

### Copy

- All copy must be outcome-based and easy for a layperson to understand.
- Explain graphotherapy immediately in plain language.
- Use moderate, non-medical claims.
- Do not promise cures, diagnoses, guarantees, personality correction, or trauma healing.
- Do not frame graphotherapy as decorative handwriting improvement.

## Assets

Available source assets:

- `Primary Logo.jpeg`: nib-face primary mark.
- `Secondary Logo.jpeg`: circular handwriting mark.
- `Qasira.ttf` and `Qasira.otf`: brand-name font only.
- `Likhawat prod.md`: original external brief, now imported as repository `prod.md`.

Production setup should copy required assets into project-owned public/font directories, optimize raster images, and convert Qasira to WOFF2 before launch.

## Intended Technical Direction

The approved specification recommends:

- Next.js
- TypeScript
- Static rendering wherever practical
- Minimal client-side JavaScript
- Component-based styling consistent with the final scaffold
- Content separated from layout where practical
- WCAG 2.2 AA target

This technical stack has not yet been scaffolded. Confirm current stable package versions during implementation rather than relying on versions written in an older plan.

## Working Rules

- Before every push, review and update `prod.md`, `context.md`, and `handoff.md` as needed.
- Record completed work, verification results, unresolved issues, and the next queue in `handoff.md` before pushing.
- Keep the Git working tree clean and ensure all intended repository changes are committed before pushing.
- Preserve the approved design direction unless the user explicitly changes it.
- Keep implementation conservative and component boundaries clear.
- Treat `prod.md` as the product source of truth.
- Never use Qasira for H1, section headings, body copy, buttons, or navigation.
- Do not collect sensitive, health, handwriting-upload, or child-related details on the website at launch.
- Do not publish testimonials, credentials, samples, or client proof without confirmed assets and consent.
- Pricing remains hidden.
- External booking, WhatsApp, email, and phone destinations are not yet supplied; use clearly identified internal placeholders during development, not invented live links.
- Run appropriate lint, type-check, test, build, accessibility, and responsive checks before claiming implementation is complete.

## Open Inputs

The project still needs:

- Practitioner name, biography, headshot, credentials, and training-body details.
- Real contact details and booking destination.
- Approved testimonials and handwriting samples with consent.
- Final social links and domain.
- Final privacy requirements for any external booking tool. (Production fonts are decided: Figtree + Qasira.)
- Decision on the hero-to-method reveal shape: square expanding window (client description, 2026-06-11) vs circular iris (`prod.md` section 12). Implementation deferred until decided.
- Visual sign-off on the hero pen logo treatment and the left-biased page margin.
