---
name: "NyayTrack Design System"
description: "An accessible, reassuring civic-tech design system for tracking Indian court cases in English and Hindi."
---

## Overview

NyayTrack is a public-service-inspired legal tracking platform built for elderly citizens, first-time web users, ordinary citizens, and lawyers across India. The interface prioritizes clarity, warmth, and immediate comprehension over visual density.

- **Brand Personality:** Reassuring, trustworthy, patient, and plain-spoken—combining the authority of an official public portal with the friendliness of a personal digital assistant.
- **Design Style:** Minimalist Civic Modernism. Generous whitespace, soft off-white surfaces, crisp white elevated cards, clear typographic hierarchy, and simple line icons.
- **Accessibility First:** Large readable text, high-contrast navy and muted teal actions, obvious button affordances, and bilingual English/Hindi support.
- **Do's and Don'ts:**
  - **Do** use generous padding, clear 1px borders or subtle shadows, and plain language.
  - **Do** make the next court hearing date the most visually prominent datum on case views.
  - **Do** clearly separate AI-generated plain-language explanations from official court records.
  - **Don't** use glassmorphism, backdrop blurs, heavy gradients, pulsing dots, or decorative animations.
  - **Don't** use complex charts, crowded multi-column data walls, or legal jargon without explanation.

## Colors

The palette pairs **Deep Navy** (`primary`) for primary trust and navigation with **Muted Teal** (`secondary`) for supportive actions, reminders, and active states, set against a **Soft Off-White** (`background` / `surface`) canvas.

- **Primary (Navy Blue):** Used for primary CTAs, active navigation, and key headings.
- **Secondary (Muted Teal):** Used for reminder toggles, AI explanation accents, and secondary highlights.
- **Surface Hierarchy:** Soft off-white page background (`surface`) with pure white cards (`surface-container-lowest`) and subtle cool-gray containers (`surface-container-low`).

```yaml
colors:
  success: "#1B6B3A"
  on-success: "#FFFFFF"
  success-container: "#D7F5E3"
  on-success-container: "#0B3B1E"
  warning: "#8C5000"
  on-warning: "#FFFFFF"
  warning-container: "#FFE8CC"
  on-warning-container: "#4D2A00"
  light:
    primary: "#002045"
    on-primary: "#FFFFFF"
    primary-container: "#1A365D"
    on-primary-container: "#D6E3FF"
    secondary: "#006A63"
    on-secondary: "#FFFFFF"
    secondary-container: "#D2F4EF"
    on-secondary-container: "#003733"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF9FD"
    on-background: "#1A1C1E"
    surface: "#FAF9FD"
    surface-dim: "#DAD9DD"
    surface-bright: "#FAF9FD"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F3F7"
    surface-container: "#EFEDF1"
    surface-container-high: "#E9E7EB"
    surface-container-highest: "#E3E2E6"
    on-surface: "#1A1C1E"
    surface-variant: "#E0E2EC"
    on-surface-variant: "#43474E"
    outline: "#74777F"
    outline-variant: "#C4C6CF"
    inverse-surface: "#2F3033"
    inverse-on-surface: "#F1F0F4"
    inverse-primary: "#ADC7F7"
  dark:
    primary: "#ADC7F7"
    on-primary: "#133057"
    primary-container: "#1A365D"
    on-primary-container: "#D6E3FF"
    secondary: "#80D5CB"
    on-secondary: "#003733"
    secondary-container: "#00504A"
    on-secondary-container: "#9AF0E5"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121316"
    on-background: "#E3E2E6"
    surface: "#121316"
    surface-dim: "#121316"
    surface-bright: "#38393C"
    surface-container-lowest: "#0D0E11"
    surface-container-low: "#1A1C1E"
    surface-container: "#1E2022"
    surface-container-high: "#292A2D"
    surface-container-highest: "#343538"
    on-surface: "#E3E2E6"
    surface-variant: "#43474E"
    on-surface-variant: "#C4C6CF"
    outline: "#8E9099"
    outline-variant: "#43474E"
    inverse-surface: "#E3E2E6"
    inverse-on-surface: "#2F3033"
    inverse-primary: "#455F88"
```

## Typography

**Archivo** provides clear, open, geometric-grotesque headings that command trust without feeling harsh. **Lato** powers all body copy, form labels, and navigation with warm, humanist legibility at large sizes for elderly readers. **Spline Sans Mono** renders 16-character CNR numbers and case codes with unambiguous character distinction.

```yaml
typography:
  display-lg:
    fontFamily: "Archivo"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Archivo"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Archivo"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Archivo"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Archivo"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Lato"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop-first responsive grid (max-width `1200px` for public pages, fluid workspace with a `260px` persistent sidebar for Citizen and Lawyer portals) that collapses cleanly to single-column stacks on mobile (`< 768px`). Generous `8px` base grid spacing ensures touch targets and cards never feel crowded.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface contrast** and **crisp 1px outline-variant borders** paired with very subtle, diffused ambient shadows on interactive cards. Glassmorphism and heavy drop shadows are strictly avoided.

## Shapes

Friendly, approachable rounded corners (`12px` for cards, `8px` for buttons and inputs, `9999px` for status pills and language switches) signal warmth and safety.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained and instantaneous. Only color and subtle opacity transitions are used on hover and focus states—never decorative loops or layout-shifting animations.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Calm, respectful, plain-spoken, and encouraging. Avoid legal Latin or bureaucratic phrasing; write `"Next Hearing"` instead of `"Next Date of Listing"`, and `"Case Title"` instead of `"Cause Title"`.
- **Capitalisation:** Title Case for navigation items, button labels, and section headings; Sentence case for descriptions, reminders, and AI explanations.
- **Bilingual Support:** Every screen provides an accessible English / हिन्दी language toggle in the header so citizens can read updates in their preferred language.
- **Dates & Codes:** Use clear `DD Month YYYY` format (e.g., `22 January 2027`) for hearing dates, and spaced monospace formatting for 16-character CNR numbers (e.g., `MHPU01-004521-2025`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Toggle** → `@components/toggle.html` — `toggle-standard`, `toggle-label`, `toggle-description`
