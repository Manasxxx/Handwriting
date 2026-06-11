# Likhawat Website Handoff

Last updated: 2026-06-11
Handoff status: Phase 1 homepage implemented; hero logo and page margin awaiting visual review

## Read First

Before continuing, read:

1. `prod.md` (including the new section 39 addendum)
2. `context.md`
3. `docs/superpowers/specs/2026-06-05-likhawat-website-design.md`
4. `design.md` (locked design system)

This file describes the latest work and should be rewritten at the end of the next meaningful session.

## Previous Session

Completed:

- Scaffolded the application: Next.js 16 + TypeScript, app router, CSS Modules, static-renderable, no client-side JavaScript.
- Copied brand assets into `public/brand/` and Qasira TTF into `app/fonts/`.
- Chose Figtree (next/font) as the production sans for headings, UI, and body — the open-source Avenir Next alternative the spec called for. Qasira remains brand-name only.
- Implemented the full approved homepage sequence as components: Header, Hero, HowItWorks, Audience, Definition, Services, Practitioner (+Results placeholder), Faq, FinalCta, Footer.
- Separated all copy into `content/site.ts`; placeholders (practitioner, testimonials, booking destinations) are clearly labelled dashed notes, nothing invented.
- Locked the design foundation: `tokens.css` at project root (canonical OKLCH tokens, exact conversions of the approved hex palette, imported by `app/globals.css`) and `design.md` (genre, theme, CTA voice, motion stance, copy rules, accessibility floor). `.hallmark/` records design-tool memory.
- User-directed changes late in session: primary pen logo placed in the hero right column (circular crop, ring, screen blend) and the whole page shifted to a left-biased container margin (`min(3vw, 40px)` left, auto right). Both provisional.
- Clarified the reveal effect: client described a square expanding window into the next section; `prod.md` section 12 specifies a circular iris. Shape decision pending; not implemented.
- Appended `prod.md` section 39 (implementation addendum) recording all of the above.

Decisions made:

- Spec supersedes `prod.md` section 7 font roles (single sans hierarchy, Figtree).
- Tokens are the single styling source of truth; component CSS references tokens by name only.

## Current Repository State

- Branch: `main`, pushed to `origin/main`.
- `npm run dev` serves the full homepage at `http://localhost:3000`.
- Verification this session: `tsc --noEmit` passes; dev server compiles clean. Production build, lint setup, accessibility/keyboard/contrast checks, and automated tests not yet run — ESLint was not scaffolded.
- Known issues / provisional items:
  - Hero pen logo treatment (JPEG with `mix-blend-mode: screen` on ink) may look washed; may need a background-cut transparent asset.
  - Left-biased page margin awaiting client sign-off.
  - Mobile nav hides secondary links instead of collapsing into a menu (spec asks for a menu).
  - Qasira still loads as TTF; convert to WOFF2 before launch.
  - Logos are unoptimized JPEGs.

## Queued For Next Session

1. Client visual review of hero pen logo and left-biased margin; adjust or revert.
2. Decide reveal shape (square window vs circular iris per `prod.md` 12) and implement once, hero → How it works, with reduced-motion fade fallback.
3. Mobile navigation menu (collapse secondary links properly).
4. Convert Qasira to WOFF2; optimize logo images (consider background-cut PNG/SVG of the nib-face mark for dark surfaces).
5. Add ESLint, run a production build, and run keyboard, contrast, and responsive checks (320/375/414/768) — record results here.
6. Optional polish pass: full slop-test against `design.md`.

## Deferred Until Inputs Arrive

- Practitioner section with real name, biography, headshot, and credentials.
- Real testimonials and before/after samples (consent required).
- Live booking, WhatsApp, email, phone, and social destinations.
- Privacy wording tied to the selected booking tool.
- Final production domain and deployment setup.

## Implementation Guardrails

- Before every push, review and update `prod.md`, `context.md`, and `handoff.md` as needed.
- Every handoff must record completed work, verification results, unresolved issues, and the next-session queue before push.
- Do not reintroduce the removed `All you need` hero card.
- Keep pen-and-paper guidance in or adjacent to `How it works`.
- Do not reintroduce the removed category line above the hero headline.
- Preserve the F-shaped scan in the hero copy column and the clean mobile stack.
- Keep Qasira exclusive to the brand name.
- Do not invent proof, credentials, contact information, or live booking URLs.
- Keep copy outcome-led, plain, and moderate in its claims.
- Style through `tokens.css` names only; no raw colour values in component CSS.
- Update this handoff with exact files changed, verification run, unresolved issues, and the next queue before ending the next session.

## Session-End Handoff Template

Replace the operational sections above with current information using this structure:

```md
## Previous Session
- What was completed
- Decisions made
- Files and commits created

## Current Repository State
- Branch and Git state
- What runs now
- Verification results
- Known issues

## Queued For Next Session
1. Highest-priority next action
2. Following implementation tasks

## Deferred Until Inputs Arrive
- Missing content, assets, or external decisions
```
