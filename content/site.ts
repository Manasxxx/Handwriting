/**
 * All homepage copy lives here, separate from layout components,
 * so claims, services, and contact details can be revised without
 * restructuring the page (per approved design spec).
 *
 * PLACEHOLDER rule: items marked `placeholder: true` await confirmed
 * assets/consent and must not ship to production as-is.
 */

export const brand = {
  name: "Likhawat",
  descriptor:
    "Guided graphotherapy and handwriting correction sessions, online across India and globally.",
};

export const nav = {
  links: [
    { label: "How it works", href: "#how-it-works" },
    { label: "Sessions", href: "#sessions" },
    { label: "About", href: "#about" },
  ],
  cta: { label: "Book a consultation", href: "#consultation" },
};

export const hero = {
  headline: "Correct writing patterns. Build steadier habits.",
  lede: "Likhawat uses guided handwriting exercises to help you work on specific strokes, spacing, pressure, and slant. The practice is structured, personal, and easy to begin.",
  primary: { label: "Book a consultation", href: "#consultation" },
  secondary: { label: "See how it works", href: "#how-it-works" },
};

export const howItWorks = {
  eyebrow: "How it works",
  heading: "A small correction, practised steadily.",
  intro:
    "Sessions are built around observation, guided correction, and repeated practice. Each step has a clear purpose, so you always understand what you are practising and why.",
  prepNote: {
    title: "Bring a pen, plain paper, and a clear intention.",
    body: "No prior assessment is needed. Sessions are available online across India and globally.",
  },
  steps: [
    {
      number: "01",
      title: "Observe",
      body: "We review your current handwriting and understand the goal you want to work towards.",
    },
    {
      number: "02",
      title: "Correct",
      body: "We select specific strokes or patterns and guide you through the correction.",
    },
    {
      number: "03",
      title: "Practise",
      body: "You repeat short exercises consistently and review progress over time.",
    },
  ],
};

export const audience = {
  eyebrow: "Who it is for",
  heading: "Different ages. Different goals.",
  intro:
    "The format changes with the person, while the practice stays calm, clear, and guided.",
  groups: [
    {
      title: "Children and students",
      body: "Attention, writing habits, confidence, and structured practice.",
    },
    {
      title: "Adults and professionals",
      body: "Self-awareness, steadier habits, focus, and personal growth.",
    },
    {
      title: "Parents",
      body: "A clear first conversation before choosing sessions for a child.",
    },
    {
      title: "Online clients",
      body: "Guided sessions across India and globally.",
    },
  ],
};

export const definition = {
  eyebrow: "The practice",
  heading: "What is graphotherapy?",
  paragraphs: [
    "Graphotherapy is a guided handwriting correction practice. It studies specific writing patterns and works with them through repeated, structured exercises.",
    "At Likhawat, the focus is not on making handwriting look decorative. The work is about correcting patterns, building awareness, and practising small changes consistently.",
  ],
  is: {
    title: "What it is",
    items: [
      "Structured handwriting correction",
      "Repeated guided practice",
      "Pattern observation",
      "Progress reviewed over time",
    ],
  },
  isNot: {
    title: "What it is not",
    items: [
      "Not a medical diagnosis",
      "Not a guaranteed cure",
      "Not calligraphy",
      "Not handwriting decoration",
    ],
  },
};

export const services = {
  eyebrow: "Sessions",
  heading: "Begin with a conversation, continue with practice.",
  pricingNote:
    "Pricing is shared after the consultation, based on the session format and recommended plan.",
  items: [
    {
      title: "Consultation",
      body: "A first conversation to understand the goal, explain the process, and recommend the next step.",
      cta: { label: "Book a consultation", href: "#consultation" },
    },
    {
      title: "First graphotherapy session",
      body: "A guided session to observe handwriting patterns and begin structured correction.",
      cta: { label: "Book your first session", href: "#consultation" },
    },
    {
      title: "Ongoing correction sessions",
      body: "A session plan for clients who want continued practice and review over time.",
      cta: { label: "Ask about sessions", href: "#consultation" },
    },
    {
      title: "Parent-guided child sessions",
      body: "For parents enquiring on behalf of children or students.",
      cta: { label: "Start with a consultation", href: "#consultation" },
    },
  ],
};

export const practitioner = {
  placeholder: true,
  eyebrow: "About",
  heading: "Guided by a trained graphotherapy practitioner.",
  paragraphs: [
    "Likhawat is led by [Practitioner Name], a trained graphotherapy practitioner who works with children, adults, students, professionals, and families through structured handwriting correction sessions.",
    "Her approach is warm, patient, and methodical. The work begins with handwriting, but the focus stays on the person behind the page.",
  ],
  placeholderNote:
    "Internal placeholder — awaiting confirmed practitioner name, headshot, and credentials.",
};

export const results = {
  placeholder: true,
  eyebrow: "Results",
  heading: "Real progress, shared with consent.",
  placeholderNote:
    "Internal placeholder — testimonials and anonymised before/after samples are published only with confirmed assets and consent.",
};

export const faq = {
  eyebrow: "Common questions",
  heading: "Essential questions, answered plainly.",
  items: [
    {
      q: "What is graphotherapy?",
      a: "Graphotherapy is a guided handwriting correction practice where specific writing patterns are corrected through structured, repeated exercises.",
    },
    {
      q: "Is this the same as calligraphy?",
      a: "No. Calligraphy focuses on decorative writing. Graphotherapy focuses on correcting handwriting patterns through guided practice.",
    },
    {
      q: "Does it improve handwriting?",
      a: "The focus is not decorative improvement. The focus is handwriting correction, stroke awareness, and repeated practice.",
    },
    {
      q: "Who can attend sessions?",
      a: "Children, students, adults, professionals, and older clients can enquire. The recommended format depends on the person's goal.",
    },
    {
      q: "Is it a medical treatment?",
      a: "No. Likhawat does not diagnose, treat, or cure medical conditions. The practice is offered as a structured complementary handwriting practice.",
    },
    {
      q: "Do I need prior assessment?",
      a: "No. You can begin with a consultation.",
    },
    {
      q: "Are sessions online?",
      a: "Yes. Sessions are available online across India and globally.",
    },
    {
      q: "Is pricing shown on the site?",
      a: "No. Pricing is shared after the consultation based on the session format and recommended plan.",
    },
  ],
};

export const finalCta = {
  heading: "Begin with a consultation.",
  body: "A short consultation helps understand your goal, explain the process, and decide whether graphotherapy sessions are suitable.",
  // External booking/WhatsApp/email destinations are not yet supplied.
  // Internal placeholders only — do not invent live links.
  actions: [
    { label: "Book a consultation", href: "#consultation", primary: true },
  ],
  placeholderNote:
    "Booking, WhatsApp, and email destinations pending — internal placeholder links only.",
};

export const footer = {
  descriptor: brand.descriptor,
  links: [
    { label: "How it works", href: "#how-it-works" },
    { label: "Sessions", href: "#sessions" },
    { label: "About", href: "#about" },
    { label: "Questions", href: "#faq" },
  ],
  legal: `© ${"2026"} Likhawat. All rights reserved.`,
};
