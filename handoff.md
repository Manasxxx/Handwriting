# Likhawat Website Handoff

Last updated: 2026-06-05
Handoff status: Skeleton and continuity workflow approved; ready for implementation planning and scaffold

## Read First

Before continuing, read:

1. `prod.md`
2. `context.md`
3. `docs/superpowers/specs/2026-06-05-likhawat-website-design.md`

This file describes the latest work and should be rewritten at the end of the next meaningful session.

## Previous Session

The previous session focused entirely on discovery and skeleton design.

Completed:

- Inspected the supplied product brief, logos, and Qasira font files.
- Established that Qasira is only for the `Likhawat` brand name.
- Tested several homepage structures and selected a modern minimal direction.
- Finalized a minimal light header with enlarged logo and wordmark.
- Finalized a dark, clarity-first hero with an F-shaped desktop scan pattern.
- Removed the category line `Online graphotherapy for children and adults` from the hero.
- Selected the outcome-led hero headline `Correct writing patterns. Build steadier habits.`
- Removed the large `All you need` glass card from the hero.
- Moved the useful pen-and-paper guidance into the following `How it works` section as a compact preparation note.
- Finalized the three-step method: Observe, Correct, Practise.
- Adopted a 60-30-10 colour balance: warm paper, ink indigo, terracotta.
- Added the rule that all copy must be outcome-based and easy for a layperson to understand.
- Wrote and committed the approved skeleton specification.
- Imported the full product brief into the repository as `prod.md`.
- Created `context.md` and `handoff.md` for continuity.
- Established a mandatory pre-push workflow: review and update `prod.md`, `context.md`, and `handoff.md`, commit all intended changes, verify the repository, and then push.

## Current Repository State

- Branch: `main`
- The local branch contains the approved design and continuity-document commits being prepared for push to `origin/main`.
- The repository has no application scaffold yet.
- The temporary live design companion is ignored through `.gitignore`.
- The current production-tracked artifacts are documentation only.

Relevant commits before this handoff:

- `56013d5` Document approved Likhawat website design
- `5c1089d` Refine Likhawat hero typography
- `64822c4` Refine Likhawat hero scan pattern
- `2e615b4` Move preparation guidance below hero

## Approved Course Of Action

Build the website from the approved skeleton without expanding scope prematurely.

Phase 1 should produce a polished, responsive homepage skeleton with real brand assets and accurate content structure. It should not attempt to finish missing practitioner content, testimonials, booking integration, or supporting pages with invented information.

## Queued For Next Session

1. Create a detailed implementation plan from the approved design specification.
2. Scaffold the application using Next.js and TypeScript.
3. Establish global tokens for the approved colours, spacing, typography, radii, and responsive breakpoints.
4. Copy and optimize the two supplied logo assets into the app.
5. Convert and load Qasira as a brand-only web font.
6. Implement the minimal responsive header.
7. Implement the dark F-shaped hero with outcome-led copy and actions.
8. Implement the light `How it works` section with Observe, Correct, Practise and the compact pen-and-paper note.
9. Implement the initial `Who it is for` section.
10. Add focused automated checks for rendering, content presence, and responsive behavior.
11. Run lint, type-check, tests, build, keyboard checks, contrast checks, and responsive verification.

## Deferred Until Inputs Arrive

- Practitioner section with real name, biography, headshot, and credentials.
- Real testimonials and before/after samples.
- Live booking, WhatsApp, email, phone, and social destinations.
- Privacy wording tied to the selected booking tool.
- Final production domain and deployment setup.

## Implementation Guardrails

- Before every push, review and update `prod.md`, `context.md`, and `handoff.md` as needed.
- Every handoff must record completed work, verification results, unresolved issues, and the next-session queue before push.
- Do not reintroduce the removed `All you need` hero card.
- Keep pen-and-paper guidance in or adjacent to `How it works`.
- Do not reintroduce the removed category line above the hero headline.
- Preserve the F-shaped desktop scan and clean mobile stack.
- Keep Qasira exclusive to the brand name.
- Do not invent proof, credentials, contact information, or live booking URLs.
- Keep copy outcome-led, plain, and moderate in its claims.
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
