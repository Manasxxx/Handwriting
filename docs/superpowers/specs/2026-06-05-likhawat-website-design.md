# Likhawat Website Design

Date: 2026-06-05
Status: Approved design direction

## Objective

Build a modern, minimal, accessible website for Likhawat that explains graphotherapy in plain language and helps visitors quickly understand:

1. What Likhawat does.
2. What outcomes the practice is designed to support.
3. How sessions work.
4. What the visitor should do next.

The launch site is a premium trust-building and consultation website, not an e-commerce store, medical intake system, or course funnel.

## Audience

The website serves children, students, adults, professionals, older clients, and parents enquiring for children. Sessions are online, predominantly for India but available globally.

The homepage must not visually or verbally suggest that the service is only for children, only for adults, or a medical treatment.

## Design Direction

The approved direction is a clean modern service website with restrained handwriting character.

- Warm paper surfaces make up approximately 60 percent of the experience.
- Deep ink-indigo sections make up approximately 30 percent.
- Terracotta actions and focal accents make up approximately 10 percent.
- The page alternates light and dark sections to create clear reading stages.
- Glass effects are restrained and functional, used only to group information on dark surfaces.
- Borders, labels, and decorative elements are kept sparse.
- The circular handwriting mark provides one subtle recurring gesture rather than repeated ornament.

The visual character should feel calm, current, human, and quietly premium. It must avoid wellness cliches, ornamental Indian motifs, clinical white-and-blue styling, heavy gradients, and excessive animation.

## Typography

### Brand

Qasira is used only for the `Likhawat` brand name in the header, footer, and appropriate brand collateral. It must not be used for headings, body copy, controls, or decorative display text.

The primary logo and wordmark are deliberately prominent in the header.

### Interface and Headings

Use a clean modern sans-serif with open letterforms and even stroke weight for headings and interface copy. The approved prototype uses Avenir Next as the visual direction. For production, use an appropriately licensed web font or a close open-source alternative with similar readability.

Body text must use a highly legible sans-serif with comfortable spacing. Paragraph measure should generally remain below 65 to 75 characters and never depend on fully justified text.

The hero follows a restrained golden-ratio type scale based on an `18px` body size: approximately `11px`, `18px`, `29px`, `47px`, and `76px`. The desktop H1 caps at `76px`; the mobile H1 uses `47px`. Optical adjustments are allowed when needed for legibility, but hierarchy must preserve these proportions.

## Copy Rules

All copy must be outcome-based and easy for a layperson to understand.

- Explain `graphotherapy` immediately when it first appears.
- State what the visitor can understand, practise, or work towards.
- Prefer short sentences and familiar words.
- Use moderate claims such as `designed to support`, `can help with`, and `guided handwriting correction`.
- Do not promise cures, diagnoses, guaranteed change, personality correction, or medical outcomes.
- Do not describe the service as decorative handwriting improvement.

## Header

Use one minimal horizontal row.

- Left: enlarged nib-face logo and enlarged `Likhawat` wordmark in Qasira.
- Right: `How it works`, `Sessions`, `About`, and a primary `Book a consultation` action.
- On mobile: retain the logo and booking path; collapse secondary navigation into a menu.
- Background: warm paper.
- No secondary preparation bar or extra utility row.

## Hero

The hero uses a deep ink-indigo background and a two-column desktop layout.

### Primary column

- Outcome-led H1: `Correct writing patterns. Build steadier habits.`
- Short explanation of guided correction using strokes, spacing, pressure, and slant.
- Primary action: `Book a consultation`.
- Secondary action: `See how it works`.

The headline and explanation must make the service understandable without requiring the visitor to scroll.

The hero follows an F-shaped scanning pattern. The H1 forms the dominant top horizontal line. The explanation and actions sit beneath it on the left to form the shorter second horizontal line and vertical reading edge. The preparation card sits to the right of the supporting content and must not interrupt the headline scan.

### Preparation card

The right column contains one enlarged, restrained glass panel.

- Label: `All you need`.
- Short heading: `Start simply.`
- Main message: `Bring a pen, plain paper, and a clear intention.`
- Explain that no prior assessment is needed.
- State that sessions are online across India and globally.
- Include the circular handwriting mark.

This card remains inside the hero. It must not be moved into the header.

## Homepage Sequence

1. Minimal header.
2. Clarity-first dark hero with preparation card.
3. Light `How it works` section.
4. Warm `Who it is for` section.
5. Definition of graphotherapy and what it is not.
6. Services and consultation paths.
7. Practitioner introduction and credentials.
8. Consent-based results and testimonials.
9. Essential questions presented in context.
10. Final consultation call to action.
11. Footer.

## How It Works

Use a clean continuous three-step row on desktop and a vertical sequence on mobile. Avoid three floating feature cards unless required by the viewport.

1. `Observe`: review current handwriting and understand the client's goal.
2. `Correct`: select specific strokes or patterns for guided correction.
3. `Practise`: repeat short exercises and review progress over time.

Each step has one short paragraph. The section should be understandable through its headings alone.

## Who It Is For

Use a warm paper variation and a simple two-column list or grid.

- Children and students.
- Adults and professionals.
- Parents enquiring for children.
- Online clients in India and globally.

Describe likely goals without promising medical, behavioural, or guaranteed outcomes.

## Responsive Behaviour

- Design mobile-first with a single-column reading flow.
- Keep the hero H1 readable without narrow, fragmented line breaks.
- Stack the preparation card below the main hero copy.
- Convert the three-step method to a vertical sequence.
- Maintain touch targets of at least 44 by 44 pixels.
- Preserve the light-dark-light section rhythm.
- Avoid horizontal scrolling at 200 percent text zoom.

## Accessibility

- Target WCAG 2.2 AA.
- Normal text contrast must be at least 4.5:1.
- Large text contrast must be at least 3:1.
- Do not use color as the only way to communicate meaning.
- Use semantic heading order and descriptive link text.
- Provide meaningful alternative text for informative images and empty alternative text for decoration.
- Respect `prefers-reduced-motion`.
- Keep body copy left-aligned with comfortable line height and measure.

## Motion

Motion is quiet and optional.

- Use a subtle initial entrance and small hover transitions.
- Reserve the circular reveal for one meaningful transition if retained after implementation testing.
- Do not use bounce, continuous parallax, or repeated scroll spectacle.
- Provide a reduced-motion fallback with no loss of content.

## Technical Direction

Use Next.js with TypeScript and a component-based styling system consistent with the final scaffold. The initial implementation should remain statically renderable and avoid unnecessary client-side JavaScript.

Content should be stored separately from layout components where practical so claims, services, and contact details can be revised without restructuring the page.

The supplied logo and Qasira files must be copied into project-owned asset directories. Production images must be optimized, and the Qasira font should be converted to WOFF2 before launch.

## Validation

The skeleton is successful when a first-time visitor can answer the following from the initial viewport:

1. This is a graphotherapy and handwriting correction practice.
2. It works through guided exercises on specific writing patterns.
3. It is designed to support steadier habits, focus, confidence, or self-awareness without promising medical outcomes.
4. A consultation is the first step.
5. Only a pen, plain paper, and a clear intention are needed to begin.

Implementation verification must include linting, type checking, a production build, keyboard navigation checks, responsive layout checks, and contrast review.
