# Design — Likhawat

Locked design system. Future Hallmark runs read this file first; pages defer
to it. Amend intentionally — the file is the rule. Derived from the approved
design spec (`docs/superpowers/specs/2026-06-05-likhawat-website-design.md`)
and the brand brief (`prod.md`); those documents remain the upstream source
for copy and claims rules.

## System
- Genre · modern-minimal (warm, human, quietly premium — no clinical styling)
- Macrostructure · Approved Likhawat skeleton: minimal header → dark clarity hero (F-pattern, no prep card) → light/dark alternating reading stages → final consultation CTA → footer
- Theme · custom (vibe: "warm paper, ink indigo, quietly premium")
- Axes · light / geometric-sans / chromatic-terracotta
- Colour balance · 60% warm paper · 30% ink indigo · 10% terracotta (accent is action-only; never carpet a section)

## Tokens (canonical · `tokens.css` is the source of truth)
```css
:root {
  --color-paper:       oklch(96.5% 0.010 82);
  --color-paper-2:     oklch(93.0% 0.017 79);
  --color-paper-3:     oklch(91.0% 0.017 76);
  --color-ink:         oklch(28.0% 0.035 252);
  --color-ink-2:       oklch(33.3% 0.040 249);
  --color-ink-3:       oklch(25.1% 0.032 251);
  --color-muted:       oklch(50.4% 0.021 246);
  --color-muted-dark:  oklch(81.9% 0.014 82);
  --color-accent:      oklch(61.5% 0.137 40);
  --color-accent-ink:  oklch(98.0% 0.008 82);
  --color-focus:       oklch(58.0% 0.180 40);

  --font-display: Figtree (next/font, var(--font-sans));
  --font-body:    Figtree;
  --font-brand:   Qasira — the Likhawat wordmark ONLY. Never headings, UI, body.

  /* Type: golden-ratio scale on 18px body — 11 / 18 / 29 / 47 / 76.
     Desktop H1 caps at 76px; mobile H1 47px. Spec overrides the 1.25 default. */
  /* Space: 4-pt scale, --space-3xs (4px) … --space-3xl (96px). */

  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --dur-fast: 180ms;  --dur-base: 240ms;  --dur-slow: 320ms;

  --radius: 9px;  --radius-lg: 14px;
}
```

## CTA voice
- Primary · terracotta fill (`--color-accent`) · radius 9px · 14px 22px · min-height 48px
- Secondary on dark · ghost outline (`--color-ghost-line`) · same radius
- Secondary on light · ink fill (`--color-ink`) · same radius
- Labels (fixed set, sentence case, no exclamation marks): Book a consultation · Book your first session · See how it works · Meet the practitioner · Ask about sessions

## Motion stance
- Quiet and optional: one hero entrance (rise + fade, staggered), small hover transitions. No bounce, no parallax, no scroll spectacle.
- Animate `transform` and `opacity` only; named easings only.
- Reduced-motion fallback · ≤150 ms opacity crossfade, no content loss.

## Copy rules (binding, from spec)
- Outcome-based, layperson-plain. Explain "graphotherapy" on first appearance.
- Moderate claims only: "designed to support", "can help with". No cures, diagnoses, guarantees, personality correction, or medical outcomes.
- No invented metrics, testimonials, credentials, or contact destinations — placeholders are dashed-border `.placeholder-note` blocks, clearly labelled.
- The circular handwriting mark is the one recurring gesture; glass effects only group information on dark surfaces.

## Accessibility floor
- WCAG 2.2 AA · text contrast ≥ 4.5:1 (≥ 3:1 large) · touch targets ≥ 44px
- Semantic heading order, descriptive links, `:focus-visible` ring (instant, never animated)
- No horizontal scroll at 200% zoom · `overflow-x: clip` on html/body

## Exports
`tokens.css` (project root, imported by `app/globals.css`) is the source of
truth. For Tailwind v4 `@theme`, DTCG `tokens.json`, or shadcn/ui CSS
variables, ask "extend design.md with Tailwind exports" (or the format you
want).
