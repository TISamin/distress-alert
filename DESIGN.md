# Design Brief

## Direction

Minimal Emergency UI — distress call interface prioritizing clarity, accessibility, and instant actionability in high-stress moments.

## Tone

Hospital/safety-system aesthetic — clinical clarity over decoration, every pixel serves immediate comprehension.

## Differentiation

Deep red Emergency Call button as semantic action (not generic primary), mobile-first 48px+ touch targets, dark mode default for crisis calm.

## Color Palette

| Token | OKLCH | Role |
|---|---|---|
| background | 0.14 0.01 260 | Deep charcoal dark |
| foreground | 0.92 0.01 260 | Soft grey text |
| card | 0.18 0.015 260 | Elevated surface |
| primary | 0.72 0.14 260 | Teal accent (secondary actions) |
| destructive | 0.55 0.24 25 | Emergency red button |
| border | 0.28 0.015 260 | Subtle dividers |

## Typography

- Display: Plus Jakarta Sans — app header, section titles
- Body: Figtree — labels, input hints
- Scale: header text-2xl bold, labels text-sm uppercase tracking-wider, body text-base, button text-lg font-bold

## Elevation & Depth

Flat design with subtle 1px borders; no shadows or gradients. Card surfaces use 0.04 L lift from background.

## Structural Zones

| Zone | Background | Border | Notes |
|---|---|---|---|
| Header | bg-card | border-b border-border | App title + navigation |
| Content | bg-background | — | Emergency button centered, full height |
| Settings | bg-card | border-t border-border | Input fields, save button |
| Footer | — | — | Minimal/hidden |

## Spacing & Rhythm

Generous vertical rhythm (gap-6 between sections); 1.5rem padding inside cards; 48px minimum tap target (12px padding on text-base button).

## Component Patterns

- Emergency button: destructive red, 64px height (> 48px), bold text, `active:scale-95`
- Input fields: border-input, 48px height, 12px padding, accessible focus ring
- Cards: bg-card, border-border, rounded-md (8px), no shadow

## Motion

- Entrance: fade-in 200ms on page load
- Hover: 0.2s color fade on interactive elements
- Active: 95% scale on Emergency button press (haptic feedback cue)

## Constraints

- No decorative gradients or animations
- WCAG AAA contrast minimum (0.92 fg on 0.14 bg = 17.5:1 ratio)
- Fonts must load via @font-face from /assets/fonts/
- Dark mode only; no light mode variant
- All buttons and inputs ≥48px tap target

## Signature Detail

Red destructive token for Emergency button — semantic color for life-safety action, not just attention-grabbing.
