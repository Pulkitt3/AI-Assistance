---
name: AI Assistant
colors:
  surface: '#10131a'
  on-surface: '#e1e2ec'
  on-surface-variant: '#c2c6d6'
  surface-container: '#171717'
  surface-container-high: '#272a31'
  surface-container-low: '#191b23'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  outline: '#8c909f'
  border-subtle: '#262626'
  background: '#10131a'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
radii:
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  2xl: 24px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
---

# AI Assistant Design System

The AI Assistant aesthetic is defined by its deep, high-contrast dark theme and technical sophistication. It takes inspiration from professional hardware tools and minimalist editorial layouts.

## Visual Identity

- **Atmosphere**: A "Midnight Technical" mood achieved through a palette of deep blacks and grays, accented by vibrant electric blues (`primary`) and mint greens (`secondary`).
- **Typography**: The primary interface uses `Inter` for its clarity and versatility. Monospace accents from `JetBrains Mono` are used for technical labels and status indicators, suggesting a precision-grade tool.
- **Glassmorphism**: Headers and footers use semi-transparent backgrounds with high-blur backdrops (`backdrop-blur-xl`), creating a sense of depth and focus while keeping the chat content as the main layer.
- **Interaction**: Micro-animations via `framer-motion` provide tactile feedback. Message entry uses staggered fades and vertical slides to feel dynamic and responsive.
- **Hierarchy**: User intent is highlighted with saturated blue containers, while AI responses are integrated into the "hardware" of the app via muted container borders and subtle secondary accents.

## Key Layout Patterns

- **Full-Bleed Chat**: The conversation occupies the primary viewport, framed by fixed, translucent chrome.
- **Tactile Inputs**: Large, rounded floating control surfaces for the main AI interaction, prioritizing thumb-accessibility and visual weight.
- **Staggered Rhythm**: Use of varying radii (from tight 12px containers to fully circular buttons) creates a modern, non-robotic interface rhythm.
