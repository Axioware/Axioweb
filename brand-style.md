# Axioware Brand Style

> A practical snapshot of the brand expressed by the current Axioware website and design tokens. Use this as a working guide; it is inferred from the repository, not a separately approved brand manual.

## Brand at a glance

Axioware presents itself as a capable, modern AI and automation partner. The brand combines technical confidence with approachable, human-centered service: the technology should feel advanced, while the benefits are explained in plain terms and tied to real work such as answering calls, booking appointments, and following up.

**Current website positioning:** AI reception and workflow support for clinics, particularly dental and chiropractic practices. The wider company description also includes voice agents, chatbots, machine learning, and business automation.

**Brand keywords:** intelligent, dependable, clear, efficient, responsive, human-centered.

## Visual identity

### Color palette

The core palette moves from deep navy blue into teal. Light aqua neutrals and white keep layouts open and readable. The values below are the HSL design tokens used by the site.

| Role | Value | Usage |
| --- | --- | --- |
| Primary navy | `hsl(210 70% 25%)` | Main brand color, navigation, links, and strong UI elements |
| Deep navy | `hsl(215 75% 18%)` | Darker emphasis and depth |
| Primary light blue | `hsl(195 65% 40%)` | Supporting blue and gradient transitions |
| Teal accent | `hsl(175 60% 45%)` | Calls to action, highlights, and interactive states |
| Pale aqua | `hsl(180 25% 93%)` | Secondary surfaces and subtle fills |
| Page background | `hsl(180 15% 97%)` | Soft, cool-tinted background |
| Main text | `hsl(200 60% 12%)` | Headings and body text on light surfaces |
| Muted text | `hsl(200 20% 45%)` | Supporting copy and secondary labels |
| White | `#FFFFFF` | Text and surfaces on dark backgrounds |

**Gradient signature:** blend navy into teal for prominent hero areas, brand accents, and selected text treatments. Keep gradients restrained so text remains legible. For standard content sections, use white or pale aqua surfaces.

### Typography

- **Display and headings:** Manrope, with a bold or semibold weight and tight letter spacing.
- **Body and interface text:** Inter, with clear, readable line lengths and regular to medium weights.
- **Hierarchy:** use large, concise headlines; comfortable body copy; and small uppercase, letter-spaced labels sparingly.

The global stylesheet also imports Roboto, while the Tailwind theme assigns Inter and Manrope. Treat Inter and Manrope as the intended system because they are explicitly configured and used through the site’s type classes; consolidate the font loading if the implementation is updated.

### Shape, layout, and effects

- Favor generous spacing, clear alignment, and strong headline-to-copy hierarchy.
- Use rounded cards and pill-shaped calls to action; the shared base radius is 12px, with larger card radii used in places.
- Use subtle cool-toned borders, soft shadows, and occasional teal glow for emphasis.
- Dark navy-to-teal hero sections with white text are a recurring high-impact treatment.
- Keep motion smooth and purposeful: small entrance transitions, gentle hover lifts, and restrained background animation. Respect reduced-motion preferences.

## Voice and messaging

### Voice

- **Direct:** lead with what the product does and who it helps.
- **Practical:** describe outcomes such as answered calls, booked appointments, and fewer missed opportunities.
- **Confident, not inflated:** explain the value without unsupported superlatives or claims that AI replaces human care.
- **Warm and professional:** especially when speaking to clinics and their patients.
- **Plain-spoken:** translate technical capabilities into familiar business language.

### Messaging pattern

1. Name the audience or problem.
2. State the helpful capability in concrete terms.
3. Explain the operational or customer benefit.
4. Offer a clear next step.

**Example in the current site’s style:** “Axioware answers calls, books appointments, and follows up with patients—so your front desk can focus on the people in the practice.”

### Writing guidelines

- Prefer specific verbs: *answer, book, remind, follow up, connect, automate*.
- Keep headlines short and outcome-focused.
- Explain acronyms or technical terms when they matter to the reader.
- Use reassuring, respectful language around patient communication and care.
- Avoid promising guaranteed results, perfect accuracy, or fully autonomous care unless substantiated for the specific offering.

## Calls to action

Use one clear primary action, such as **See how it works**, highlighted in teal on dark backgrounds. A secondary action such as **Book a 15-minute call** can use an outlined or quieter treatment. Keep button labels specific and conversational.

## Logo use

- Use the colored logo on light backgrounds and the white logo on dark navy or gradient backgrounds.
- Preserve the logo’s proportions and provide clear space around it.
- Pair the mark with the Axioware wordmark when there is room; avoid placing it over busy imagery.

## Quick application checklist

- Does the content say who it helps and what it does?
- Are claims concrete and supportable?
- Is navy the visual anchor, with teal used as an accent?
- Are headings in Manrope and body text in Inter?
- Is the page easy to scan, with readable contrast and a single clear primary action?
- Is animation subtle and compatible with reduced-motion settings?

## Source notes

This guide reflects the project’s current CSS design tokens, Tailwind typography configuration, logo variants, homepage hero, and company description in the README. Website positioning can evolve, so check current product messaging before reusing the clinic-specific examples in broader company materials.
